// Prism Pairs paint kit: every picture is drawn twice from the same code,
// once plain and once with its differences switched on, so the twins are
// always near-identical and every difference is fair and findable.

export const INK = '#26324d';

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
}
export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
}
export function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke();
}
export function rect(ctx, x, y, w, h, fill, r = 4) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
}
function line(ctx, x1, y1, x2, y2, color = INK, w = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.strokeStyle = color; ctx.stroke();
}
function eye(ctx, x, y, r = 3.2) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
}
function smile(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke();
}

// Each painter draws one cute object centred on (0,0), roughly 64px wide at s=1.
// `c` is its main colour, `d` a detail colour, `dots` adds a spotty pattern.
const PAINTERS = {
  sun(ctx, c, d, dots) {
    ctx.save();
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      poly(ctx, [[-7, -30], [7, -30], [0, -46]], d);
    }
    ctx.restore();
    circle(ctx, 0, 0, 30, c);
    eye(ctx, -10, -4); eye(ctx, 10, -4); smile(ctx, 0, 2, 11);
    if (dots) { circle(ctx, -18, 10, 5, d); circle(ctx, 18, 10, 5, d); }
  },
  moon(ctx, c, d, dots) {
    circle(ctx, 0, 0, 30, c);
    ctx.beginPath(); ctx.arc(16, -8, 24, 0, Math.PI * 2);
    ctx.fillStyle = d; ctx.fill();
    eye(ctx, -13, -2); smile(ctx, -14, 4, 8);
    if (dots) circle(ctx, -20, 14, 5, d);
  },
  cloud(ctx, c, d, dots) {
    ellipse(ctx, -20, 8, 24, 16, c); ellipse(ctx, 18, 8, 26, 17, c);
    ellipse(ctx, 0, -6, 28, 21, c);
    eye(ctx, -8, 0); eye(ctx, 10, 0); smile(ctx, 1, 4, 8);
    if (dots) { circle(ctx, -24, 12, 5, d); circle(ctx, 26, 12, 5, d); }
  },
  bird(ctx, c, d, dots) {
    ellipse(ctx, 0, 4, 26, 19, c, -0.25);
    circle(ctx, 20, -13, 14, c);
    poly(ctx, [[31, -16], [46, -10], [31, -5]], '#f39c12');
    ellipse(ctx, -6, 2, 16, 10, d, -0.5);
    poly(ctx, [[-24, 0], [-42, -12], [-38, 8]], d);
    eye(ctx, 24, -16);
    if (dots) circle(ctx, 2, 12, 5, '#ffffff');
  },
  tree(ctx, c, d, dots) {
    rect(ctx, -7, 8, 14, 34, '#8a5a33', 5);
    circle(ctx, -22, -8, 22, c); circle(ctx, 22, -8, 22, c); circle(ctx, 0, -28, 27, c);
    circle(ctx, -14, -16, 6, d); circle(ctx, 15, -30, 6, d); circle(ctx, 8, -2, 6, d);
    if (dots) { circle(ctx, -28, 2, 5, '#ffffff'); circle(ctx, 28, -18, 5, '#ffffff'); }
  },
  pine(ctx, c, d, dots) {
    rect(ctx, -6, 24, 12, 20, '#8a5a33', 4);
    poly(ctx, [[-30, 28], [30, 28], [0, -8]], c);
    poly(ctx, [[-24, 4], [24, 4], [0, -30]], c);
    poly(ctx, [[-16, -18], [16, -18], [0, -48]], c);
    circle(ctx, 0, -50, 6, d);
    if (dots) { circle(ctx, -12, 14, 5, d); circle(ctx, 13, -6, 5, d); }
  },
  palm(ctx, c, d, dots) {
    ctx.beginPath(); ctx.moveTo(0, 44); ctx.quadraticCurveTo(10, 0, 4, -26);
    ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.strokeStyle = '#a9713f'; ctx.stroke();
    for (const a of [-2.6, -1.9, -1.2, -0.5, 0.15]) {
      ctx.beginPath(); ctx.moveTo(4, -26);
      ctx.quadraticCurveTo(4 + Math.cos(a) * 34, -26 + Math.sin(a) * 30 - 12,
        4 + Math.cos(a) * 48, -26 + Math.sin(a) * 34 + 14);
      ctx.lineWidth = 8; ctx.strokeStyle = c; ctx.stroke();
    }
    circle(ctx, -4, -20, 8, d); circle(ctx, 12, -18, 8, d);
    if (dots) circle(ctx, 4, 8, 5, '#ffffff');
  },
  cactus(ctx, c, d, dots) {
    rect(ctx, -13, -42, 26, 86, c, 13);
    rect(ctx, -36, -18, 16, 34, c, 8); rect(ctx, -36, 2, 26, 14, c, 7);
    rect(ctx, 20, -30, 16, 36, c, 8); rect(ctx, 10, -8, 26, 14, c, 7);
    circle(ctx, 0, -46, 9, d); circle(ctx, 0, -46, 4, '#ffe066');
    eye(ctx, -5, -24); eye(ctx, 6, -24); smile(ctx, 0, -19, 6);
    if (dots) { circle(ctx, -6, 8, 4, '#ffffff'); circle(ctx, 7, 26, 4, '#ffffff'); }
  },
  flower(ctx, c, d, dots) {
    line(ctx, 0, 44, 0, 6, '#2e9e4f', 6);
    ellipse(ctx, -13, 26, 13, 7, '#2e9e4f', -0.6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circle(ctx, Math.cos(a) * 20, -16 + Math.sin(a) * 20, 14, c);
    }
    circle(ctx, 0, -16, 13, d);
    eye(ctx, -4, -19, 2.4); eye(ctx, 5, -19, 2.4); smile(ctx, 0, -15, 5);
    if (dots) circle(ctx, 0, -36, 4, '#ffffff');
  },
  mushroom(ctx, c, d, dots) {
    rect(ctx, -13, -2, 26, 38, '#fff3d6', 9);
    ctx.beginPath(); ctx.arc(0, 0, 38, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, -18, -20, 7, '#ffffff'); circle(ctx, 14, -28, 6, '#ffffff');
    circle(ctx, 24, -10, 5, '#ffffff');
    eye(ctx, -5, 12); eye(ctx, 6, 12); smile(ctx, 0, 16, 6);
    if (dots) circle(ctx, 0, -16, 6, d);
  },
  house(ctx, c, d, dots) {
    rect(ctx, -34, -6, 68, 50, c, 4);
    poly(ctx, [[-44, -6], [44, -6], [0, -44]], d);
    rect(ctx, 18, -40, 13, 24, '#b08968', 3);
    rect(ctx, -10, 12, 20, 32, '#8a5a33', 8); circle(ctx, 5, 28, 3, '#ffe066');
    rect(ctx, -29, 6, 15, 15, '#bfe9ff', 3); rect(ctx, 15, 6, 15, 15, '#bfe9ff', 3);
    if (dots) { circle(ctx, 0, -24, 7, '#ffffff'); }
  },
  tent(ctx, c, d, dots) {
    poly(ctx, [[-46, 40], [46, 40], [0, -42]], c);
    poly(ctx, [[-17, 40], [17, 40], [0, -8]], d);
    line(ctx, 0, -42, 0, -58); poly(ctx, [[0, -58], [20, -51], [0, -44]], '#e84393');
    if (dots) { circle(ctx, -26, 18, 5, '#ffffff'); circle(ctx, 27, 24, 5, '#ffffff'); }
  },
  boat(ctx, c, d, dots) {
    poly(ctx, [[-44, 16], [44, 16], [30, 42], [-30, 42]], c);
    line(ctx, 0, 16, 0, -46, '#8a5a33', 6);
    poly(ctx, [[4, -46], [4, 8], [36, 8]], d);
    poly(ctx, [[-4, -38], [-4, 8], [-30, 8]], '#ffffff');
    poly(ctx, [[0, -46], [18, -40], [0, -34]], '#e84393');
    if (dots) { circle(ctx, -18, 28, 5, '#ffffff'); circle(ctx, 16, 28, 5, '#ffffff'); }
  },
  fish(ctx, c, d, dots) {
    ellipse(ctx, -2, 0, 34, 21, c);
    poly(ctx, [[28, 0], [50, -20], [50, 20]], d);
    ellipse(ctx, -6, 8, 14, 8, d, 0.5);
    eye(ctx, -22, -5, 4);
    ctx.beginPath(); ctx.arc(-30, 4, 6, -0.6, 0.9);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    if (dots) { circle(ctx, 6, -8, 5, '#ffffff'); circle(ctx, 16, 6, 4, '#ffffff'); }
  },
  balloon(ctx, c, d, dots) {
    ellipse(ctx, 0, -18, 27, 33, c);
    poly(ctx, [[-6, 14], [6, 14], [0, 24]], d);
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.quadraticCurveTo(-12, 38, 0, 52);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, -10, -30, 8, 13, 'rgba(255,255,255,.55)', -0.4);
    if (dots) { circle(ctx, 12, -8, 6, d); circle(ctx, -14, 2, 5, d); }
  },
  kite(ctx, c, d, dots) {
    poly(ctx, [[0, -46], [30, -8], [0, 34], [-30, -8]], c);
    poly(ctx, [[0, -46], [30, -8], [0, -8]], d);
    poly(ctx, [[0, 34], [-30, -8], [0, -8]], d);
    ctx.beginPath(); ctx.moveTo(0, 34); ctx.quadraticCurveTo(16, 48, 4, 60);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    poly(ctx, [[8, 44], [22, 40], [16, 54]], '#e84393');
    if (dots) circle(ctx, 0, -8, 6, '#ffffff');
  },
  lantern(ctx, c, d, dots) {
    line(ctx, 0, -52, 0, -34);
    rect(ctx, -14, -36, 28, 8, d, 3);
    ellipse(ctx, 0, 0, 27, 31, c);
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 31, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(38,50,77,.45)'; ctx.stroke();
    rect(ctx, -14, 28, 28, 8, d, 3);
    line(ctx, 0, 36, 0, 52, d, 5);
    if (dots) circle(ctx, 0, 0, 7, '#ffffff');
  },
  star(ctx, c, d, dots) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 17 : 40;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    poly(ctx, pts, c);
    eye(ctx, -7, -3); eye(ctx, 8, -3); smile(ctx, 0, 2, 7);
    if (dots) circle(ctx, 0, 16, 5, d);
  },
  heart(ctx, c, d, dots) {
    ctx.beginPath();
    ctx.moveTo(0, 36);
    ctx.bezierCurveTo(-52, 2, -34, -38, -14, -38);
    ctx.bezierCurveTo(-4, -38, 0, -30, 0, -24);
    ctx.bezierCurveTo(0, -30, 4, -38, 14, -38);
    ctx.bezierCurveTo(34, -38, 52, 2, 0, 36);
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, -16, -16, 7, 11, 'rgba(255,255,255,.55)', -0.5);
    if (dots) circle(ctx, 14, 4, 6, d);
  },
  shell(ctx, c, d, dots) {
    ctx.beginPath(); ctx.arc(0, 18, 36, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      line(ctx, 0, 18, Math.sin(a) * 34, 18 - Math.cos(a) * 34, d, 3);
    }
    rect(ctx, -20, 14, 40, 12, d, 6);
    if (dots) circle(ctx, 0, -6, 6, '#ffffff');
  },
  umbrella(ctx, c, d, dots) {
    ctx.beginPath(); ctx.arc(0, 2, 44, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    poly(ctx, [[-22, 2], [0, -42], [22, 2]], d);
    line(ctx, 0, -42, 0, -52, INK, 4);
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, 38);
    ctx.arc(9, 38, 9, Math.PI, 0, true);
    ctx.lineWidth = 5; ctx.strokeStyle = '#8a5a33'; ctx.stroke();
    if (dots) { circle(ctx, -30, -16, 5, '#ffffff'); circle(ctx, 31, -14, 5, '#ffffff'); }
  },
  train(ctx, c, d, dots) {
    rect(ctx, -42, -16, 62, 40, c, 8);
    rect(ctx, 8, -38, 30, 62, c, 8);
    rect(ctx, 14, -30, 18, 18, '#bfe9ff', 4);
    rect(ctx, -36, -34, 14, 20, d, 4);
    circle(ctx, -26, 32, 11, INK); circle(ctx, 2, 32, 11, INK); circle(ctx, 26, 32, 11, INK);
    circle(ctx, -26, 32, 4, '#ffffff'); circle(ctx, 2, 32, 4, '#ffffff'); circle(ctx, 26, 32, 4, '#ffffff');
    circle(ctx, -34, 2, 7, '#ffe066');
    if (dots) circle(ctx, -8, 2, 6, '#ffffff');
  },
  lighthouse(ctx, c, d, dots) {
    poly(ctx, [[-20, 46], [20, 46], [13, -30], [-13, -30]], '#ffffff');
    poly(ctx, [[-17, 22], [17, 22], [15, 2], [-15, 2]], c);
    poly(ctx, [[-14, -12], [14, -12], [13, -30], [-13, -30]], c);
    rect(ctx, -15, -48, 30, 18, d, 4);
    circle(ctx, 0, -39, 7, '#ffe066');
    poly(ctx, [[-18, -48], [18, -48], [0, -64]], d);
    rect(ctx, -7, 28, 14, 18, '#8a5a33', 6);
    if (dots) circle(ctx, 0, 12, 5, '#ffe066');
  },
  windmill(ctx, c, d, dots) {
    poly(ctx, [[-24, 48], [24, 48], [13, -22], [-13, -22]], c);
    poly(ctx, [[-17, -22], [17, -22], [0, -42]], d);
    rect(ctx, -8, 24, 16, 24, '#8a5a33', 7);
    ctx.save(); ctx.translate(0, -30);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      poly(ctx, [[0, 0], [10, -40], [-4, -44]], '#ffffff');
    }
    ctx.restore();
    circle(ctx, 0, -30, 7, d);
    if (dots) circle(ctx, 0, 6, 6, '#ffffff');
  },
  castle(ctx, c, d, dots) {
    rect(ctx, -40, -6, 80, 52, c, 4);
    rect(ctx, -48, -38, 24, 84, c, 4); rect(ctx, 24, -38, 24, 84, c, 4);
    poly(ctx, [[-52, -38], [-20, -38], [-36, -62]], d);
    poly(ctx, [[20, -38], [52, -38], [36, -62]], d);
    poly(ctx, [[0, -62], [22, -54], [0, -46]], '#e84393');
    line(ctx, 0, -62, 0, -34);
    rect(ctx, -11, 14, 22, 32, '#5b4636', 10);
    rect(ctx, -42, -24, 11, 15, '#ffe066', 5); rect(ctx, 31, -24, 11, 15, '#ffe066', 5);
    if (dots) circle(ctx, 0, -14, 7, '#ffffff');
  },
  pumpkin(ctx, c, d, dots) {
    ellipse(ctx, 0, 6, 38, 31, c);
    ctx.beginPath(); ctx.ellipse(0, 6, 19, 31, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(38,50,77,.4)'; ctx.stroke();
    rect(ctx, -5, -36, 11, 16, d, 4);
    eye(ctx, -13, 0, 4); eye(ctx, 14, 0, 4); smile(ctx, 0, 8, 13);
    if (dots) circle(ctx, -24, 16, 5, '#ffffff');
  },
  bee(ctx, c, d, dots) {
    ellipse(ctx, -8, -26, 17, 11, 'rgba(191,233,255,.9)', -0.6);
    ellipse(ctx, 14, -28, 15, 10, 'rgba(191,233,255,.9)', 0.6);
    ellipse(ctx, 0, 4, 34, 26, c);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 4, 34, 26, 0, 0, Math.PI * 2); ctx.clip();
    rect(ctx, -14, -24, 13, 56, d, 0); rect(ctx, 8, -24, 13, 56, d, 0);
    ctx.restore();
    eye(ctx, -24, -2, 4); smile(ctx, -25, 4, 6);
    poly(ctx, [[32, 0], [48, 6], [32, 12]], d);
    if (dots) circle(ctx, -2, 18, 5, '#ffffff');
  },
  butterfly(ctx, c, d, dots) {
    ellipse(ctx, -24, -16, 24, 17, c, -0.6); ellipse(ctx, 24, -16, 24, 17, c, 0.6);
    ellipse(ctx, -20, 16, 19, 14, d, 0.6); ellipse(ctx, 20, 16, 19, 14, d, -0.6);
    ellipse(ctx, 0, 0, 8, 30, INK);
    circle(ctx, 0, -32, 10, INK);
    ctx.beginPath(); ctx.moveTo(-3, -40); ctx.quadraticCurveTo(-20, -56, -26, -50);
    ctx.moveTo(3, -40); ctx.quadraticCurveTo(20, -56, 26, -50);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, -26, -50, 4, c); circle(ctx, 26, -50, 4, c);
    if (dots) { circle(ctx, -26, -18, 6, '#ffffff'); circle(ctx, 26, -18, 6, '#ffffff'); }
  },
  crab(ctx, c, d, dots) {
    ellipse(ctx, 0, 8, 32, 22, c);
    circle(ctx, -40, -16, 15, c); circle(ctx, 40, -16, 15, c);
    poly(ctx, [[-40, -16], [-56, -30], [-28, -28]], d);
    poly(ctx, [[40, -16], [56, -30], [28, -28]], d);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      line(ctx, s * 28, 16 + i * 6, s * 48, 26 + i * 8, c, 6);
    }
    line(ctx, -10, -10, -12, -24); line(ctx, 10, -10, 12, -24);
    circle(ctx, -12, -27, 7, '#ffffff'); circle(ctx, 12, -27, 7, '#ffffff');
    eye(ctx, -12, -27); eye(ctx, 12, -27); smile(ctx, 0, 8, 9);
    if (dots) circle(ctx, 0, 20, 5, '#ffffff');
  },
  turtle(ctx, c, d, dots) {
    ellipse(ctx, -34, 22, 15, 9, d, 0.5); ellipse(ctx, 30, 24, 15, 9, d, -0.5);
    ctx.beginPath(); ctx.arc(-4, 16, 38, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, -18, -4, 10, d); circle(ctx, 8, -12, 9, d); circle(ctx, 14, 6, 7, d);
    circle(ctx, 42, 2, 14, d); eye(ctx, 47, -2, 3.4); smile(ctx, 46, 4, 5);
    if (dots) circle(ctx, -4, -18, 5, '#ffffff');
  },
  owl(ctx, c, d, dots) {
    ellipse(ctx, 0, 4, 30, 38, c);
    poly(ctx, [[-26, -26], [-12, -44], [-4, -28]], c);
    poly(ctx, [[26, -26], [12, -44], [4, -28]], c);
    ellipse(ctx, 0, 18, 18, 22, d);
    circle(ctx, -13, -14, 12, '#ffffff'); circle(ctx, 13, -14, 12, '#ffffff');
    eye(ctx, -13, -14, 5); eye(ctx, 13, -14, 5);
    poly(ctx, [[-6, -4], [6, -4], [0, 5]], '#f39c12');
    ellipse(ctx, -30, 8, 10, 22, d, 0.35); ellipse(ctx, 30, 8, 10, 22, d, -0.35);
    if (dots) { circle(ctx, -8, 24, 4, c); circle(ctx, 9, 30, 4, c); }
  },
  cat(ctx, c, d, dots) {
    poly(ctx, [[-28, -18], [-30, -46], [-6, -32]], c);
    poly(ctx, [[28, -18], [30, -46], [6, -32]], c);
    poly(ctx, [[-24, -26], [-25, -40], [-12, -31]], d);
    poly(ctx, [[24, -26], [25, -40], [12, -31]], d);
    circle(ctx, 0, 0, 34, c);
    eye(ctx, -12, -4, 4); eye(ctx, 13, -4, 4);
    poly(ctx, [[-5, 6], [5, 6], [0, 12]], '#e84393');
    smile(ctx, 0, 10, 9);
    for (const s of [-1, 1]) {
      line(ctx, s * 20, 6, s * 42, 2, INK, 2.5);
      line(ctx, s * 20, 13, s * 42, 16, INK, 2.5);
    }
    if (dots) { circle(ctx, -20, -18, 5, d); circle(ctx, 21, 18, 5, d); }
  },
  rocket(ctx, c, d, dots) {
    poly(ctx, [[-18, 26], [-42, 48], [-14, 48]], d);
    poly(ctx, [[18, 26], [42, 48], [14, 48]], d);
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.bezierCurveTo(24, -30, 24, 16, 16, 44);
    ctx.lineTo(-16, 44);
    ctx.bezierCurveTo(-24, 16, -24, -30, 0, -56);
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, 0, -14, 13, '#bfe9ff'); circle(ctx, 0, -14, 13, 'rgba(0,0,0,0)');
    poly(ctx, [[-11, 44], [11, 44], [0, 66]], '#f39c12');
    if (dots) circle(ctx, 0, 20, 6, d);
  },
  cupcake(ctx, c, d, dots) {
    poly(ctx, [[-30, 2], [30, 2], [21, 44], [-21, 44]], d);
    line(ctx, -14, 6, -10, 40, 'rgba(38,50,77,.35)', 3);
    line(ctx, 0, 6, 0, 40, 'rgba(38,50,77,.35)', 3);
    line(ctx, 14, 6, 10, 40, 'rgba(38,50,77,.35)', 3);
    circle(ctx, -20, -4, 17, c); circle(ctx, 20, -4, 17, c); circle(ctx, 0, -20, 21, c);
    circle(ctx, 0, -44, 10, '#e84393'); line(ctx, 0, -52, 8, -62, '#2e9e4f', 4);
    if (dots) { circle(ctx, -18, -16, 4, '#ffffff'); circle(ctx, 16, -24, 4, '#ffe066'); }
  },
};

export function paintItem(ctx, item, variant) {
  // variant: 'plain' (original) or 'twin' (difference switched on)
  const twin = variant === 'twin';
  if (twin && item.diff === 'gone') return;
  if (!twin && item.diff === 'extra') return;
  const type = twin && item.diff === 'swap' ? item.altType : item.type;
  const color = twin && item.diff === 'color' ? item.alt : item.color;
  const scale = item.s * (twin && item.diff === 'big' ? 1.42 : 1);
  ctx.save();
  ctx.translate(item.x, item.y);
  if (twin && item.diff === 'flip') ctx.scale(-1, 1);
  ctx.scale(scale, scale);
  PAINTERS[type](ctx, color, item.detail || '#ffffff', twin && item.diff === 'dots');
  ctx.restore();
  if (twin && item.diff === 'count') {
    ctx.save();
    ctx.translate(item.x + 52 * item.s, item.y + 30 * item.s);
    ctx.scale(item.s * 0.55, item.s * 0.55);
    PAINTERS[item.type](ctx, item.color, item.detail || '#ffffff', false);
    ctx.restore();
  }
}

// Deterministic scatter so both panels share identical decoration.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function paintScene(ctx, scene, variant, W = 560, H = 420) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, scene.sky[0]); sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // distant hills / dunes / waves band
  ctx.beginPath();
  ctx.moveTo(0, scene.groundY);
  for (let x = 0; x <= W; x += 40) {
    ctx.quadraticCurveTo(x + 20, scene.groundY - 34 - ((x / 40) % 3) * 12, x + 40, scene.groundY);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  ctx.fillStyle = scene.hill; ctx.fill();

  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, scene.groundY + 26, W, H - scene.groundY - 26);

  // shared ground speckle + sky sparkle, identical on both panels
  const rand = rng(scene.seed);
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 26; i++) {
    const x = rand() * W, y = 18 + rand() * (scene.groundY - 40);
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 46; i++) {
    const x = rand() * W, y = scene.groundY + 36 + rand() * (H - scene.groundY - 48);
    ctx.strokeStyle = scene.speckle; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 9);
    ctx.moveTo(x + 7, y); ctx.lineTo(x + 11, y - 8); ctx.stroke();
  }

  // deco first (behind), then the difference items on top
  for (const item of scene.deco) paintItem(ctx, item, 'plain');
  for (const item of scene.diffs) paintItem(ctx, item, variant);
}
