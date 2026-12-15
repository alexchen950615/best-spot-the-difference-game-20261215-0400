// Twin Lanterns — layout, palette and level metadata. One job: constants.
export const VIEW_W = 1280;
export const VIEW_H = 800;

// The two picture panels. Scene space is PANEL_W x PANEL_H; every difference
// in diffs.js is defined in that space, so a click on either panel maps back
// to the same coordinates.
export const PANEL_W = 600;
export const PANEL_H = 548;
export const PANEL_Y = 128;
export const PANEL_A_X = 24;
export const PANEL_B_X = VIEW_W - 24 - PANEL_W;

export const LEVELS = [
  { name: 'Harbor Dawn',      sub: 'Lighthouse, boats and gulls',   time: 180 },
  { name: 'Night Market',     sub: 'Lanterns, stalls and a cat',    time: 210 },
  { name: 'The Observatory',  sub: 'Stars, pines and one owl',      time: 240 },
  { name: 'Desert Oasis',     sub: 'Palms, a camel and still water', time: 300 },
];

export const HINTS_PER_LEVEL = 3;
export const MISS_TIME_PENALTY = 5;   // seconds
export const HINT_SCORE_COST = 150;
export const FIND_BASE_SCORE = 100;
export const COMBO_STEP = 20;

export const COLORS = {
  bgTop: '#1b1633',
  bgBottom: '#0d0a1f',
  panelEdge: '#e8b34b',
  hudCard: 'rgba(255,244,214,0.07)',
  hudLine: 'rgba(232,179,75,0.45)',
  accent: '#ffb43a',
  accent2: '#ff6b4a',
  good: '#5ee08a',
  bad: '#ff5470',
  text: '#f7ecd4',
  textDim: '#b8a888',
  button: '#2c2150',
  buttonHot: '#453173',
};

// Clickable HUD / footer buttons, shared by render.js (drawing) and
// input.js (hit-testing) so the two can never drift apart.
export const BUTTONS = {
  hint:    { x: 24,   y: 692, w: 210, h: 56, label: 'Hint' },
  restart: { x: 250,  y: 692, w: 210, h: 56, label: 'Restart' },
  menu:    { x: 1046, y: 692, w: 210, h: 56, label: 'Menu' },
};
export const LEVEL_PILLS = LEVELS.map((_, i) => ({
  x: 560 + i * 76, y: 692, w: 64, h: 56, level: i,
}));

// Menu level cards and end-of-level overlay buttons (shared draw/hit-test).
export const MENU_CARDS = LEVELS.map((_, i) => ({
  x: 24 + i * 308, y: 216, w: 292, h: 428, level: i,
}));
export const OVERLAY_BUTTONS = {
  primary:   { x: 440, y: 556, w: 190, h: 58 },
  secondary: { x: 650, y: 556, w: 190, h: 58 },
};
