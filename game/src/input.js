// Pointer + keyboard. Translates raw events into game actions through the
// handlers object main.js supplies; knows the layout, nothing about rules.
import {
  VIEW_W, VIEW_H, PANEL_W, PANEL_H, PANEL_Y, PANEL_A_X, PANEL_B_X,
  BUTTONS, LEVEL_PILLS, MENU_CARDS, OVERLAY_BUTTONS,
} from './config.js';

function inside(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

// Which panel (if any) a point is in, in panel coordinates.
export function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= PANEL_A_X && x <= PANEL_A_X + PANEL_W) {
    return { isB: false, x: x - PANEL_A_X, y: y - PANEL_Y };
  }
  if (x >= PANEL_B_X && x <= PANEL_B_X + PANEL_W) {
    return { isB: true, x: x - PANEL_B_X, y: y - PANEL_Y };
  }
  return null;
}

export function buttonAt(x, y, screen) {
  if (screen === 'win' || screen === 'lose') {
    if (inside(x, y, OVERLAY_BUTTONS.primary)) return 'primary';
    if (inside(x, y, OVERLAY_BUTTONS.secondary)) return 'secondary';
    return null;
  }
  if (screen !== 'play') return null;
  for (const name of Object.keys(BUTTONS)) {
    if (inside(x, y, BUTTONS[name])) return name;
  }
  for (const pill of LEVEL_PILLS) {
    if (inside(x, y, pill)) return `level${pill.level}`;
  }
  return null;
}

export function cardAt(x, y) {
  for (const card of MENU_CARDS) if (inside(x, y, card)) return card.level;
  return null;
}

export function attachInput(canvas, handlers) {
  const toView = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
    };
  };
  canvas.addEventListener('pointermove', (event) => {
    const p = toView(event);
    handlers.onHover(p.x, p.y);
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toView(event);
    handlers.onClick(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => handlers.onHover(-1, -1));
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h') handlers.onKey('hint');
    else if (key === 'r') handlers.onKey('restart');
    else if (key === 'escape') handlers.onKey('menu');
    else if (key >= '1' && key <= '4') handlers.onKey(`level${Number(key) - 1}`);
    else if (key === 'enter' || key === ' ') handlers.onKey('confirm');
  });
}
