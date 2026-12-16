import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { paintScene, INK } from './paint.js';
import { sfx, toggleMute } from './audio.js';

const W = 560, H = 420, RADIUS = 46;
const $ = (id) => document.getElementById(id);
const panels = [$('left'), $('right')];
const ctxs = panels.map((c) => c.getContext('2d'));
const snap = document.createElement('canvas'); snap.width = W; snap.height = H;

const state = {
  scene: 0, found: new Set(), score: 0, combo: 1, lastFindAt: 0,
  hints: 3, timeLeft: 0, playing: false, frozen: false,
  hintIdx: -1, hintUntil: 0, wrong: null, zoom: false,
  mouse: null, cursor: { panel: 1, x: W / 2, y: H / 2, shown: false },
  done: new Set(), stars: {}, confetti: [],
};

const scene = () => SCENES[state.scene];
const left = () => scene().diffs.length - state.found.size;
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.ceil(s)) % 60).padStart(2, '0')}`;

function message(text) { $('message').textContent = text; }

function buildDots() {
  const box = $('sceneDots'); box.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = state.done.has(i) ? '✓' : String(i + 1);
    b.title = `Scene ${i + 1}: ${s.name}`;
    b.className = i === state.scene ? 'current' : state.done.has(i) ? 'done' : '';
    b.addEventListener('click', () => startScene(i));
    box.appendChild(b);
  });
}

function syncHud() {
  $('sceneName').textContent = `Scene ${state.scene + 1} of ${SCENES.length} · ${scene().name}`;
  $('counterNum').textContent = left();
  $('timer').textContent = fmt(state.timeLeft);
  $('timer').className = state.timeLeft <= 30 && state.playing ? 'low' : '';
  $('score').textContent = state.score;
  $('combo').textContent = `×${state.combo}`;
  $('hints').textContent = '●'.repeat(state.hints) + '○'.repeat(3 - state.hints);
  const pips = $('pips'); pips.innerHTML = '';
  scene().diffs.forEach((_, i) => {
    const pip = document.createElement('i');
    if (state.found.has(i)) pip.className = 'found';
    pips.appendChild(pip);
  });
  $('zoomBtn').classList.toggle('on', state.zoom);
  buildDots();
}

function startScene(i, keepScore = true) {
  state.scene = ((i % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set(); state.hints = 3; state.combo = 1;
  state.timeLeft = scene().time; state.playing = true; state.frozen = false;
  state.hintIdx = -1; state.wrong = null;
  if (!keepScore) { state.score = 0; state.done = new Set(); state.stars = {}; }
  $('overlay').hidden = true;
  message(`Find all ${scene().diffs.length} differences in ${scene().name}!`);
  syncHud();
}

function marker(ctx, x, y, r, color, dashed = false) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 3.5; ctx.strokeStyle = color;
  if (dashed) ctx.setLineDash([9, 7]);
  ctx.stroke(); ctx.restore();
}
function checkBadge(ctx, x, y) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#2ee66b'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 2, y + 6); ctx.lineTo(x + 8, y - 7);
  ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
}

function drawPanel(p, now) {
  const ctx = ctxs[p];
  paintScene(ctx, scene(), p === 0 ? 'plain' : 'twin', W, H);
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) {
      marker(ctx, d.x, d.y, 40, '#12b76a');
      checkBadge(ctx, d.x + 34, d.y - 34);
    } else if (!state.playing && state.timeLeft <= 0 && !state.frozen) {
      marker(ctx, d.x, d.y, 40, '#2e6bff', true); // time-up reveal
    }
  });
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const d = scene().diffs[state.hintIdx];
    const pulse = 44 + Math.sin(now / 130) * 9;
    marker(ctx, d.x, d.y, pulse, '#f5b301');
    marker(ctx, d.x, d.y, pulse * 0.62, '#e84393');
  }
  if (state.wrong && state.wrong.panel === p && now - state.wrong.at < 650) {
    const { x, y } = state.wrong;
    ctx.save(); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = '#e63946';
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y + 16);
    ctx.moveTo(x + 16, y - 16); ctx.lineTo(x - 16, y + 16);
    ctx.stroke(); ctx.restore();
  }
  if (state.cursor.shown && state.cursor.panel === p) {
    marker(ctx, state.cursor.x, state.cursor.y, 30, '#5b5bd6');
    ctx.save(); ctx.fillStyle = '#5b5bd6';
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Zoom lens: a magnified circle that follows the mouse over either picture.
  if (state.zoom && state.mouse && state.mouse.panel === p) {
    const { x, y } = state.mouse, R = 92, Z = 2.1;
    snap.getContext('2d').drawImage(panels[p], 0, 0);
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(snap, x - R / Z, y - R / Z, (2 * R) / Z, (2 * R) / Z, x - R, y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#e84393'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + R * 0.72, y + R * 0.72); ctx.lineTo(x + R + 26, y + R + 26);
    ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
}

function burstConfetti() {
  const colors = ['#e84393', '#ffd23f', '#2ee66b', '#00b4d8', '#b388ff', '#ff7b54'];
  state.confetti = Array.from({ length: 170 }, (_, i) => ({
    x: 590 + (Math.random() - 0.5) * 700, y: 120 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 7, vy: -3 - Math.random() * 6,
    s: 6 + Math.random() * 8, rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3, color: colors[i % colors.length],
  }));
}
function drawConfetti() {
  const c = $('confetti'), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  state.confetti = state.confetti.filter((p) => p.y < c.height + 30);
  for (const p of state.confetti) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.rot += p.vr;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.color; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62);
    ctx.restore();
  }
}

function showOverlay(title, stars, text, btn) {
  $('overlayTitle').textContent = title;
  $('overlayStars').textContent = stars;
  $('overlayText').textContent = text;
  $('overlayBtn').textContent = btn;
  $('overlay').hidden = false;
}

function sceneWon() {
  state.playing = false;
  const bonus = Math.ceil(state.timeLeft) * 5;
  state.score += bonus;
  const frac = state.timeLeft / scene().time;
  const stars = frac > 0.45 ? 3 : frac > 0.2 ? 2 : 1;
  state.done.add(state.scene); state.stars[state.scene] = stars;
  sfx.win(); burstConfetti();
  const allDone = state.done.size === SCENES.length;
  if (allDone) {
    const totalStars = Object.values(state.stars).reduce((a, b) => a + b, 0);
    showOverlay('🏆 PRISM COMPLETE!', '★'.repeat(Math.min(3, Math.round(totalStars / 10))) + '☆'.repeat(3 - Math.min(3, Math.round(totalStars / 10))),
      `All ${SCENES.length} scenes, ${TOTAL_DIFFS} differences found! Final score ${state.score}.`, 'Play again ↻');
    message(`Prism complete — ${TOTAL_DIFFS}/${TOTAL_DIFFS} differences, score ${state.score}!`);
  } else {
    showOverlay(`${scene().name} complete!`, '★'.repeat(stars) + '☆'.repeat(3 - stars),
      `Time bonus +${bonus}. Score ${state.score}. ${SCENES.length - state.done.size} scene(s) to go.`, 'Next scene →');
    message(`Scene complete! +${bonus} time bonus.`);
  }
  syncHud();
}

function timeUp() {
  state.playing = false; state.timeLeft = 0; sfx.lose();
  showOverlay('⏰ Time up!', '☆☆☆',
    `${left()} difference(s) hid from you — they are ringed in dashed blue. Try again!`, 'Retry scene ↻');
  message('Time up! The dashed blue rings show what you missed.');
  syncHud();
}

function markAt(panel, x, y) {
  if (!state.playing) return 'idle';
  const now = performance.now();
  let best = -1, bestDist = RADIUS;
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.combo = now - state.lastFindAt < 8000 ? Math.min(8, state.combo + 1) : 1;
    state.lastFindAt = now;
    const gained = 100 * state.combo;
    state.score += gained;
    if (state.hintIdx === best) state.hintIdx = -1;
    sfx.found(state.combo);
    message(left() ? `Found it! +${gained} · ${left()} to go.` : 'That was the last one!');
    syncHud();
    if (left() === 0) sceneWon();
    return 'found';
  }
  state.combo = 1; state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrong = { panel, x, y, at: now };
  sfx.wrong();
  message('Not a difference — minus 5 seconds!');
  syncHud();
  if (state.timeLeft <= 0) timeUp();
  return 'wrong';
}

function useHint() {
  if (!state.playing) return;
  if (state.hints <= 0) { message('No hints left in this scene!'); return; }
  const unfound = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hints--; state.score = Math.max(0, state.score - 50);
  state.hintIdx = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 2200;
  sfx.hint();
  message('Hint ring pulsing — look there! (−50)');
  syncHud();
}

function panelPos(panel, ev) {
  const r = panels[panel].getBoundingClientRect();
  return { x: ((ev.clientX - r.left) / r.width) * W, y: ((ev.clientY - r.top) / r.height) * H };
}
panels.forEach((canvas, p) => {
  canvas.addEventListener('click', (ev) => {
    const { x, y } = panelPos(p, ev);
    state.cursor = { panel: p, x, y, shown: false };
    markAt(p, x, y);
  });
  canvas.addEventListener('mousemove', (ev) => { state.mouse = { panel: p, ...panelPos(p, ev) }; });
  canvas.addEventListener('mouseleave', () => { state.mouse = null; });
});

$('hintBtn').addEventListener('click', useHint);
$('zoomBtn').addEventListener('click', () => {
  state.zoom = !state.zoom;
  message(state.zoom ? 'Zoom lens on — hover a picture to magnify it.' : 'Zoom lens off.');
  syncHud();
});
$('restartBtn').addEventListener('click', () => startScene(state.scene));
$('soundBtn').addEventListener('click', (ev) => {
  ev.currentTarget.classList.toggle('on', toggleMute());
});
$('overlayBtn').addEventListener('click', () => {
  if (state.done.size === SCENES.length) startScene(0, false);
  else if (state.timeLeft <= 0 && left() > 0) startScene(state.scene);
  else startScene(state.scene + 1);
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  const step = ev.shiftKey ? 46 : 18;
  const cur = state.cursor;
  if (k.startsWith('arrow')) {
    ev.preventDefault(); cur.shown = true;
    if (k === 'arrowleft') cur.x = Math.max(10, cur.x - step);
    if (k === 'arrowright') cur.x = Math.min(W - 10, cur.x + step);
    if (k === 'arrowup') cur.y = Math.max(10, cur.y - step);
    if (k === 'arrowdown') cur.y = Math.min(H - 10, cur.y + step);
  } else if (k === 'a') { cur.panel = 0; cur.shown = true; }
  else if (k === 'd') { cur.panel = 1; cur.shown = true; }
  else if (k === 'enter' || k === ' ') { ev.preventDefault(); markAt(cur.panel, cur.x, cur.y); }
  else if (k === 'h') useHint();
  else if (k === 'z') $('zoomBtn').click();
  else if (k === 'r') startScene(state.scene);
  else if (k === 'm') $('soundBtn').click();
  else if (/^[0-9]$/.test(k)) startScene(k === '0' ? 9 : Number(k) - 1);
});

let lastTick = performance.now(), lastSecond = -1;
function loop(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000); lastTick = now;
  if (state.playing && !state.frozen) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== lastSecond) {
      lastSecond = sec;
      if (sec <= 10 && sec > 0) sfx.tick();
      syncHud();
    }
    if (state.timeLeft <= 0) timeUp();
  }
  drawPanel(0, now); drawPanel(1, now); drawConfetti();
  requestAnimationFrame(loop);
}

// Screenshot staging (?shot=cover|jungle|cove|finale): real gameplay state,
// some differences found and ringed, several still hiding, counter showing.
function stageShot(name) {
  const shots = {
    cover: { scene: 0, found: [0, 2, 3], score: 650, time: 168, msg: 'Found it! +300 · 5 to go.' },
    jungle: { scene: 1, found: [0, 1, 4, 5], score: 1400, time: 141, msg: 'Found it! +400 · 4 to go.' },
    cove: { scene: 2, found: [0, 1, 4], score: 900, time: 152, zoom: true, msg: 'Zoom lens on — hover a picture to magnify it.' },
    finale: { scene: 9, found: [0, 1, 2, 4, 7], score: 5200, time: 187, msg: 'Found it! +500 · 3 to go.' },
  };
  const s = shots[name];
  if (!s) return false;
  startScene(s.scene);
  state.found = new Set(s.found); state.score = s.score;
  state.timeLeft = s.time; state.combo = 3; state.frozen = true;
  if (s.zoom) { state.zoom = true; state.mouse = { panel: 1, x: 300, y: 300 }; }
  message(s.msg);
  syncHud();
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!stageShot(shot)) startScene(0);
requestAnimationFrame(loop);

// Test hooks: scripted playthroughs drive the same markAt() clicks use.
window.__prism = {
  state, scenes: SCENES, totalDiffs: TOTAL_DIFFS,
  diffs: () => scene().diffs.map((d, i) => ({ i, x: d.x, y: d.y, found: state.found.has(i) })),
  markAt, startScene, useHint,
};
