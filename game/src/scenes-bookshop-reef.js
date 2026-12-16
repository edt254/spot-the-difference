// Levels 3-4: The Cozy Bookshop and Coral Reef Post Office.
// `alt` holds the difference ids switched on for the twin panel.

import {
  W, H, INK, makeRng, range, pick, skyGradient, rr, circ, ell, poly, line,
  curve, star, heart, flower, leaf, text, groundShadow, sparkles, speckle,
  cat,
} from './draw-helpers.js';

const SPINES = ['#e14b3f', '#ffb43a', '#159a8c', '#7c5cbf', '#4a90d9', '#ff8fab', '#5cb85c', '#f2792f'];

function bookRow(ctx, rng, x, y, w, shelfY, special) {
  let bx = x;
  let i = 0;
  while (bx < x + w - 16) {
    const bw = range(rng, 15, 24);
    const bh = range(rng, 52, 74);
    let color = pick(rng, SPINES);
    let lean = 0;
    if (special && i === special.index) {
      color = special.color;
      lean = special.lean || 0;
    }
    ctx.save();
    ctx.translate(bx + bw / 2, shelfY);
    ctx.rotate(lean);
    rr(ctx, -bw / 2, -bh, bw, bh, 3, color, 'rgba(43,33,64,0.4)');
    line(ctx, -bw / 2 + 3, -bh + 10, bw / 2 - 3, -bh + 10, 'rgba(255,247,232,0.75)', 2.6);
    line(ctx, -bw / 2 + 3, -14, bw / 2 - 3, -14, 'rgba(255,247,232,0.6)', 2.6);
    if (i % 3 === 0) circ(ctx, 0, -bh / 2, 3.4, 'rgba(255,247,232,0.8)');
    ctx.restore();
    bx += bw + 2.5;
    i++;
  }
}

function shelfUnit(ctx, rng, x, y, w, rows, specialRow, special) {
  rr(ctx, x - 8, y - 10, w + 16, rows * 92 + 26, 10, '#6e4a2a', INK);
  rr(ctx, x, y, w, rows * 92 + 8, 6, '#4a3220');
  for (let r = 0; r < rows; r++) {
    const shelfY = y + 84 + r * 92;
    bookRow(ctx, rng, x + 8, y + r * 92, w - 16, shelfY, r === specialRow ? special : null);
    rr(ctx, x - 4, shelfY, w + 8, 10, 4, '#8a5f36', 'rgba(43,33,64,0.4)');
  }
}

export function drawBookshop(ctx, alt, t) {
  const rng = makeRng(424242);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#2a6a6e'], [0.7, '#1f565e'], [1, '#17454e']]);
  speckle(ctx, rng, 130, [0, 0, W, 408], ['#ffd98a', '#b9ecd9'], 1.9);
  ctx.fillStyle = '#8a5f36';
  ctx.fillRect(0, 408, W, H - 408);
  for (let i = 0; i < 10; i++) line(ctx, i * 70 + 10, 408, i * 70 - 16, 500, 'rgba(60,38,18,0.5)', 4);
  line(ctx, 0, 408, W, 408, '#5c3f24', 6);
  ell(ctx, 330, 458, 190, 34, '#7c3a4e');
  ell(ctx, 330, 458, 158, 26, '#9c4a62');
  ell(ctx, 330, 458, 112, 18, '#c96f7e');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    circ(ctx, 330 + Math.cos(a) * 140, 458 + Math.sin(a) * 21, 4.5, '#ffd98a');
  }

  // Fairy lights along the top of the wall.
  curve(ctx, -8, 26, 320, 74, 648, 22, 'rgba(20,30,40,0.8)', 2.6);
  for (let i = 0; i < 15; i++) {
    const fx = 18 + i * 43;
    const fy = 30 + Math.sin((i / 14) * Math.PI) * 30;
    const lit = 0.55 + 0.45 * Math.sin(t * 0.003 + i * 1.7);
    ctx.save();
    ctx.globalAlpha = 0.35 + lit * 0.4;
    circ(ctx, fx, fy + 9, 13, 'rgba(255,205,110,0.5)');
    ctx.restore();
    line(ctx, fx, fy, fx, fy + 6, '#20303a', 2.4);
    circ(ctx, fx, fy + 11, 5.5, pick(rng, ['#ffd23e', '#ff8fab', '#7fd8c9', '#ffb43a']));
  }

  // Left bookcase. One tall book changes colour and leans in the twin.
  shelfUnit(ctx, rng, 34, 66, 196, 3, 1,
    on('book-row') ? { index: 4, color: '#ffd23e', lean: 0.16 } : { index: 4, color: '#e14b3f', lean: 0 });
  text(ctx, 'TALES', 132, 52, 17, '#ffd98a');

  // Ladder leaning on the left bookcase.
  ctx.save();
  ctx.translate(252, 408);
  ctx.rotate(0.17);
  line(ctx, -16, 0, -16, -300, '#a9713f', 8);
  line(ctx, 16, 0, 16, -300, '#a9713f', 8);
  for (let i = 0; i < 7; i++) line(ctx, -16, -34 - i * 40, 16, -34 - i * 40, '#c98a52', 6);
  ctx.restore();

  // Arched window: a crescent moon becomes full in the twin.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(292, 300);
  ctx.lineTo(292, 140);
  ctx.arc(352, 140, 60, Math.PI, 0);
  ctx.lineTo(412, 300);
  ctx.closePath();
  ctx.clip();
  const night = ctx.createLinearGradient(0, 70, 0, 300);
  night.addColorStop(0, '#1c2450');
  night.addColorStop(1, '#4a5a9e');
  ctx.fillStyle = night;
  ctx.fillRect(288, 66, 128, 238);
  sparkles(ctx, rng, 22, [296, 76, 408, 280], '#ffe9b8', t);
  if (on('window-moon')) {
    circ(ctx, 352, 128, 27, '#fff3c4');
    circ(ctx, 342, 118, 6, '#e8d8a8');
    circ(ctx, 362, 140, 4.5, '#e8d8a8');
  } else {
    circ(ctx, 352, 128, 27, '#fff3c4');
    circ(ctx, 366, 118, 23, '#27306a');
  }
  poly(ctx, [[288, 300], [330, 248], [368, 276], [396, 252], [416, 300]], '#2a3a6e');
  for (let i = 0; i < 26; i++) {
    const rx = range(rng, 296, 408);
    const ry = range(rng, 90, 292);
    line(ctx, rx, ry, rx - 5, ry + 13, 'rgba(190,220,255,0.5)', 2);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(292, 300);
  ctx.lineTo(292, 140);
  ctx.arc(352, 140, 60, Math.PI, 0);
  ctx.lineTo(412, 300);
  ctx.strokeStyle = '#6e4a2a';
  ctx.lineWidth = 10;
  ctx.stroke();
  line(ctx, 352, 82, 352, 300, '#6e4a2a', 6);
  line(ctx, 292, 196, 412, 196, '#6e4a2a', 6);
  rr(ctx, 282, 298, 140, 14, 6, '#8a5f36', INK);
  // Curtains.
  poly(ctx, [[288, 92], [318, 84], [310, 300], [288, 300]], '#c94a62', INK);
  poly(ctx, [[416, 92], [386, 84], [394, 300], [416, 300]], '#c94a62', INK);
  for (const cx of [298, 406]) {
    curve(ctx, cx, 110, cx + (cx < 352 ? 6 : -6), 200, cx, 292, 'rgba(120,30,50,0.6)', 3);
  }
  circ(ctx, 306, 238, 7, '#ffd23e');
  circ(ctx, 398, 238, 7, '#ffd23e');

  // Right bookcase, shorter, with a clock above it.
  shelfUnit(ctx, rng, 470, 178, 140, 2, -1, null);
  text(ctx, 'POEMS', 540, 164, 15, '#ffd98a');
  // Clock: the hands tell a different time in the twin.
  circ(ctx, 512, 102, 40, '#fff7e8', '#6e4a2a');
  circ(ctx, 512, 102, 34, 'none', 'rgba(43,33,64,0.25)');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 512 + Math.sin(a) * 28, 102 - Math.cos(a) * 28, i % 3 === 0 ? 3.4 : 1.8, '#5b4a7a');
  }
  const hourA = on('clock') ? (7.4 / 12) * Math.PI * 2 : (4 / 12) * Math.PI * 2;
  const minA = on('clock') ? (25 / 60) * Math.PI * 2 : 0;
  line(ctx, 512, 102, 512 + Math.sin(hourA) * 18, 102 - Math.cos(hourA) * 18, '#2b2140', 5);
  line(ctx, 512, 102, 512 + Math.sin(minA) * 26, 102 - Math.cos(minA) * 26, '#e14b3f', 3.6);
  circ(ctx, 512, 102, 4.5, '#ffb43a');
  // Framed picture beside the clock.
  rr(ctx, 566, 66, 58, 72, 6, '#6e4a2a', INK);
  rr(ctx, 573, 73, 44, 58, 4, '#bfe3ef');
  circ(ctx, 595, 94, 11, '#ffd23e');
  poly(ctx, [[573, 131], [590, 106], [604, 120], [612, 112], [617, 131]], '#5cb85c');

  // Floor lamp: coral shade in the original, teal in the twin.
  groundShadow(ctx, 448, 440, 34, 8);
  line(ctx, 448, 438, 448, 322, '#3a2a5e', 6);
  ell(ctx, 448, 442, 26, 7, '#3a2a5e');
  const lampGlow = ctx.createRadialGradient(448, 300, 8, 448, 300, 96);
  lampGlow.addColorStop(0, 'rgba(255,214,140,0.6)');
  lampGlow.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(348, 200, 200, 200);
  poly(ctx, [[420, 322], [476, 322], [462, 272], [434, 272]], on('lamp') ? '#159a8c' : '#ff7a5e', INK);
  ell(ctx, 448, 322, 28, 7, '#ffe9a8');
  circ(ctx, 448, 262, 6, '#ffd23e');

  // Armchair with the shop cat asleep on it; its bow vanishes in the twin.
  groundShadow(ctx, 338, 448, 104, 12);
  rr(ctx, 262, 318, 152, 104, 30, '#b84a62', INK);
  rr(ctx, 280, 334, 116, 76, 24, '#c95a72');
  rr(ctx, 250, 366, 44, 66, 20, '#a83e56', INK);
  rr(ctx, 382, 366, 44, 66, 20, '#a83e56', INK);
  rr(ctx, 282, 392, 112, 34, 16, '#d97a8e', INK);
  for (const bx of [306, 338, 370]) circ(ctx, bx, 356, 4.5, 'rgba(90,25,45,0.65)');
  line(ctx, 282, 432, 278, 450, '#5c3f24', 7);
  line(ctx, 394, 432, 398, 450, '#5c3f24', 7);
  cat(ctx, 338, 392, 0.92, '#8e9bb8', '#e8ecf6',
    { bow: on('shop-cat') ? null : '#ffd23e', tailSide: -1 });
  // Open book on the chair arm.
  poly(ctx, [[386, 372], [408, 364], [408, 384], [386, 390]], '#fff7e8', INK);
  poly(ctx, [[408, 364], [430, 372], [430, 390], [408, 384]], '#fff3e0', INK);
  line(ctx, 408, 364, 408, 384, 'rgba(43,33,64,0.4)', 2.4);

  // Side table with teapot and mug.
  groundShadow(ctx, 196, 452, 56, 9);
  line(ctx, 172, 452, 180, 402, '#5c3f24', 6);
  line(ctx, 220, 452, 212, 402, '#5c3f24', 6);
  ell(ctx, 196, 400, 52, 11, '#8a5f36');
  ell(ctx, 196, 396, 52, 11, '#a9713f');
  ell(ctx, 184, 380, 22, 17, '#159a8c');
  circ(ctx, 184, 364, 6, '#0d7568');
  curve(ctx, 164, 376, 148, 368, 152, 356, '#0d7568', 6);
  curve(ctx, 204, 372, 220, 380, 206, 390, '#0d7568', 5);
  rr(ctx, 216, 376, 20, 18, 5, '#ff8fab', INK);
  curve(ctx, 236, 380, 246, 385, 236, 390, '#e14b3f', 3.4);
  heart(ctx, 226, 385, 5, '#fff7e8');
  curve(ctx, 182, 352, 176, 340, 184, 330, 'rgba(255,255,255,0.75)', 3);
  curve(ctx, 194, 352, 200, 340, 192, 330, 'rgba(255,255,255,0.6)', 3);

  // Potted plant: three flowers, or one in the twin.
  groundShadow(ctx, 84, 462, 42, 8);
  poly(ctx, [[56, 420], [112, 420], [102, 462], [66, 462]], '#c96f4a', INK);
  rr(ctx, 50, 408, 68, 15, 6, '#a85a38', INK);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    leaf(ctx, 84 + Math.cos(a) * 34, 408 + Math.sin(a) * 34, 21,
      i % 2 ? '#3a9a5c' : '#5cb85c', a + Math.PI / 2);
  }
  flower(ctx, 62, 362, 11, '#ff8fab', '#ffd23e');
  if (!on('plant')) {
    flower(ctx, 88, 344, 13, '#ffb43a', '#e14b3f');
    flower(ctx, 110, 366, 11, '#c9a8f0', '#ffd23e');
  }

  // Globe on a stand: the ocean changes colour in the twin.
  groundShadow(ctx, 562, 462, 48, 9);
  line(ctx, 562, 462, 562, 428, '#6e4a2a', 7);
  ell(ctx, 562, 464, 34, 8, '#6e4a2a');
  ctx.save();
  ctx.beginPath();
  ctx.arc(562, 388, 40, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = on('globe') ? '#7c5cbf' : '#4a90d9';
  ctx.fillRect(520, 346, 84, 84);
  ell(ctx, 544, 372, 19, 13, '#5cb85c', -0.4);
  ell(ctx, 578, 402, 16, 19, '#7ec850', 0.4);
  ell(ctx, 552, 410, 11, 8, '#ffb43a', 0.2);
  ell(ctx, 586, 364, 10, 7, '#5cb85c', 0.3);
  ctx.restore();
  circ(ctx, 562, 388, 40, 'none', '#6e4a2a');
  ctx.beginPath();
  ctx.ellipse(562, 388, 47, 40, 0.42, Math.PI * 0.55, Math.PI * 1.5);
  ctx.strokeStyle = '#b97a34';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Small framed prints and a trailing plant atop the left bookcase.
  rr(ctx, 438, 84, 34, 44, 5, '#6e4a2a', INK);
  rr(ctx, 443, 89, 24, 34, 3, '#ffe3ec');
  heart(ctx, 455, 106, 8, '#ff6b5e');
  for (let i = 0; i < 5; i++) {
    curve(ctx, 66 + i * 9, 58, 58 + i * 11, 84 + i * 5, 66 + i * 10, 104 + i * 4, '#3a9a5c', 3.4);
    leaf(ctx, 62 + i * 11, 92 + i * 4, 9, i % 2 ? '#5cb85c' : '#3a9a5c', 0.7 - i * 0.3);
  }
  rr(ctx, 52, 40, 44, 20, 6, '#c96f4a', INK);
  // Rug fringe and a pair of reading glasses left on the rug.
  for (let i = 0; i < 13; i++) {
    line(ctx, 196 + i * 22, 484, 192 + i * 22, 494, 'rgba(255,227,236,0.8)', 3);
  }
  circ(ctx, 452, 470, 11, 'none', '#3a2a5e');
  circ(ctx, 478, 470, 11, 'none', '#3a2a5e');
  curve(ctx, 463, 468, 465, 462, 467, 468, '#3a2a5e', 3);

  // Stack of books on the floor.
  const stackCols = ['#7c5cbf', '#159a8c', '#e14b3f'];
  stackCols.forEach((c, i) => {
    rr(ctx, 452 - i * 4, 442 - i * 17, 74 - i * 8, 16, 4, c, INK);
    line(ctx, 458 - i * 4, 450 - i * 17, 512 - i * 10, 450 - i * 17, 'rgba(255,247,232,0.7)', 2.6);
  });

  // Lamplight warmth and dust motes drifting in it.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const warmGlow = ctx.createRadialGradient(448, 290, 24, 448, 290, 330);
  warmGlow.addColorStop(0, 'rgba(255,205,120,0.30)');
  warmGlow.addColorStop(1, 'rgba(255,205,120,0)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  sparkles(ctx, rng, 16, [30, 40, 610, 420], '#ffe9b8', t);
}

function fish(ctx, x, y, s, body, fin, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ell(ctx, 0, 0, 26, 14, body);
  poly(ctx, [[22, 0], [40, -15], [40, 15]], fin);
  poly(ctx, [[-4, -11], [8, -22], [14, -9]], fin);
  circ(ctx, -15, -3, 3.6, '#17304a');
  circ(ctx, -16.2, -4.2, 1.3, '#ffffff');
  curve(ctx, -6, -9, -1, 0, -6, 9, 'rgba(23,48,74,0.4)', 2.6);
  ell(ctx, 4, 3, 9, 6, 'rgba(255,255,255,0.35)');
  ctx.restore();
}

function coralBranch(ctx, x, y, s, color, rng) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, width, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    circ(ctx, ex, ey, width * 0.62, color);
    if (depth <= 0) return;
    branch(ex, ey, angle - range(rng, 0.3, 0.6), len * 0.72, width * 0.72, depth - 1);
    branch(ex, ey, angle + range(rng, 0.3, 0.6), len * 0.72, width * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 44 * s, 13 * s, 3);
}

function seaweed(ctx, x, y, h, color, sway) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + sway, y - h * 0.35, x - sway, y - h * 0.65, x + sway * 0.6, y - h);
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();
  for (let i = 1; i <= 3; i++) {
    leaf(ctx, x + Math.sin(i * 2.1) * 9, y - (h * i) / 3.4, 13, color, i % 2 ? 0.8 : -0.8);
  }
}

export function drawReef(ctx, alt, t) {
  const rng = makeRng(909090);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#7fd8e8'], [0.4, '#3aa8c9'], [0.78, '#1d6a9e'], [1, '#144a78']]);
  // Sun rays slanting through the water.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#fff3c4';
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[60 + i * 130, 0], [130 + i * 130, 0], [60 + i * 130, 500], [-30 + i * 130, 500]], '#fff3c4');
  }
  ctx.restore();
  sparkles(ctx, rng, 18, [16, 16, 624, 380], '#dff6ff', t);
  speckle(ctx, rng, 90, [0, 0, W, 440], ['#ffffff', '#bfeef8'], 2);

  // Distant rock silhouettes.
  poly(ctx, [[-10, 500], [-10, 330], [70, 280], [130, 360], [150, 500]], 'rgba(20,70,110,0.55)');
  poly(ctx, [[650, 500], [650, 300], [570, 262], [510, 350], [500, 500]], 'rgba(20,70,110,0.5)');
  poly(ctx, [[210, 500], [260, 400], [340, 420], [390, 500]], 'rgba(20,70,110,0.35)');

  // Sandy floor with ripples and shells.
  ctx.beginPath();
  ctx.moveTo(0, 446);
  ctx.bezierCurveTo(160, 424, 300, 452, 430, 440);
  ctx.bezierCurveTo(530, 432, 600, 444, 640, 438);
  ctx.lineTo(640, 500);
  ctx.lineTo(0, 500);
  ctx.closePath();
  ctx.fillStyle = '#f2d8a0';
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    curve(ctx, 30 + i * 92, 470 + (i % 2) * 12, 66 + i * 92, 460 + (i % 2) * 12,
      102 + i * 92, 470 + (i % 2) * 12, 'rgba(190,150,90,0.55)', 3.4);
  }
  const shell = (x, y, color) => {
    ctx.beginPath();
    ctx.arc(x, y, 13, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    for (const dx of [-8, -3, 3, 8]) line(ctx, x, y, x + dx, y - 11, 'rgba(150,90,90,0.5)', 2);
  };
  shell(252, 478, '#ffc9d6');
  shell(596, 486, '#ffe3c2');
  shell(64, 492, '#d8c9f0');

  // Seaweed beds swaying gently.
  const sway = Math.sin(t * 0.0016) * 7;
  seaweed(ctx, 42, 452, 128, '#2a9a6e', sway);
  seaweed(ctx, 74, 456, 96, '#3ab87e', -sway);
  seaweed(ctx, 606, 450, 140, '#2a9a6e', -sway);
  seaweed(ctx, 576, 454, 92, '#3ab87e', sway);
  seaweed(ctx, 300, 452, 66, '#2a9a6e', sway * 0.7);

  // Coral gardens.
  coralBranch(ctx, 108, 452, 1.05, '#ff7a8a', rng);
  coralBranch(ctx, 160, 458, 0.8, '#ffb43a', rng);
  coralBranch(ctx, 528, 456, 0.95, '#c98ae8', rng);
  coralBranch(ctx, 474, 460, 0.7, '#ff8a6e', rng);
  for (const [ax, ay, ac] of [[210, 452, '#ff8fab'], [398, 458, '#7fd8c9'], [338, 462, '#ffb43a']]) {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      line(ctx, ax, ay, ax + Math.cos(a) * 22, ay + Math.sin(a) * 20, ac, 5);
      circ(ctx, ax + Math.cos(a) * 22, ay + Math.sin(a) * 20, 4.6, ac);
    }
    ell(ctx, ax, ay + 3, 20, 8, ac);
  }

  // School of fish: one turns purple in the twin.
  const swim = Math.sin(t * 0.0018) * 6;
  fish(ctx, 118 + swim, 118, 0.92, '#ffb43a', '#f2792f');
  fish(ctx, 182 + swim, 92, 0.78, on('fish-color') ? '#9a6ce8' : '#ffb43a', on('fish-color') ? '#7c5cbf' : '#f2792f');
  fish(ctx, 196 + swim, 146, 0.84, '#ff8a6e', '#e14b3f');
  fish(ctx, 96 + swim, 172, 0.66, '#ffd23e', '#f2a81c');
  fish(ctx, 256 + swim, 118, 0.6, '#ffab7a', '#f2792f');
  fish(ctx, 540 - swim, 268, 0.8, '#4ac9d8', '#2a9ab8', -1);
  fish(ctx, 470 - swim, 306, 0.62, '#7fd8c9', '#3ab8a0', -1);
  fish(ctx, 420 + swim, 96, 0.58, '#ff8fab', '#e86a92');

  // Turtle paddling across the middle; a shell spot vanishes in the twin.
  const tx = 330 + Math.sin(t * 0.0009) * 8;
  const ty = 196 + Math.sin(t * 0.0018) * 5;
  const paddle = Math.sin(t * 0.004) * 0.35;
  ell(ctx, tx - 52, ty + 30, 26, 12, '#3a9a7e', 0.7 + paddle);
  ell(ctx, tx + 46, ty + 34, 24, 11, '#3a9a7e', -0.6 - paddle);
  ell(ctx, tx - 58, ty - 22, 24, 11, '#45b08e', -0.7 - paddle);
  ell(ctx, tx + 62, ty - 16, 27, 12, '#45b08e', 0.55 + paddle);
  ell(ctx, tx, ty, 66, 46, '#2a7a5e');
  ell(ctx, tx, ty - 4, 56, 38, '#3a9a72');
  ell(ctx, tx, ty - 6, 38, 26, '#5cb88a');
  for (const [sx, sy, sr] of [[-30, -20, 10], [26, -24, 9], [-38, 8, 8], [38, 6, 10], [0, 16, 9]]) {
    circ(ctx, tx + sx, ty + sy, sr, 'rgba(20,90,64,0.55)');
  }
  if (!on('turtle-spots')) circ(ctx, tx + 2, ty - 14, 13, '#ffd23e');
  circ(ctx, tx + 84, ty - 8, 19, '#45b08e');
  circ(ctx, tx + 90, ty - 13, 3.6, '#14402e');
  curve(ctx, tx + 88, ty + 1, tx + 96, ty + 5, tx + 101, ty, '#14402e', 2.6);
  ell(ctx, tx + 96, ty + 3, 5, 3.4, 'rgba(255,150,140,0.8)');
  star(ctx, tx - 8, ty - 6, 10, 'rgba(255,240,190,0.85)');

  // Jellyfish drifting at top right; it turns blue in the twin.
  const jx = 524 + Math.sin(t * 0.0013) * 6;
  const jy = 128 + Math.sin(t * 0.0021) * 7;
  const jelly = on('jelly') ? '#5ab8e8' : '#ff9ec4';
  const jellyDark = on('jelly') ? '#3a8ac9' : '#e86a9e';
  for (let i = 0; i < 5; i++) {
    const ox = -26 + i * 13;
    curve(ctx, jx + ox, jy + 18, jx + ox + Math.sin(t * 0.003 + i) * 9, jy + 52,
      jx + ox, jy + 84, jellyDark, 5);
  }
  ctx.beginPath();
  ctx.arc(jx, jy + 16, 38, Math.PI, 0);
  ctx.bezierCurveTo(jx + 30, jy + 30, jx - 30, jy + 30, jx - 38, jy + 16);
  ctx.closePath();
  ctx.fillStyle = jelly;
  ctx.globalAlpha = 0.92;
  ctx.fill();
  ctx.globalAlpha = 1;
  ell(ctx, jx - 14, jy - 6, 12, 8, 'rgba(255,255,255,0.6)', -0.4);
  circ(ctx, jx - 11, jy + 8, 3.4, '#5c2a4a');
  circ(ctx, jx + 11, jy + 8, 3.4, '#5c2a4a');
  curve(ctx, jx - 7, jy + 15, jx, jy + 20, jx + 7, jy + 15, '#5c2a4a', 2.8);
  ell(ctx, jx - 21, jy + 14, 6, 4, 'rgba(255,120,150,0.7)');
  ell(ctx, jx + 21, jy + 14, 6, 4, 'rgba(255,120,150,0.7)');

  // Octopus on a rock wearing a sailor hat, bare in the twin.
  ell(ctx, 150, 404, 64, 30, '#5a7a9e');
  ell(ctx, 150, 392, 52, 24, '#6e90b4');
  for (let i = 0; i < 5; i++) {
    const ox = 116 + i * 17;
    curve(ctx, ox, 386, ox - 8, 404, ox + (i % 2 ? 12 : -12), 410, '#e86a92', 11);
  }
  ell(ctx, 150, 356, 40, 38, '#ff8fab');
  ell(ctx, 150, 348, 32, 28, '#ffa8c0');
  circ(ctx, 136, 356, 4.6, '#4a1f38');
  circ(ctx, 164, 356, 4.6, '#4a1f38');
  circ(ctx, 137.5, 354.5, 1.6, '#ffffff');
  circ(ctx, 165.5, 354.5, 1.6, '#ffffff');
  curve(ctx, 141, 368, 150, 374, 159, 368, '#4a1f38', 3);
  ell(ctx, 124, 366, 7, 4.6, 'rgba(255,110,140,0.8)');
  ell(ctx, 176, 366, 7, 4.6, 'rgba(255,110,140,0.8)');
  circ(ctx, 128, 332, 5, 'rgba(232,106,146,0.7)');
  circ(ctx, 170, 330, 4, 'rgba(232,106,146,0.7)');
  if (!on('octopus-hat')) {
    ell(ctx, 150, 322, 30, 10, '#fff7e8');
    rr(ctx, 130, 300, 40, 24, 9, '#fff7e8', 'rgba(43,33,64,0.3)');
    line(ctx, 130, 318, 170, 318, '#4a90d9', 5);
    star(ctx, 150, 310, 7, '#ffb43a');
  }

  // Seahorse by the coral; its belly stripes change in the twin.
  const hx = 238; const hy = 318 + Math.sin(t * 0.002) * 4;
  curve(ctx, hx, hy - 44, hx + 26, hy - 20, hx + 12, hy + 16, '#ffb43a', 17);
  curve(ctx, hx + 12, hy + 16, hx - 12, hy + 34, hx + 4, hy + 48, '#ffb43a', 13);
  circ(ctx, hx - 2, hy - 52, 15, '#ffb43a');
  poly(ctx, [[hx - 14, hy - 56], [hx - 34, hy - 50], [hx - 14, hy - 44]], '#f2792f');
  circ(ctx, hx - 6, hy - 56, 3.4, '#5c3603');
  poly(ctx, [[hx + 8, hy - 64], [hx + 16, hy - 80], [hx + 20, hy - 62]], '#f2792f');
  ell(ctx, hx + 24, hy - 16, 12, 7, 'rgba(255,200,110,0.9)', 0.6);
  for (let i = 0; i < 4; i++) {
    curve(ctx, hx + 2, hy - 30 + i * 16, hx + 16, hy - 24 + i * 16, hx + 4, hy - 16 + i * 16,
      on('seahorse') ? '#7c5cbf' : '#e87a2a', 4);
  }

  // Treasure chest: open and glittering, or shut in the twin.
  groundShadow(ctx, 462, 468, 62, 10);
  if (on('chest')) {
    rr(ctx, 408, 412, 108, 52, 10, '#8a5a30', INK);
    ctx.beginPath();
    ctx.arc(462, 414, 54, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#a9713f';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else {
    ell(ctx, 462, 416, 50, 17, '#ffd23e');
    for (let i = 0; i < 9; i++) circ(ctx, 424 + i * 10, 410 + (i % 3) * 5, 7, i % 2 ? '#ffb43a' : '#ffe98a', 'rgba(150,100,10,0.5)');
    star(ctx, 446, 402, 9, '#ff8fab');
    circ(ctx, 482, 400, 8, '#7fd8c9', INK);
    ctx.save();
    ctx.translate(408, 418);
    ctx.rotate(-0.62);
    ctx.beginPath();
    ctx.arc(54, 0, 54, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#a9713f';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();
    rr(ctx, 408, 418, 108, 48, 10, '#8a5a30', INK);
  }
  line(ctx, 408, 438, 516, 438, '#5c3f24', 5);
  rr(ctx, 450, 424, 24, 28, 6, '#ffd23e', INK);
  circ(ctx, 462, 436, 5, '#8a5a10');
  for (const bx of [424, 500]) line(ctx, bx, 414, bx, 464, 'rgba(60,38,18,0.6)', 6);

  // Starfish on the sand; it turns teal in the twin.
  star(ctx, 118, 466, 24, on('starfish') ? '#2ab8a0' : '#ff8a4a', -Math.PI / 2 + 0.3);
  circ(ctx, 118, 466, 5, 'rgba(255,255,255,0.7)');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + 0.3 + (i / 5) * Math.PI * 2;
    circ(ctx, 118 + Math.cos(a) * 14, 466 + Math.sin(a) * 14, 2.6, 'rgba(255,255,255,0.65)');
  }
  star(ctx, 338, 484, 15, '#c98ae8', 0.4);

  // A message in a bottle, waiting for the turtle postman.
  ctx.save();
  ctx.translate(300, 466);
  ctx.rotate(-0.28);
  rr(ctx, -30, -11, 52, 22, 10, 'rgba(160,230,210,0.75)', 'rgba(30,90,90,0.55)');
  rr(ctx, 20, -7, 16, 14, 5, 'rgba(160,230,210,0.75)', 'rgba(30,90,90,0.55)');
  rr(ctx, 34, -6, 9, 12, 3, '#c98a52');
  rr(ctx, -20, -6, 30, 12, 5, '#fff7e8');
  heart(ctx, -5, 0, 4.4, '#ff6b5e');
  ctx.restore();
  // A tiny crab sidling across the sand.
  ell(ctx, 566, 448, 15, 10, '#ff8a6e');
  circ(ctx, 549, 439, 7, '#ffab7a', INK);
  circ(ctx, 583, 439, 7, '#ffab7a', INK);
  circ(ctx, 561, 442, 2.8, '#4a1f38');
  circ(ctx, 571, 442, 2.8, '#4a1f38');
  for (const dx of [-12, -5, 5, 12]) {
    line(ctx, 566 + dx, 455, 566 + dx * 1.7, 463, '#e87a5e', 3.4);
  }

  // Caustic light rippling across the sand and plankton drifting by.
  for (let i = 0; i < 8; i++) {
    const cx = 52 + i * 78 + Math.sin(t * 0.0016 + i * 1.8) * 7;
    curve(ctx, cx - 30, 468 + (i % 3) * 9, cx, 458 + (i % 3) * 9, cx + 30, 468 + (i % 3) * 9,
      'rgba(255,248,210,0.5)', 4);
  }
  speckle(ctx, rng, 70, [8, 30, 632, 430], ['#dff6ff', '#ffe9b8'], 1.7);
  // One tiny pink fish that only swims in the original (level 4's
  // subtlest difference, now that the counts climb 5-6-7-8-9-10).
  if (!on('small-fish')) fish(ctx, 432, 202, 0.62, '#ff8fab', '#e86a9a', -1);
  // A far-off school, silhouetted against the blue.
  for (let i = 0; i < 7; i++) {
    const fx = 356 + i * 34 + Math.sin(t * 0.0012) * 5;
    const fy = 62 + (i % 3) * 17;
    ell(ctx, fx, fy, 13, 6, 'rgba(20,70,110,0.5)');
    poly(ctx, [[fx + 11, fy], [fx + 20, fy - 7], [fx + 20, fy + 7]], 'rgba(20,70,110,0.5)');
  }
  // Coral polyps: tiny bright mouths all over the garden.
  for (let i = 0; i < 34; i++) {
    const px = pick(rng, [range(rng, 66, 196), range(rng, 438, 566)]);
    const py = range(rng, 386, 456);
    circ(ctx, px, py, range(rng, 2.2, 4.2),
      pick(rng, ['rgba(255,205,220,0.9)', 'rgba(255,233,168,0.9)', 'rgba(185,236,217,0.9)']));
  }
  // Foreground kelp framing the corners.
  seaweed(ctx, 14, 500, 168, 'rgba(24,110,84,0.85)', sway * 1.2);
  seaweed(ctx, 628, 500, 150, 'rgba(24,110,84,0.8)', -sway * 1.2);

  // God rays slanting down through the water, breathing slowly.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) {
    const rx = 70 + i * 128 + Math.sin(t * 0.0007 + i * 1.6) * 14;
    const ray = ctx.createLinearGradient(rx, 0, rx + 90, 500);
    ray.addColorStop(0, 'rgba(190,240,255,0.20)');
    ray.addColorStop(1, 'rgba(190,240,255,0)');
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(rx, -10);
    ctx.lineTo(rx + 44, -10);
    ctx.lineTo(rx + 150, 500);
    ctx.lineTo(rx + 62, 500);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Big soft foreground corals in the bottom corners for depth.
  coralBranch(ctx, 30, 512, 1.5, 'rgba(214,84,120,0.9)', rng);
  coralBranch(ctx, 618, 514, 1.4, 'rgba(150,96,220,0.9)', rng);
  for (let i = 0; i < 8; i++) {
    flower(ctx, 16 + (i % 4) * 20, 488 - Math.floor(i / 4) * 20, 9,
      i % 2 ? '#ff8fab' : '#ffb43a', '#fff3c4');
    flower(ctx, 624 - (i % 4) * 20, 490 - Math.floor(i / 4) * 20, 9,
      i % 2 ? '#c9a8f0' : '#ff8fab', '#fff3c4');
  }

  // Rising bubbles, same stream on both panels.
  for (let i = 0; i < 22; i++) {
    const bx = range(rng, 24, 616);
    const speed = range(rng, 0.012, 0.03);
    const by = 500 - ((range(rng, 0, 500) + t * speed) % 520);
    const br = range(rng, 3, 9);
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(230,248,255,0.75)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    circ(ctx, bx - br * 0.34, by - br * 0.34, br * 0.26, 'rgba(255,255,255,0.85)');
  }
}
