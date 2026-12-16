// Tiny synthesized sound effects: no audio files, no network.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur);
  } catch { /* sound is a garnish, never a blocker */ }
}
export const sfx = {
  found(combo = 1) {
    const base = 660 + Math.min(combo, 8) * 60;
    tone(base, 0, 0.16, 'sine', 0.2); tone(base * 1.5, 0.07, 0.22, 'sine', 0.18);
  },
  wrong() { tone(180, 0, 0.22, 'sawtooth', 0.1); tone(140, 0.08, 0.25, 'sawtooth', 0.1); },
  hint() { tone(1046, 0, 0.14, 'triangle', 0.16); tone(1318, 0.1, 0.2, 'triangle', 0.16); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.32, 'triangle', 0.2)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.16)); },
  tick() { tone(880, 0, 0.06, 'square', 0.05); },
};
