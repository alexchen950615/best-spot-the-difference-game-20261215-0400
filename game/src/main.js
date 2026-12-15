// Twin Lanterns — game state and rules. Rendering lives in render.js,
// scenes in scenes.js, the difference table in diffs.js.
import {
  LEVELS, HINTS_PER_LEVEL, MISS_TIME_PENALTY, HINT_SCORE_COST,
  FIND_BASE_SCORE, COMBO_STEP,
} from './config.js';
import { diffsForLevel } from './diffs.js';
import { draw } from './render.js';
import { attachInput, panelAt, buttonAt, cardAt } from './input.js';
import { sfx } from './audio.js';
import { shotPreset, applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function loadBest() {
  try {
    const raw = window.localStorage.getItem('twin-lanterns-best');
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length === LEVELS.length) return parsed;
  } catch { /* private mode etc. — best scores are a nicety, never required */ }
  return LEVELS.map(() => null);
}
function saveBest() {
  try {
    window.localStorage.setItem('twin-lanterns-best', JSON.stringify(state.best));
  } catch { /* ignore */ }
}

const state = {
  screen: 'menu',          // menu | play | win | lose
  level: 0,
  found: new Set(),
  score: 0, combo: 0, clicks: 0, mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL, hintsUsed: 0,
  timeLeft: LEVELS[0].time, elapsed: 0,
  hover: null, hoverBtn: null, hoverCard: null,
  missMarks: [], hintPulse: null,
  message: '', messageUntil: 0,
  stars: 0, best: loadBest(),
  now: 0, animT: 0, frozen: false,
};

function say(message, seconds = 2.4) {
  state.message = message;
  state.messageUntil = state.now + seconds;
}

function startLevel(index) {
  state.level = index;
  state.screen = 'play';
  state.found = new Set();
  state.score = 0; state.combo = 0; state.clicks = 0; state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL; state.hintsUsed = 0;
  state.timeLeft = LEVELS[index].time; state.elapsed = 0;
  state.missMarks = []; state.hintPulse = null; state.stars = 0;
  const n = diffsForLevel(index).length;
  say(`${LEVELS[index].name} — find ${n} differences`, 2.8);
}

function finishLevel(won) {
  if (won) {
    state.score += Math.ceil(state.timeLeft) * 5; // time bonus
    const acc = state.clicks ? state.found.size / state.clicks : 1;
    state.stars = acc >= 0.85 && state.hintsUsed <= 1 ? 3
      : acc >= 0.6 && state.hintsUsed <= 2 ? 2 : 1;
    const prev = state.best[state.level];
    if (!prev || state.score > prev.score) {
      state.best[state.level] = { score: state.score, stars: Math.max(state.stars, prev?.stars ?? 0) };
      saveBest();
    }
    state.screen = 'win';
    sfx.win();
  } else {
    state.screen = 'lose';
    sfx.lose();
  }
  state.hintPulse = null;
  state.hover = null;
}

function useHint() {
  if (state.screen !== 'play') return;
  if (state.hintsLeft <= 0) { say('No hints left — trust your eyes'); return; }
  const remaining = diffsForLevel(state.level).filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1; state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_SCORE_COST);
  state.hintPulse = { id: pick.id, until: state.now + 1.8 };
  say('A lantern glows near one difference…');
  sfx.hint();
}

function clickPanel(hit) {
  const diffs = diffsForLevel(state.level);
  state.clicks += 1;
  // nearest unfound difference whose circle contains the click
  let best = null; let bestDist = Infinity;
  for (const d of diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(hit.x - d.x, hit.y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.combo += 1;
    const gained = FIND_BASE_SCORE + (state.combo - 1) * COMBO_STEP;
    state.score += gained;
    if (state.hintPulse?.id === best.id) state.hintPulse = null;
    say(`${best.label} ✓  +${gained}`);
    sfx.found(state.combo);
    if (state.found.size === diffs.length) finishLevel(true);
    return;
  }
  // clicking an already-found circle is free — no penalty for admiring it
  const already = diffs.some((d) => state.found.has(d.id)
    && Math.hypot(hit.x - d.x, hit.y - d.y) <= d.r);
  if (already) { state.clicks -= 1; return; }
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_TIME_PENALTY);
  state.missMarks.push({ x: hit.x, y: hit.y, isB: hit.isB, until: state.now + 0.9 });
  say(`Not there — minus ${MISS_TIME_PENALTY} seconds`);
  sfx.miss();
  if (state.timeLeft <= 0) finishLevel(false);
}

function onClick(x, y) {
  sfx.unlock();
  if (state.screen === 'menu') {
    const card = cardAt(x, y);
    if (card !== null) { sfx.click(); startLevel(card); }
    return;
  }
  const btn = buttonAt(x, y, state.screen);
  if (btn) { onAction(btn); return; }
  if (state.screen === 'play') {
    const hit = panelAt(x, y);
    if (hit) clickPanel(hit);
  }
}

function onAction(action) {
  if (action === 'hint') { useHint(); return; }
  if (action === 'restart') { sfx.click(); startLevel(state.level); return; }
  if (action === 'menu') { sfx.click(); state.screen = 'menu'; state.hover = null; return; }
  if (action === 'primary') {
    sfx.click();
    if (state.screen === 'win' && state.level < LEVELS.length - 1) startLevel(state.level + 1);
    else startLevel(state.level);
    return;
  }
  if (action === 'secondary') { sfx.click(); state.screen = 'menu'; return; }
  if (action === 'confirm') {
    if (state.screen === 'win' || state.screen === 'lose') onAction('primary');
    else if (state.screen === 'menu') startLevel(0);
    return;
  }
  if (action.startsWith('level')) {
    sfx.click();
    startLevel(Number(action.slice(5)));
  }
}

function onHover(x, y) {
  state.hoverBtn = buttonAt(x, y, state.screen);
  state.hoverCard = state.screen === 'menu' ? cardAt(x, y) : null;
  state.hover = state.screen === 'play' ? panelAt(x, y) : null;
  canvas.style.cursor = (state.hoverBtn || state.hoverCard !== null || state.hover)
    ? 'pointer' : 'default';
}

attachInput(canvas, {
  onClick,
  onHover,
  onKey: (action) => { sfx.unlock(); onAction(action); },
});

// Screenshot presets pre-set real state, then freeze the clock.
const preset = shotPreset();
if (preset) applyShot(state, preset, startLevel, finishLevel);

// Exposed for the headless play-test (and curious players in devtools).
window.__twinLanterns = { state, startLevel };

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!state.frozen) {
    state.now += dt;
    state.animT += dt;
    if (state.screen === 'play') {
      state.elapsed += dt;
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        finishLevel(false);
      }
    }
    state.missMarks = state.missMarks.filter((m) => state.now <= m.until);
  }
  draw(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
