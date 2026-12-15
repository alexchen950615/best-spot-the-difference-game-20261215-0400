// The four hand-drawn scenes. Every scene is painted by one function from
// the same code for both panels; when `isB` is true the elements named in
// diffs.js are drawn their "different" way. Nothing here loads an image —
// it is all canvas vector shapes, so the pair is always fair and clickable.
import { PANEL_W, PANEL_H } from './config.js';

// Deterministic pseudo-random from an index, so stars/waves never jitter
// between frames or between the two panels.
function hash(n) {
  let x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, stroke, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function skyGradient(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
}
function cloud(c, x, y, s, col) {
  ell(c, x, y, 42 * s, 16 * s, col);
  ell(c, x - 30 * s, y + 5 * s, 28 * s, 12 * s, col);
  ell(c, x + 32 * s, y + 5 * s, 30 * s, 13 * s, col);
  ell(c, x + 2 * s, y - 10 * s, 26 * s, 14 * s, col);
}
function gull(c, x, y, s, col) {
  c.beginPath();
  c.moveTo(x - 20 * s, y); c.quadraticCurveTo(x - 8 * s, y - 11 * s, x, y);
  c.quadraticCurveTo(x + 8 * s, y - 11 * s, x + 20 * s, y);
  c.strokeStyle = col; c.lineWidth = 3.4 * s; c.lineCap = 'round'; c.stroke();
  circ(c, x, y + 2 * s, 3.4 * s, col);
}
function star4(c, x, y, r, col) {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], col);
}
function pine(c, x, y, s, col, trunk = '#4a3220') {
  rrect(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, 2, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (58 + i * 30) * s;
    poly(c, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], col);
  }
}
function lantern(c, x, y, r, body, glow) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, r * 2.6);
    g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,180,60,0)');
    c.fillStyle = g; c.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2); }
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = 'rgba(90,30,10,0.55)'; c.lineWidth = 1.6;
  for (const k of [-0.5, 0, 0.5]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))) + 1, r, 0, 0, Math.PI * 2); c.stroke();
  }
  rrect(c, x - r * 0.34, y - r - 5, r * 0.68, 7, 2, '#7a4a16');
  rrect(c, x - r * 0.34, y + r - 2, r * 0.68, 7, 2, '#7a4a16');
  line(c, x, y + r + 5, x, y + r + 20, '#e8b34b', 2.4);
  circ(c, x, y + r + 24, 3.4, '#e8b34b');
}

/* ---------------- Level 1 · Harbor Dawn ---------------- */
function drawHarbor(c, B, t) {
  skyGradient(c, [[0, '#7ec8e8'], [0.42, '#cdeef2'], [0.62, '#ffe3b3'], [1, '#ffd9a0']]);
  // sun + halo
  const sg = c.createRadialGradient(472, 104, 8, 472, 104, 120);
  sg.addColorStop(0, 'rgba(255,214,110,0.95)'); sg.addColorStop(1, 'rgba(255,214,110,0)');
  c.fillStyle = sg; c.fillRect(340, 0, 260, 240);
  circ(c, 472, 104, 38, '#ffd76e'); circ(c, 472, 104, 30, '#ffe89a');
  cloud(c, 150, 66, 1, 'rgba(255,255,255,0.92)');
  cloud(c, 392, 150, 0.75, 'rgba(255,248,230,0.85)');
  cloud(c, 540, 196, 0.6, 'rgba(255,255,255,0.8)');
  // distant headland + tiny houses
  poly(c, [[330, 330], [470, 268], [600, 318], [600, 360], [330, 360]], '#8fb8a8');
  for (let i = 0; i < 5; i++) {
    const hx = 452 + i * 30, hy = 306 - (i % 2) * 12;
    rrect(c, hx, hy, 20, 16, 2, i % 2 ? '#fff3da' : '#ffd9c2');
    poly(c, [[hx - 2, hy], [hx + 22, hy], [hx + 10, hy - 11]], '#c65b3f');
  }
  // gulls (one is a difference)
  gull(c, 196, 128, 0.8, '#33566b');
  gull(c, 428, 66, 0.65, '#33566b');
  if (!B) gull(c, 308, 86, 1.15, '#23455c');
  gull(c, 512, 150, 0.55, '#4a7089');
  // sea
  const sea = c.createLinearGradient(0, 330, 0, PANEL_H);
  sea.addColorStop(0, '#3fa7c4'); sea.addColorStop(1, '#1668a0');
  c.fillStyle = sea; c.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  ell(c, 472, 356, 90, 10, 'rgba(255,220,140,0.5)');
  for (let i = 0; i < 46; i++) {
    const wx = 14 + hash(i * 3 + 1) * 572, wy = 344 + hash(i * 7 + 2) * 188;
    const bob = Math.sin(t * 1.6 + i) * 2;
    c.beginPath(); c.arc(wx, wy + bob, 9 + hash(i) * 8, Math.PI * 1.12, Math.PI * 1.88);
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2.2; c.stroke();
  }
  // rocky point + lighthouse
  poly(c, [[0, 548], [0, 400], [60, 366], [150, 380], [196, 448], [210, 548]], '#6b7d8c');
  poly(c, [[0, 548], [0, 452], [90, 420], [170, 470], [196, 548]], '#54687a');
  ell(c, 52, 452, 30, 13, '#7d92a5'); ell(c, 150, 430, 24, 10, '#7d92a5');
  const lx = 92;
  poly(c, [[lx - 30, 392], [lx + 30, 392], [lx + 21, 196], [lx - 21, 196]], '#fdf6e8');
  // stripes — the middle one is a difference
  poly(c, [[lx - 27, 356], [lx + 27, 356], [lx + 25, 316], [lx - 25, 316]], '#e04a3a');
  poly(c, [[lx - 24, 282], [lx + 24, 282], [lx + 22, 240], [lx - 22, 240]], B ? '#1f9e8f' : '#e04a3a');
  rrect(c, lx - 26, 182, 52, 16, 3, '#33566b');
  rrect(c, lx - 17, 146, 34, 38, 3, '#ffe9a8');
  line(c, lx - 17, 165, lx + 17, 165, '#33566b', 3);
  line(c, lx, 146, lx, 184, '#33566b', 3);
  poly(c, [[lx - 24, 148], [lx + 24, 148], [lx, 118]], '#c63d2e');
  circ(c, lx, 114, 5, '#33566b');
  rrect(c, lx - 9, 356, 18, 36, 7, '#33566b');
  circ(c, lx, 300, 7, '#bfe6f2'); circ(c, lx, 300, 7, null);
  c.beginPath(); c.arc(lx, 300, 7, 0, Math.PI * 2); c.strokeStyle = '#33566b'; c.lineWidth = 2.4; c.stroke();
  // big sailboat — sail colour is a difference
  const bx = 336, by = 452 + Math.sin(t * 1.3) * 3;
  line(c, bx, by - 148, bx, by - 6, '#5a3d22', 5);
  poly(c, [[bx + 6, by - 144], [bx + 6, by - 34], [bx + 78, by - 34]], B ? '#ff8c42' : '#fff7e6');
  poly(c, [[bx - 6, by - 128], [bx - 6, by - 34], [bx - 58, by - 34]], '#ffd9a0');
  poly(c, [[bx - 84, by], [bx + 88, by], [bx + 62, by + 34], [bx - 58, by + 34]], '#a63d2a');
  rrect(c, bx - 84, by - 8, 172, 10, 4, '#7a4a26');
  circ(c, bx - 34, by + 15, 7, '#ffe9a8'); circ(c, bx + 2, by + 15, 7, '#ffe9a8'); circ(c, bx + 38, by + 15, 7, '#ffe9a8');
  poly(c, [[bx, by - 148], [bx + 30, by - 140], [bx, by - 130]], '#e04a3a');
  ell(c, bx, by + 44, 96, 9, 'rgba(255,255,255,0.35)');
  // small boat right
  const sx = 512, sy = 402 + Math.sin(t * 1.7 + 2) * 2.4;
  line(c, sx, sy - 74, sx, sy - 4, '#5a3d22', 4);
  poly(c, [[sx + 5, sy - 72], [sx + 5, sy - 20], [sx + 44, sy - 20]], '#bfe6f2');
  poly(c, [[sx - 48, sy], [sx + 52, sy], [sx + 36, sy + 20], [sx - 34, sy + 20]], '#2e7d6b');
  // buoy — a difference
  if (!B) {
    const uy = 466 + Math.sin(t * 2) * 3;
    poly(c, [[516, uy - 30], [534, uy + 12], [498, uy + 12]], '#e04a3a');
    rrect(c, 504, uy - 8, 24, 9, 3, '#fff7e6');
    circ(c, 516, uy - 36, 6, '#ffd76e');
    ell(c, 516, uy + 20, 30, 6, 'rgba(255,255,255,0.4)');
  }
  // pier + crates (top crate is a difference)
  rrect(c, 0, 516, 268, 14, 3, '#8a5f36');
  for (let i = 0; i < 5; i++) rrect(c, 18 + i * 56, 516, 10, 32, 2, '#6e4a28');
  const crate = (x, y, s, col) => {
    rrect(c, x, y, s, s, 3, col);
    c.strokeStyle = 'rgba(70,40,15,0.6)'; c.lineWidth = 2.4;
    c.strokeRect(x + 2, y + 2, s - 4, s - 4);
    line(c, x + 3, y + 3, x + s - 3, y + s - 3, 'rgba(70,40,15,0.45)', 2);
    line(c, x + s - 3, y + 3, x + 3, y + s - 3, 'rgba(70,40,15,0.45)', 2);
  };
  crate(104, 470, 46, '#c98d4e'); crate(152, 470, 46, '#b87c3e');
  if (!B) crate(128, 426, 46, '#d9a35c');
  // barrels + rope coil + lamp post
  rrect(c, 214, 472, 34, 44, 8, '#7a4a26'); line(c, 214, 486, 248, 486, '#4a3220', 3); line(c, 214, 502, 248, 502, '#4a3220', 3);
  c.beginPath(); c.arc(66, 504, 15, 0, Math.PI * 2); c.strokeStyle = '#d9b878'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(66, 504, 7, 0, Math.PI * 2); c.stroke();
  line(c, 262, 516, 262, 452, '#33566b', 5);
  circ(c, 262, 444, 10, '#ffe9a8');
  c.beginPath(); c.arc(262, 444, 10, 0, Math.PI * 2); c.strokeStyle = '#33566b'; c.lineWidth = 3; c.stroke();
}

/* ---------------- Level 2 · Night Market ---------------- */
function drawMarket(c, B, t) {
  skyGradient(c, [[0, '#141b3d'], [0.55, '#2a2350'], [1, '#3d2a55']]);
  for (let i = 0; i < 70; i++) {
    const x = hash(i * 5 + 1) * 600, y = hash(i * 9 + 3) * 240;
    circ(c, x, y, 1 + hash(i) * 1.6, `rgba(255,246,220,${0.35 + hash(i * 2) * 0.6})`);
  }
  // moon — crescent vs full is a difference
  const mg = c.createRadialGradient(518, 78, 6, 518, 78, 80);
  mg.addColorStop(0, 'rgba(255,240,200,0.55)'); mg.addColorStop(1, 'rgba(255,240,200,0)');
  c.fillStyle = mg; c.fillRect(430, 0, 170, 170);
  circ(c, 518, 78, 30, '#f7e8bd');
  if (!B) circ(c, 534, 68, 26, '#1a2048');
  else { circ(c, 508, 70, 6, '#e3d0a0'); circ(c, 528, 88, 4.4, '#e3d0a0'); circ(c, 514, 92, 3.2, '#e3d0a0'); }
  // rooftops silhouette
  poly(c, [[0, 300], [0, 236], [70, 206], [150, 236], [150, 300]], '#1d1838');
  poly(c, [[420, 300], [420, 226], [500, 196], [600, 240], [600, 300]], '#1d1838');
  for (let i = 0; i < 6; i++) rrect(c, 24 + i * 20, 252 + (i % 2) * 16, 11, 14, 2, '#ffd98a');
  for (let i = 0; i < 5; i++) rrect(c, 452 + i * 28, 246 + (i % 2) * 14, 11, 14, 2, '#ffd98a');
  // string lights (one bulb is a difference)
  const stringRow = (y0, sag, n, skipIdx) => {
    c.beginPath(); c.moveTo(-6, y0);
    c.quadraticCurveTo(300, y0 + sag * 2, 606, y0 - 8);
    c.strokeStyle = 'rgba(20,14,40,0.9)'; c.lineWidth = 2.4; c.stroke();
    const cols = ['#ffb43a', '#ff6b4a', '#5ee0c8', '#ffd76e', '#ff8fb2'];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n;
      const x = -6 + u * 612;
      const y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (y0 + sag * 2) + u * u * (y0 - 8);
      if (i === skipIdx) continue;
      line(c, x, y, x, y + 9, '#14102e', 2);
      const tw = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.7);
      circ(c, x, y + 16, 6.4, cols[i % cols.length]);
      circ(c, x, y + 16, 11, `rgba(255,190,90,${0.16 * tw})`);
    }
  };
  stringRow(96, 44, 11, B ? 7 : -1);   // bulb 7 sits near (396,118)
  stringRow(168, 36, 9, -1);
  // big lantern — colour is a difference
  line(c, 148, 84, 148, 116, '#14102e', 3);
  lantern(c, 148, 158, 40, B ? '#f2b63a' : '#e23b2e', 'rgba(255,170,70,0.4)');
  line(c, 452, 120, 452, 146, '#14102e', 3);
  lantern(c, 452, 182, 32, '#ff8fb2', 'rgba(255,150,180,0.32)');
  // ground
  c.fillStyle = '#241a3e'; c.fillRect(0, 468, 600, 80);
  ell(c, 300, 512, 320, 34, 'rgba(255,180,90,0.10)');
  for (let i = 0; i < 26; i++) ell(c, 16 + hash(i * 4) * 568, 486 + hash(i * 6) * 52, 14, 4, 'rgba(255,240,210,0.07)');
  // stalls
  const stall = (x, awnA, awnB, goods) => {
    rrect(c, x, 356, 10, 118, 3, '#5a3d22'); rrect(c, x + 150, 356, 10, 118, 3, '#5a3d22');
    rrect(c, x - 8, 438, 176, 16, 3, '#7a4a26');           // counter
    rrect(c, x - 2, 454, 164, 62, 3, '#4a2f3a');           // stall body
    for (let i = 0; i < 6; i++) {                           // striped awning
      const ax = x - 14 + i * 31;
      poly(c, [[ax, 356], [ax + 31, 356], [ax + 24, 314], [ax + 7, 314]], i % 2 ? awnA : awnB);
      ell(c, ax + 15.5, 357, 15.5, 7, i % 2 ? awnA : awnB);
    }
    goods(x);
  };
  // left stall: jars (one missing is a difference)
  stall(28, '#e23b2e', '#fff1d6', (x) => {
    const jar = (jx, col) => { ell(c, jx, 424, 15, 17, col); rrect(c, jx - 8, 402, 16, 8, 3, '#7a4a16'); };
    jar(x + 34, '#3fa7a0');
    if (!B) jar(x + 80, '#e8862e');                        // middle jar near (108,430)
    jar(x + 126, '#c65b8f');
    for (let i = 0; i < 4; i++) circ(c, x + 30 + i * 34, 486, 13, ['#ffb43a', '#ff6b4a', '#ffd76e', '#9ed95e'][i]);
    rrect(c, x + 12, 496, 140, 10, 3, '#6e4a28');
  });
  // middle stall: sign (fish vs star is a difference)
  stall(222, '#2e8f86', '#fff1d6', (x) => {
    rrect(c, x + 28, 262, 104, 58, 8, '#f7e8bd');
    c.strokeStyle = '#a63d2a'; c.lineWidth = 4; c.beginPath(); c.roundRect(x + 28, 262, 104, 58, 8); c.stroke();
    if (!B) { // fish
      ell(c, x + 74, 291, 30, 14, '#2e7db8');
      poly(c, [[x + 100, 291], [x + 120, 276], [x + 120, 306]], '#2e7db8');
      circ(c, x + 56, 287, 3.6, '#fff');
    } else star4(c, x + 80, 291, 24, '#e8862e');
    line(c, x + 44, 262, x + 44, 240, '#14102e', 3); line(c, x + 116, 262, x + 116, 240, '#14102e', 3);
    // steamer baskets + steam
    for (let i = 0; i < 3; i++) { ell(c, x + 46, 430 - i * 15, 30, 10, '#d9b878'); ell(c, x + 46, 426 - i * 15, 30, 9, '#e8cc96'); }
    for (let i = 0; i < 3; i++) {
      const sy = 392 - ((t * 22 + i * 16) % 44);
      ell(c, x + 40 + i * 8 + Math.sin(t * 2 + i) * 4, sy, 7, 10, 'rgba(255,255,255,0.28)');
    }
    for (let i = 0; i < 3; i++) { circ(c, x + 104 + i * 22, 424, 10, '#fff1d6'); circ(c, x + 104 + i * 22, 421, 7, '#e8862e'); }
    rrect(c, x + 20, 478, 120, 12, 3, '#6e4a28');
    for (let i = 0; i < 4; i++) rrect(c, x + 28 + i * 30, 490, 20, 22, 3, ['#e23b2e', '#f2b63a', '#2e8f86', '#c65b8f'][i]);
  });
  // right stall: awning colour is a difference; cat sits by it
  stall(414, B ? '#8b5cc7' : '#2e8f86', '#fff1d6', (x) => {
    for (let i = 0; i < 5; i++) lantern(c, x + 24 + i * 30, 398, 11, ['#e23b2e', '#f2b63a', '#ff8fb2', '#5ee0c8', '#ff6b4a'][i], null);
    for (let i = 0; i < 4; i++) rrect(c, x + 18 + i * 38, 478, 28, 34, 3, ['#3fa7a0', '#e8862e', '#c65b8f', '#f2b63a'][i]);
  });
  // crate + cat (cat is a difference)
  rrect(c, 448, 492, 76, 44, 4, '#8a5f36');
  c.strokeStyle = 'rgba(70,40,15,0.6)'; c.lineWidth = 2.6; c.strokeRect(452, 496, 68, 36);
  line(c, 448, 514, 524, 514, 'rgba(70,40,15,0.5)', 2.4);
  if (!B) {
    const cx = 486, cy = 474;
    ell(c, cx, cy + 8, 21, 13, '#17122b');                 // body
    circ(c, cx - 16, cy - 6, 11, '#17122b');               // head
    poly(c, [[cx - 25, cy - 12], [cx - 21, cy - 24], [cx - 15, cy - 14]], '#17122b');
    poly(c, [[cx - 13, cy - 15], [cx - 8, cy - 25], [cx - 5, cy - 13]], '#17122b');
    circ(c, cx - 19, cy - 7, 2, '#ffd76e'); circ(c, cx - 12, cy - 7, 2, '#ffd76e');
    c.beginPath(); c.moveTo(cx + 19, cy + 12);
    c.quadraticCurveTo(cx + 38, cy + 6, cx + 34, cy - 14 + Math.sin(t * 2.4) * 3);
    c.strokeStyle = '#17122b'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
  }
  // stools + hanging sign left
  rrect(c, 196, 500, 34, 10, 3, '#a63d2a'); rrect(c, 202, 510, 6, 24, 2, '#7a4a26'); rrect(c, 218, 510, 6, 24, 2, '#7a4a26');
  rrect(c, 368, 500, 34, 10, 3, '#2e8f86'); rrect(c, 374, 510, 6, 24, 2, '#7a4a26'); rrect(c, 390, 510, 6, 24, 2, '#7a4a26');
}

/* ---------------- Level 3 · The Observatory ---------------- */
function drawObservatory(c, B, t) {
  skyGradient(c, [[0, '#0a1030'], [0.6, '#1b2a55'], [1, '#2c3a63']]);
  // milky way band
  c.save(); c.translate(300, 150); c.rotate(-0.42);
  const mw = c.createLinearGradient(0, -70, 0, 70);
  mw.addColorStop(0, 'rgba(200,220,255,0)'); mw.addColorStop(0.5, 'rgba(200,220,255,0.20)'); mw.addColorStop(1, 'rgba(200,220,255,0)');
  c.fillStyle = mw; c.fillRect(-380, -70, 760, 140); c.restore();
  for (let i = 0; i < 130; i++) {
    const x = hash(i * 3 + 7) * 600, y = hash(i * 11 + 1) * 330;
    const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.3);
    circ(c, x, y, 0.8 + hash(i) * 1.7, `rgba(255,250,230,${0.3 + tw * 0.65})`);
  }
  // bright star — a difference
  if (!B) { star4(c, 472, 88, 17, '#fff3c4'); circ(c, 472, 88, 5, '#fff'); }
  star4(c, 96, 70, 11, '#dfeaff'); star4(c, 540, 196, 9, '#dfeaff');
  // ringed planet — ring is a difference
  circ(c, 362, 138, 17, '#e8b878'); ell(c, 362, 132, 17, 6, '#f2d0a0');
  if (!B) {
    c.beginPath(); c.ellipse(362, 140, 34, 9, -0.28, 0, Math.PI * 2);
    c.strokeStyle = '#ffd98a'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.ellipse(362, 140, 42, 12, -0.28, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,217,138,0.5)'; c.lineWidth = 2.4; c.stroke();
  }
  // crescent moon
  circ(c, 76, 150, 24, '#f2e6c4'); circ(c, 90, 142, 20, '#131c42');
  // shooting star (animated, same on both sides)
  const sp = (t * 0.14) % 1;
  if (sp < 0.35) {
    const sx = 140 + sp * 900, sy = 60 + sp * 260;
    line(c, sx, sy, sx - 54, sy - 20, 'rgba(255,255,255,0.75)', 2.6);
    circ(c, sx, sy, 2.6, '#fff');
  }
  // far ridge + snow hill
  poly(c, [[0, 360], [120, 300], [280, 344], [430, 296], [600, 348], [600, 548], [0, 548]], '#31456e');
  poly(c, [[0, 548], [0, 428], [180, 388], [400, 420], [600, 396], [600, 548]], '#e9f1fb');
  poly(c, [[0, 548], [0, 486], [240, 452], [600, 478], [600, 548]], '#d7e6f7');
  // background pines on ridge
  for (let i = 0; i < 9; i++) pine(c, 26 + i * 68 + hash(i) * 18, 392 - hash(i * 3) * 26, 0.85, '#22365a');
  // observatory building + dome (slit + flag are differences)
  rrect(c, 128, 330, 162, 108, 6, '#8d9bb5');
  rrect(c, 128, 330, 162, 18, 6, '#6e7d99');
  for (let i = 0; i < 3; i++) rrect(c, 146 + i * 48, 368, 26, 34, 4, '#ffd98a');
  rrect(c, 196, 404, 28, 34, 4, '#4a3a2a');
  c.beginPath(); c.arc(209, 332, 84, Math.PI, 0); c.closePath();
  c.fillStyle = '#c7d2e4'; c.fill();
  c.beginPath(); c.arc(209, 332, 84, Math.PI, 0);
  c.strokeStyle = '#8d9bb5'; c.lineWidth = 3; c.stroke();
  // dome slit
  poly(c, [[196, 332], [222, 332], [216, 258], [202, 258]], B ? '#ffd76e' : '#1b2a55');
  if (B) { const g = c.createRadialGradient(209, 292, 4, 209, 292, 70);
    g.addColorStop(0, 'rgba(255,215,110,0.5)'); g.addColorStop(1, 'rgba(255,215,110,0)');
    c.fillStyle = g; c.fillRect(130, 220, 160, 150); }
  // telescope poking out
  line(c, 209, 300, 258, 240, '#e8eef7', 13);
  line(c, 209, 300, 258, 240, '#5a6b87', 13);
  line(c, 216, 292, 262, 238, '#dfe8f5', 9);
  circ(c, 264, 236, 8, '#33415e');
  // flag on dome — colour is a difference
  line(c, 209, 248, 209, 206, '#33415e', 3.4);
  poly(c, [[209, 206], [240, 214], [209, 224]], B ? '#2e9e8f' : '#e04a3a');
  // cabin (window is a difference)
  rrect(c, 440, 416, 104, 66, 4, '#6e4a30');
  poly(c, [[430, 418], [554, 418], [492, 378]], '#4a3220');
  poly(c, [[430, 418], [554, 418], [492, 378]], 'rgba(255,255,255,0)');
  ell(c, 492, 392, 46, 9, '#f4f9ff');
  rrect(c, 466, 428, 36, 32, 3, B ? '#22304d' : '#ffd76e');
  line(c, 484, 428, 484, 460, '#4a3220', 3); line(c, 466, 444, 502, 444, '#4a3220', 3);
  rrect(c, 514, 438, 22, 44, 3, '#4a3220');
  rrect(c, 520, 386, 14, 26, 2, '#7d6a58');
  for (let i = 0; i < 3; i++) {
    const sy = 376 - ((t * 16 + i * 18) % 52);
    ell(c, 527 + Math.sin(t * 1.6 + i * 2) * 5, sy, 8 + i * 2, 7, 'rgba(240,246,255,0.4)');
  }
  // foreground pines (one is a difference) + owl branch
  pine(c, 44, 500, 1.5, '#1d3a34');
  pine(c, 352, 478, 1.15, '#24503f');
  if (!B) pine(c, 544, 452, 1.55, '#1d3a34');
  // bare branch + owl (owl is a difference)
  line(c, 30, 402, 118, 384, '#3a2a1c', 7);
  line(c, 74, 392, 96, 366, '#3a2a1c', 4);
  if (!B) {
    ell(c, 88, 372, 15, 19, '#8a6a45');
    ell(c, 88, 380, 9, 12, '#e8d9b8');
    circ(c, 82, 362, 6, '#f7ecd4'); circ(c, 94, 362, 6, '#f7ecd4');
    circ(c, 82, 362, 3, '#1b1633'); circ(c, 94, 362, 3, '#1b1633');
    poly(c, [[85, 368], [91, 368], [88, 373]], '#e8862e');
    poly(c, [[76, 352], [80, 342], [84, 352]], '#8a6a45');
    poly(c, [[92, 352], [96, 342], [100, 352]], '#8a6a45');
  }
  // snowman (scarf is a difference)
  circ(c, 138, 506, 27, '#ffffff'); circ(c, 138, 464, 19, '#ffffff');
  circ(c, 132, 460, 2.6, '#1b1633'); circ(c, 144, 460, 2.6, '#1b1633');
  poly(c, [[138, 464], [156, 468], [138, 470]], '#e8862e');
  rrect(c, 118, 478, 40, 11, 5, B ? '#2e9e5b' : '#e04a3a');
  rrect(c, 146, 486, 11, 26, 4, B ? '#2e9e5b' : '#e04a3a');
  circ(c, 138, 502, 3, '#33415e'); circ(c, 138, 516, 3, '#33415e');
  line(c, 114, 498, 88, 478, '#6e4a30', 4); line(c, 162, 498, 188, 480, '#6e4a30', 4);
  // path + lamps (one lamp is a difference)
  poly(c, [[250, 548], [330, 548], [306, 452], [272, 452]], 'rgba(160,185,220,0.55)');
  const pathLamp = (x, y, lit) => {
    line(c, x, y, x, y - 34, '#33415e', 4);
    circ(c, x, y - 42, 8, lit ? '#ffd76e' : '#5a6b87');
    if (lit) { const g = c.createRadialGradient(x, y - 42, 2, x, y - 42, 34);
      g.addColorStop(0, 'rgba(255,215,110,0.55)'); g.addColorStop(1, 'rgba(255,215,110,0)');
      c.fillStyle = g; c.fillRect(x - 34, y - 76, 68, 68); }
  };
  pathLamp(256, 536, true);
  pathLamp(322, 540, !B);      // lamp head near (322,498)
  pathLamp(382, 520, true);
  // footprints + sled
  for (let i = 0; i < 6; i++) ell(c, 282 + (i % 2) * 16, 532 - i * 13, 5, 8, 'rgba(120,150,195,0.6)', 0.2);
  rrect(c, 404, 508, 58, 9, 4, '#c63d2e');
  line(c, 410, 524, 456, 524, '#8d9bb5', 4);
  line(c, 416, 517, 416, 524, '#8d9bb5', 3); line(c, 450, 517, 450, 524, '#8d9bb5', 3);
}

/* ---------------- Level 4 · Desert Oasis ---------------- */
function palm(c, x, y, s, lean, frondCol) {
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 0.4, y - 90 * s, x + lean, y - 168 * s);
  c.strokeStyle = '#8a5f36'; c.lineWidth = 13 * s; c.lineCap = 'round'; c.stroke();
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 0.4, y - 90 * s, x + lean, y - 168 * s);
  c.strokeStyle = 'rgba(70,40,15,0.35)'; c.lineWidth = 4 * s; c.stroke();
  const tx = x + lean, ty = y - 168 * s;
  for (const deg of [172, 142, 112, 82, 52, 22, -8]) {
    const a = (deg * Math.PI) / 180;
    const ex = tx + Math.cos(a) * 92 * s;
    const ey = ty - Math.sin(a) * 40 * s + 36 * s;
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 58 * s - 8 * s, ex, ey);
    c.strokeStyle = frondCol; c.lineWidth = 7 * s; c.lineCap = 'round'; c.stroke();
  }
  return [tx, ty];
}
function drawOasis(c, B, t) {
  skyGradient(c, [[0, '#f7b267'], [0.45, '#f4845f'], [0.72, '#e8a06a'], [1, '#e8c078']]);
  const sg = c.createRadialGradient(150, 120, 10, 150, 120, 170);
  sg.addColorStop(0, 'rgba(255,230,170,0.95)'); sg.addColorStop(1, 'rgba(255,230,170,0)');
  c.fillStyle = sg; c.fillRect(0, 0, 340, 300);
  circ(c, 150, 120, 44, '#ffe3a3'); circ(c, 150, 120, 35, '#fff0c0');
  cloud(c, 420, 74, 0.9, 'rgba(255,220,190,0.75)');
  cloud(c, 250, 140, 0.65, 'rgba(255,205,170,0.65)');
  // birds (extra bird is a difference)
  gull(c, 356, 96, 0.8, '#6b3a2a');
  gull(c, 452, 140, 0.6, '#6b3a2a');
  if (B) gull(c, 504, 88, 1.0, '#4a2a1e');
  // mountains (peak flag is a difference)
  poly(c, [[330, 330], [470, 168], [600, 300], [600, 360], [330, 360]], '#b06a52');
  poly(c, [[430, 330], [522, 196], [600, 290], [600, 360], [430, 360]], '#96543f');
  poly(c, [[500, 226], [522, 196], [546, 228], [532, 220], [522, 232], [512, 218]], '#f7e3c8');
  if (B) { line(c, 522, 200, 522, 168, '#4a2a1e', 3);
    poly(c, [[522, 168], [548, 176], [522, 186]], '#e23b2e'); }
  poly(c, [[0, 340], [110, 252], [240, 330], [240, 370], [0, 370]], '#c07a58');
  // dunes
  poly(c, [[0, 548], [0, 392], [200, 356], [420, 396], [600, 372], [600, 548]], '#eec27e');
  poly(c, [[0, 548], [0, 468], [220, 428], [460, 462], [600, 440], [600, 548]], '#e2ac5e');
  c.beginPath(); c.moveTo(0, 392); c.quadraticCurveTo(200, 356, 420, 396);
  c.strokeStyle = 'rgba(255,240,200,0.8)'; c.lineWidth = 3; c.stroke();
  for (let i = 0; i < 22; i++) {
    const x = 20 + hash(i * 7) * 560, y = 430 + hash(i * 3) * 100;
    c.beginPath(); c.arc(x, y, 12 + hash(i) * 16, Math.PI * 1.15, Math.PI * 1.7);
    c.strokeStyle = 'rgba(180,120,55,0.4)'; c.lineWidth = 2.2; c.stroke();
  }
  // pond + lilies (one lily is a difference)
  ell(c, 330, 508, 128, 34, '#3fa7a0');
  ell(c, 330, 502, 112, 27, '#5ec4b8');
  ell(c, 292, 496, 52, 9, 'rgba(255,240,200,0.55)');
  for (let i = 0; i < 4; i++) {
    const x = 258 + i * 46, y = 514 - (i % 2) * 12;
    c.beginPath(); c.arc(x, y, 13, Math.PI * 0.18, Math.PI * 1.92);
    c.lineTo(x, y); c.closePath(); c.fillStyle = '#2e8f5b'; c.fill();
  }
  if (!B) {
    c.beginPath(); c.arc(344, 508, 15, Math.PI * 0.18, Math.PI * 1.92);
    c.lineTo(344, 508); c.closePath(); c.fillStyle = '#35a868'; c.fill();
    circ(c, 344, 502, 5, '#ff8fb2');
  }
  circ(c, 396, 496, 4.6, '#ff8fb2');
  // palms (coconuts + dates are differences)
  const [p1x, p1y] = palm(c, 84, 470, 1.25, 28, '#2e8f5b');   // crown near (112,260)... coconuts drawn lower
  if (!B) { circ(c, 98, 280, 11, '#6e4a28'); circ(c, 124, 286, 11, '#7d5830'); circ(c, 111, 264, 10, '#7d5830'); }
  palm(c, 196, 486, 0.85, -20, '#35a868');
  const [p3x, p3y] = palm(c, 500, 452, 1.05, -18, '#2e8f5b');
  // date cluster near (482,222)
  for (let i = 0; i < 7; i++) {
    circ(c, 474 + (i % 3) * 13, 282 + Math.floor(i / 3) * 14, 7, B ? '#e23b2e' : '#f2b63a');
  }
  void p1x; void p1y; void p3x; void p3y;
  // tent (flap is a difference) + hanging lamp (a difference)
  poly(c, [[168, 478], [336, 478], [252, 356]], '#a63d2a');
  poly(c, [[168, 478], [252, 478], [252, 356]], '#c65b3f');
  for (let i = 0; i < 4; i++) line(c, 196 + i * 38, 478 - i * 0, 252, 356, 'rgba(90,35,20,0.35)', 2.4);
  poly(c, [[214, 400], [290, 400], [252, 356]], '#e8b34b');
  if (!B) poly(c, [[226, 478], [278, 478], [252, 402]], '#3a2018');       // open dark doorway
  else { poly(c, [[226, 478], [278, 478], [252, 402]], '#8f4a34');
    line(c, 252, 402, 252, 478, '#5a2c1c', 3.4); }
  line(c, 252, 356, 252, 330, '#4a2a1e', 3.4);
  lantern(c, 302, 336, 17, B ? '#7d6a58' : '#f2b63a', B ? null : 'rgba(255,190,90,0.5)');
  line(c, 302, 306, 302, 320, '#4a2a1e', 2.6);
  // camel (saddle is a difference)
  const cx = 424, cy = 412;
  ell(c, cx, cy, 52, 27, '#c98d4e');
  ell(c, cx - 8, cy - 28, 24, 18, '#c98d4e');                    // hump
  rrect(c, cx - 30, cy - 46, 46, 20, 6, B ? '#2e8f86' : '#c63d2e');  // saddle near (424,396)... cy-46=366
  rrect(c, cx - 30, cy - 30, 46, 7, 3, '#e8b34b');
  c.beginPath(); c.moveTo(cx + 44, cy - 12);
  c.quadraticCurveTo(cx + 72, cy - 34, cx + 70, cy - 62);
  c.strokeStyle = '#c98d4e'; c.lineWidth = 17; c.lineCap = 'round'; c.stroke();
  ell(c, cx + 76, cy - 66, 17, 11, '#c98d4e', 0.35);             // head
  circ(c, cx + 72, cy - 70, 2.8, '#2a1a10');
  poly(c, [[cx + 62, cy - 74], [cx + 66, cy - 86], [cx + 71, cy - 74]], '#b87c3e');
  for (const [lx2, bend] of [[-38, 4], [-20, -3], [26, -4], [42, 5]]) {
    line(c, cx + lx2, cy + 18, cx + lx2 + bend, cy + 62, '#b87c3e', 10);
    ell(c, cx + lx2 + bend + 3, cy + 64, 9, 4.4, '#a66e34');
  }
  c.beginPath(); c.moveTo(cx - 50, cy - 8);
  c.quadraticCurveTo(cx - 66, cy + 16, cx - 60, cy + 38);
  c.strokeStyle = '#b87c3e'; c.lineWidth = 6; c.stroke();
  ell(c, cx + 4, cy + 70, 78, 8, 'rgba(160,100,40,0.35)');
  // cactus (flower is a difference)
  rrect(c, 532, 300, 21, 92, 10, '#2e8f5b');
  rrect(c, 508, 330, 14, 40, 7, '#2e8f5b'); rrect(c, 508, 358, 28, 13, 6, '#2e8f5b');
  rrect(c, 560, 318, 14, 34, 7, '#35a868'); rrect(c, 546, 340, 28, 13, 6, '#35a868');
  if (B) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
      ell(c, 542 + Math.cos(a) * 9, 296 + Math.sin(a) * 9, 7, 5, '#ff8fb2', a); }
    circ(c, 542, 296, 5, '#ffd76e'); }
  // carpet (stripe is a difference)
  poly(c, [[384, 522], [486, 522], [470, 492], [398, 492]], '#a63d5b');
  poly(c, [[392, 514], [478, 514], [468, 498], [400, 498]], B ? '#2e8f86' : '#e8b34b');
  poly(c, [[420, 510], [434, 500], [448, 510], [434, 518]], '#f7e8bd');
  // clay jar (colour is a difference) + bowls
  ell(c, 168, 502, 19, 24, B ? '#3fa7a0' : '#c65b3f');
  rrect(c, 157, 474, 22, 10, 3, B ? '#2e7d76' : '#a64a30');
  ell(c, 168, 474, 11, 4, '#3a2018');
  ell(c, 128, 522, 17, 8, '#e8b34b'); ell(c, 208, 524, 15, 7, '#c65b8f');
  // grass tufts (one is a difference)
  const tuft = (x, y, s) => { for (let i = -2; i <= 2; i++)
    line(c, x, y, x + i * 7 * s, y - (24 - Math.abs(i) * 4) * s, '#5a9e4a', 3.4); };
  if (!B) tuft(68, 482, 1.1);
  tuft(238, 520, 0.9); tuft(472, 462, 0.85); tuft(140, 452, 0.8);
  // rocks + footprints
  ell(c, 44, 528, 26, 12, '#b87c5e'); ell(c, 566, 500, 30, 14, '#b87c5e'); ell(c, 540, 524, 18, 9, '#c98d6e');
  for (let i = 0; i < 5; i++) ell(c, 330 + i * 22, 470 + (i % 2) * 9, 7, 4, 'rgba(160,100,40,0.5)', 0.4);
}

const PAINTERS = [drawHarbor, drawMarket, drawObservatory, drawOasis];

export function drawScene(ctx, levelIndex, isB, t) {
  PAINTERS[levelIndex](ctx, isB, t);
}
