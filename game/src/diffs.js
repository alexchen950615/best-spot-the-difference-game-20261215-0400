// The difference table. Each entry is one spot where picture B departs from
// picture A: scenes.js reads the id and draws that element differently on
// the B side. x/y/r are in panel space (600 x 548) and double as the click
// target and the marker circle, so what you see is exactly what you click.
export const DIFFS = [
  // ---- Level 1 · Harbor Dawn (5) -------------------------------------
  [
    { id: 'gull',       x: 308, y: 86,  r: 36, label: 'A gull has flown away' },
    { id: 'stripe',     x: 92,  y: 260, r: 38, label: 'The lighthouse changed its stripe' },
    { id: 'sail',       x: 368, y: 372, r: 50, label: 'The big sail changed colour' },
    { id: 'buoy',       x: 516, y: 466, r: 36, label: 'The red buoy is gone' },
    { id: 'crate',      x: 151, y: 449, r: 38, label: 'One crate is missing' },
  ],
  // ---- Level 2 · Night Market (7) ------------------------------------
  [
    { id: 'lantern',    x: 148, y: 158, r: 40, label: 'The big lantern turned gold' },
    { id: 'moon',       x: 518, y: 78,  r: 38, label: 'The moon filled in' },
    { id: 'sign',       x: 300, y: 296, r: 42, label: 'The stall sign changed' },
    { id: 'cat',        x: 486, y: 474, r: 38, label: 'The cat slipped away' },
    { id: 'stringlamp', x: 411, y: 146, r: 34, label: 'A string light went out' },
    { id: 'awning',     x: 484, y: 330, r: 46, label: 'The right awning changed colour' },
    { id: 'jars',       x: 108, y: 430, r: 38, label: 'One jar is missing' },
  ],
  // ---- Level 3 · The Observatory (9) ---------------------------------
  [
    { id: 'dome',       x: 208, y: 292, r: 42, label: 'The dome slit lit up' },
    { id: 'star',       x: 472, y: 88,  r: 32, label: 'A bright star vanished' },
    { id: 'owl',        x: 88,  y: 372, r: 34, label: 'The owl left its branch' },
    { id: 'cabin',      x: 484, y: 444, r: 36, label: 'The cabin window went dark' },
    { id: 'pine',       x: 544, y: 352, r: 40, label: 'A pine tree is missing' },
    { id: 'planet',     x: 362, y: 138, r: 36, label: 'The ringed planet lost its ring' },
    { id: 'scarf',      x: 138, y: 484, r: 36, label: 'The snowman changed scarves' },
    { id: 'pathlamp',   x: 322, y: 498, r: 32, label: 'A path lamp went out' },
    { id: 'flag',       x: 222, y: 214, r: 32, label: 'The dome flag changed colour' },
  ],
  // ---- Level 4 · Desert Oasis (12) -----------------------------------
  [
    { id: 'coconuts',   x: 112, y: 278, r: 36, label: 'The coconuts are gone' },
    { id: 'saddle',     x: 416, y: 380, r: 42, label: 'The camel changed its saddle' },
    { id: 'tentflap',   x: 252, y: 428, r: 42, label: 'The tent flap closed' },
    { id: 'bird',       x: 504, y: 88,  r: 32, label: 'An extra bird arrived' },
    { id: 'lily',       x: 344, y: 508, r: 34, label: 'A lily pad is missing' },
    { id: 'jar',        x: 168, y: 500, r: 32, label: 'The clay jar changed colour' },
    { id: 'flower',     x: 542, y: 302, r: 34, label: 'The cactus flower bloomed' },
    { id: 'oasislamp',  x: 302, y: 336, r: 32, label: 'The hanging lamp went out' },
    { id: 'grass',      x: 68,  y: 468, r: 32, label: 'A grass tuft vanished' },
    { id: 'carpet',     x: 434, y: 502, r: 38, label: 'The carpet stripe changed' },
    { id: 'peakflag',   x: 522, y: 182, r: 32, label: 'A flag appeared on the peak' },
    { id: 'dates',      x: 486, y: 294, r: 36, label: 'The dates ripened' },
  ],
];

export function diffsForLevel(levelIndex) {
  return DIFFS[levelIndex];
}
