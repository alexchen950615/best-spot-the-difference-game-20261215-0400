// All drawing: background, HUD, the twin panels, markers, menu and the
// end-of-level cards. Reads game state, never mutates it.
import {
  VIEW_W, VIEW_H, PANEL_W, PANEL_H, PANEL_Y, PANEL_A_X, PANEL_B_X,
  LEVELS, COLORS, BUTTONS, LEVEL_PILLS, MENU_CARDS, OVERLAY_BUTTONS,
} from './config.js';
import { diffsForLevel } from './diffs.js';
import { drawScene } from './scenes.js';

const FONT = '"Avenir Next", "Segoe UI", system-ui, sans-serif';

function text(c, str, x, y, size, col, align = 'left', weight = 700) {
  c.font = `${weight} ${size}px ${FONT}`;
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}
function rrect(c, x, y, w, h, r, fill, stroke = null, lw = 2) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawBackground(c, t) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, COLORS.bgTop); g.addColorStop(1, COLORS.bgBottom);
  c.fillStyle = g; c.fillRect(0, 0, VIEW_W, VIEW_H);
  // faint hanging lanterns in the corners, echoing the title
  for (const [x, col] of [[46, '#e23b2e']]) {
    c.strokeStyle = 'rgba(232,179,75,0.5)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 26); c.stroke();
    const bob = Math.sin(t * 1.4 + x) * 2;
    c.beginPath(); c.ellipse(x, 46 + bob, 15, 19, 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
    c.beginPath(); c.ellipse(x, 46 + bob, 15, 19, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(90,30,10,0.6)'; c.lineWidth = 1.6; c.stroke();
  }
}

function drawPanel(c, state, isB) {
  const x = isB ? PANEL_B_X : PANEL_A_X;
  const diffs = diffsForLevel(state.level);
  c.save();
  c.beginPath(); c.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 14); c.clip();
  c.translate(x, PANEL_Y);
  drawScene(c, state.level, isB, state.animT);
  // found markers — same circle on both pictures
  for (const d of diffs) {
    if (!state.found.has(d.id)) continue;
    c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(20,40,25,0.85)'; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    c.strokeStyle = COLORS.good; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r + 7, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(94,224,138,0.45)'; c.lineWidth = 2.4; c.stroke();
  }
  // hint pulse
  if (state.hintPulse && state.now < state.hintPulse.until) {
    const d = diffs.find((v) => v.id === state.hintPulse.id);
    if (d) {
      const phase = (state.hintPulse.until - state.now) / 1.8;
      for (let i = 0; i < 3; i++) {
        const rr = d.r + ((1 - phase) * 46 + i * 16) % 52;
        c.beginPath(); c.arc(d.x, d.y, rr, 0, Math.PI * 2);
        c.strokeStyle = `rgba(255,180,58,${0.85 - i * 0.24})`; c.lineWidth = 4; c.stroke();
      }
      c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      c.strokeStyle = COLORS.accent; c.lineWidth = 4;
      c.setLineDash([8, 7]); c.stroke(); c.setLineDash([]);
    }
  }
  // miss marks (only on the panel that was clicked)
  for (const m of state.missMarks) {
    if (m.isB !== isB || state.now > m.until) continue;
    const a = Math.min(1, (m.until - state.now) / 0.4);
    c.strokeStyle = `rgba(255,84,112,${a})`; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 15, m.y - 15); c.lineTo(m.x + 15, m.y + 15);
    c.moveTo(m.x + 15, m.y - 15); c.lineTo(m.x - 15, m.y + 15);
    c.stroke();
  }
  // twin magnifier rings: where you point, and the same spot opposite
  if (state.screen === 'play' && state.hover) {
    const onThis = state.hover.isB === isB;
    c.beginPath(); c.arc(state.hover.x, state.hover.y, 30, 0, Math.PI * 2);
    c.strokeStyle = onThis ? 'rgba(255,255,255,0.9)' : 'rgba(255,180,58,0.75)';
    c.lineWidth = onThis ? 2.6 : 2.2;
    if (!onThis) c.setLineDash([6, 6]);
    c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(state.hover.x, state.hover.y, 2.6, 0, Math.PI * 2);
    c.fillStyle = onThis ? '#fff' : COLORS.accent; c.fill();
  }
  c.restore();
  // frame + A/B chip
  rrect(c, x, PANEL_Y, PANEL_W, PANEL_H, 14, null, COLORS.panelEdge, 3.4);
  rrect(c, x + 14, PANEL_Y + 14, 46, 34, 9, 'rgba(13,10,31,0.78)', COLORS.hudLine, 1.6);
  text(c, isB ? 'B' : 'A', x + 37, PANEL_Y + 32, 21, COLORS.accent, 'center', 800);
}

function drawHud(c, state) {
  const level = LEVELS[state.level];
  const diffs = diffsForLevel(state.level);
  const found = state.found.size;
  text(c, 'TWIN LANTERNS', 84, 38, 27, COLORS.text, 'left', 800);
  text(c, `Level ${state.level + 1} · ${level.name}`, 84, 74, 20, COLORS.textDim, 'left', 600);
  // the counter — the biggest thing on screen after the pictures
  const counter = `Found ${found} / ${diffs.length} · ${diffs.length - found} remaining`;
  rrect(c, 372, 18, 536, 76, 16, COLORS.hudCard, COLORS.hudLine, 2);
  text(c, counter, 640, 47, 37, COLORS.text, 'center', 800);
  // timer + score
  const lowTime = state.timeLeft <= 30 && state.screen === 'play';
  rrect(c, 932, 18, 150, 76, 16, COLORS.hudCard, lowTime ? COLORS.bad : COLORS.hudLine, 2);
  text(c, 'TIME', 1007, 38, 14, COLORS.textDim, 'center', 700);
  text(c, formatClock(state.timeLeft), 1007, 68, 31, lowTime ? COLORS.bad : COLORS.text, 'center', 800);
  rrect(c, 1096, 18, 160, 76, 16, COLORS.hudCard, COLORS.hudLine, 2);
  text(c, 'SCORE', 1176, 38, 14, COLORS.textDim, 'center', 700);
  text(c, String(state.score), 1176, 68, 31, COLORS.accent, 'center', 800);
  // progress dots under the counter
  const dotY = 80, span = Math.min(440, diffs.length * 34);
  diffs.forEach((d, i) => {
    const x = 640 - span / 2 + (diffs.length === 1 ? span / 2 : (i * span) / (diffs.length - 1));
    c.beginPath(); c.arc(x, dotY, 6, 0, Math.PI * 2);
    c.fillStyle = state.found.has(d.id) ? COLORS.good : 'rgba(255,244,214,0.22)';
    c.fill();
  });
}

function drawButton(c, btn, label, hot, dim = false) {
  rrect(c, btn.x, btn.y, btn.w, btn.h, 13, hot ? COLORS.buttonHot : COLORS.button,
    COLORS.hudLine, 2);
  text(c, label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, 21,
    dim ? COLORS.textDim : COLORS.text, 'center', 750);
}

function drawFooter(c, state) {
  const hot = (b) => state.hoverBtn === b;
  drawButton(c, BUTTONS.hint, `Hint  (${state.hintsLeft} left)  · H`, hot('hint'), state.hintsLeft === 0);
  drawButton(c, BUTTONS.restart, 'Restart  · R', hot('restart'));
  drawButton(c, BUTTONS.menu, 'Menu  · Esc', hot('menu'));
  text(c, 'LEVEL', 512, 721, 15, COLORS.textDim, 'center', 700);
  for (const pill of LEVEL_PILLS) {
    const active = pill.level === state.level;
    rrect(c, pill.x, pill.y, pill.w, pill.h, 13,
      active ? COLORS.accent : COLORS.button, COLORS.hudLine, 2);
    text(c, String(pill.level + 1), pill.x + pill.w / 2, pill.y + pill.h / 2 + 1, 23,
      active ? '#2a1a05' : COLORS.text, 'center', 800);
  }
  text(c, 'Click a difference in either picture — a wrong click costs 5 seconds.  Keys: H hint · R restart · 1–4 level · Esc menu',
    640, 776, 16.5, COLORS.textDim, 'center', 550);
}

function drawToast(c, state) {
  if (state.screen !== 'play' || !state.message || state.now > state.messageUntil) return;
  c.font = `700 17.5px ${FONT}`;
  const w = c.measureText(state.message).width + 44;
  rrect(c, 640 - w / 2, 99, w, 27, 13.5, 'rgba(13,10,31,0.88)', COLORS.good, 1.8);
  text(c, state.message, 640, 113, 17.5, COLORS.text, 'center', 700);
}

function drawMenu(c, state) {
  text(c, 'TWIN LANTERNS', 640, 74, 64, COLORS.text, 'center', 850);
  text(c, 'Two pictures, almost the same. Find every difference before the light runs out.',
    640, 128, 22, COLORS.textDim, 'center', 550);
  text(c, 'Click either picture · wrong clicks cost 5 seconds · 3 hints per level',
    640, 162, 18, COLORS.accent, 'center', 650);
  for (const card of MENU_CARDS) {
    const level = LEVELS[card.level];
    const diffs = diffsForLevel(card.level);
    const hot = state.hoverCard === card.level;
    rrect(c, card.x, card.y, card.w, card.h, 18,
      hot ? 'rgba(255,244,214,0.13)' : COLORS.hudCard,
      hot ? COLORS.accent : COLORS.hudLine, hot ? 3 : 2);
    // thumbnail painted by the very same scene code as the level
    c.save();
    c.beginPath(); c.roundRect(card.x + 16, card.y + 16, 260, 238, 10); c.clip();
    c.translate(card.x + 16, card.y + 16);
    c.scale(260 / PANEL_W, 238 / PANEL_H);
    drawScene(c, card.level, false, state.animT);
    c.restore();
    rrect(c, card.x + 16, card.y + 16, 260, 238, 10, null, 'rgba(232,179,75,0.5)', 1.6);
    text(c, `Level ${card.level + 1}`, card.x + 146, card.y + 282, 15, COLORS.accent, 'center', 750);
    text(c, level.name, card.x + 146, card.y + 312, 27, COLORS.text, 'center', 800);
    text(c, level.sub, card.x + 146, card.y + 342, 15.5, COLORS.textDim, 'center', 550);
    text(c, `${diffs.length} differences · ${formatClock(level.time)}`,
      card.x + 146, card.y + 368, 16.5, COLORS.text, 'center', 650);
    const best = state.best[card.level];
    const stars = best ? '★★★'.slice(0, best.stars) + '☆☆☆'.slice(0, 3 - best.stars) : '☆☆☆';
    text(c, best ? `${stars}  best ${best.score}` : `${stars}  not cleared yet`,
      card.x + 146, card.y + 396, 16.5, best ? COLORS.accent : COLORS.textDim, 'center', 650);
  }
  text(c, 'Pick a level — or press 1–4.  Every scene is drawn in code; no two lanterns are quite alike.',
    640, 692, 18, COLORS.textDim, 'center', 550);
  text(c, 'H hint · R restart · Esc menu', 640, 726, 16, COLORS.textDim, 'center', 550);
}

function drawEndCard(c, state) {
  const won = state.screen === 'win';
  c.fillStyle = 'rgba(8,6,20,0.62)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  rrect(c, 370, 168, 540, 452, 22, '#221a44', COLORS.panelEdge, 3);
  const level = LEVELS[state.level];
  if (won) {
    text(c, 'LEVEL CLEAR!', 640, 222, 44, COLORS.text, 'center', 850);
    text(c, `${level.name} — every difference found`, 640, 262, 20, COLORS.textDim, 'center', 600);
    // stars
    for (let i = 0; i < 3; i++) {
      const x = 556 + i * 84, y = 322, r = i === 1 ? 40 : 32;
      const lit = i < state.stars;
      c.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5;
        const rr = k % 2 ? r * 0.46 : r;
        const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath();
      c.fillStyle = lit ? COLORS.accent : 'rgba(255,244,214,0.16)';
      c.fill();
      c.strokeStyle = lit ? '#c47f16' : 'rgba(232,179,75,0.4)'; c.lineWidth = 2.4; c.stroke();
    }
  } else {
    text(c, 'OUT OF TIME', 640, 222, 44, COLORS.bad, 'center', 850);
    const diffs = diffsForLevel(state.level);
    text(c, `${level.name} — ${diffs.length - state.found.size} still hiding`,
      640, 262, 20, COLORS.textDim, 'center', 600);
    text(c, 'The lanterns are still lit. Look again, slower.', 640, 322, 21, COLORS.text, 'center', 600);
  }
  const acc = state.clicks ? Math.round((state.found.size / state.clicks) * 100) : 100;
  const rows = [
    ['Time used', formatClock(state.elapsed)],
    ['Accuracy', `${acc}%  (${state.mistakes} wrong)`],
    ['Hints used', String(state.hintsUsed)],
    ['Score', String(state.score)],
  ];
  rows.forEach(([k, v], i) => {
    const y = 392 + i * 40;
    text(c, k, 470, y, 20, COLORS.textDim, 'left', 600);
    text(c, v, 810, y, 21, COLORS.text, 'right', 750);
  });
  const last = state.level === LEVELS.length - 1;
  drawButton(c, OVERLAY_BUTTONS.primary,
    won ? (last ? 'Play again' : 'Next level ▸') : 'Try again',
    state.hoverBtn === 'primary');
  drawButton(c, OVERLAY_BUTTONS.secondary, 'Menu', state.hoverBtn === 'secondary');
}

export function draw(c, state) {
  drawBackground(c, state.animT);
  if (state.screen === 'menu') {
    drawMenu(c, state);
    return;
  }
  drawHud(c, state);
  drawPanel(c, state, false);
  drawPanel(c, state, true);
  drawFooter(c, state);
  drawToast(c, state);
  if (state.screen === 'win' || state.screen === 'lose') drawEndCard(c, state);
}
