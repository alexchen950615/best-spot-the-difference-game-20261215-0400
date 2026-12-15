// Tiny WebAudio synth — every sound is generated, no audio files.
// The context is created lazily on the first user gesture (browser rule).
let ctx = null;
let master = null;

function ensureContext() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.5, slideTo = null) {
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain); gain.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  unlock() { ensureContext(); },
  click() { if (ensureContext()) tone(660, 0, 0.07, 'triangle', 0.25); },
  found(combo = 0) {
    if (!ensureContext()) return;
    const base = 523 * Math.pow(1.059, Math.min(combo, 8));
    tone(base, 0, 0.16, 'sine', 0.5);
    tone(base * 1.5, 0.07, 0.22, 'sine', 0.45);
    tone(base * 2, 0.14, 0.3, 'triangle', 0.3);
  },
  miss() {
    if (!ensureContext()) return;
    tone(180, 0, 0.22, 'sawtooth', 0.22, 110);
  },
  hint() {
    if (!ensureContext()) return;
    tone(1046, 0, 0.14, 'sine', 0.35);
    tone(1568, 0.09, 0.2, 'sine', 0.3);
  },
  win() {
    if (!ensureContext()) return;
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.42));
  },
  lose() {
    if (!ensureContext()) return;
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.36));
  },
};
