// Screenshot presets (?shot=cover|play|menu|win). These only pre-set real
// game state — found differences, score, clock — through the same fields
// normal play writes; the frame is then rendered by the ordinary draw path
// and photographed in a headless browser. The clock is frozen so the shot
// is stable. Nothing is composited or edited after capture.
import { diffsForLevel } from './diffs.js';

export function shotPreset() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('shot');
  return ['cover', 'play', 'menu', 'win'].includes(name) ? name : null;
}

export function applyShot(state, name, startLevel, finishLevel) {
  state.frozen = true;
  state.animT = 2.35; // fixed animation phase: waves, steam, twinkles
  state.now = 100;
  if (name === 'menu') {
    state.screen = 'menu';
    state.best = [
      { score: 1180, stars: 3 },
      { score: 1490, stars: 2 },
      null,
      null,
    ];
    return;
  }
  if (name === 'play') {
    startLevel(0);
    const diffs = diffsForLevel(0);
    state.found = new Set([diffs[1].id, diffs[2].id]); // stripe + sail
    state.score = 240; state.combo = 2; state.clicks = 2;
    state.elapsed = 23; state.timeLeft = 157;
    state.message = 'The big sail changed colour ✓';
    state.messageUntil = state.now + 99;
    return;
  }
  if (name === 'cover') {
    startLevel(1);
    const diffs = diffsForLevel(1);
    state.found = new Set([diffs[0].id, diffs[1].id, diffs[2].id]);
    state.score = 390; state.combo = 3; state.clicks = 4; state.mistakes = 1;
    state.elapsed = 47; state.timeLeft = 163;
    state.message = 'The stall sign changed ✓';
    state.messageUntil = state.now + 99;
    return;
  }
  if (name === 'win') {
    startLevel(1);
    const diffs = diffsForLevel(1);
    state.found = new Set(diffs.map((d) => d.id));
    state.clicks = 8; state.mistakes = 1; state.hintsUsed = 1; state.hintsLeft = 2;
    state.elapsed = 96; state.timeLeft = 114; state.score = 1460;
    finishLevel(true);
  }
}
