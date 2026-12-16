// Levels 5-6: Observatory Hill and the Mushroom Forest Tea Party.
// `alt` holds the difference ids switched on for the twin panel.

import {
  W, H, INK, makeRng, range, pick, skyGradient, rr, circ, ell, poly, line,
  curve, star, heart, flower, leaf, cloud, text, groundShadow, sparkles,
  speckle, lantern,
} from './draw-helpers.js';

function pine(ctx, x, y, s, dark = '#173a34', light = '#1f5246') {
  line(ctx, x, y, x, y - 26 * s, '#4a3220', 7 * s);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s;
    const top = y - (96 - i * 26) * s;
    poly(ctx, [[x - w, y - (18 + i * 24) * s], [x, top], [x + w, y - (18 + i * 24) * s]],
      i % 2 ? light : dark);
  }
  circ(ctx, x, y - 98 * s, 3.4 * s, '#ffd98a');
}

export function drawObservatory(ctx, alt, t) {
  const rng = makeRng(1357911);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#131038'], [0.45, '#2a2560'], [0.78, '#4a3a7e'], [1, '#6e4a7e']]);
  speckle(ctx, rng, 190, [0, 0, W, 360], ['#ffffff', '#ffe9b8', '#bfe3ff'], 2);
  // The Milky Way: a soft diagonal river of starlight.
  ctx.save();
  ctx.translate(320, 150);
  ctx.rotate(0.52);
  const milky = ctx.createLinearGradient(0, -64, 0, 64);
  milky.addColorStop(0, 'rgba(200,215,255,0)');
  milky.addColorStop(0.5, 'rgba(200,215,255,0.20)');
  milky.addColorStop(1, 'rgba(200,215,255,0)');
  ctx.fillStyle = milky;
  ctx.fillRect(-430, -64, 860, 128);
  ctx.restore();
  speckle(ctx, rng, 130, [40, 6, 600, 300], ['#ffffff', '#d8e6ff'], 1.5);
  sparkles(ctx, rng, 30, [12, 10, 628, 330], '#fff3c4', t);
  cloud(ctx, 96, 268, 0.8, 'rgba(90,74,140,0.75)');
  cloud(ctx, 560, 240, 0.66, 'rgba(90,74,140,0.7)');
  cloud(ctx, 330, 300, 0.55, 'rgba(110,90,160,0.6)');

  // Shooting star: present in the original, gone in the twin.
  if (!on('shooting-star')) {
    const sx = 132 + Math.sin(t * 0.0007) * 4;
    const grad = ctx.createLinearGradient(sx - 78, 46, sx + 16, 96);
    grad.addColorStop(0, 'rgba(255,243,196,0)');
    grad.addColorStop(1, 'rgba(255,243,196,0.95)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - 78, 46);
    ctx.lineTo(sx + 12, 92);
    ctx.stroke();
    star(ctx, sx + 18, 96, 13, '#fff3c4');
  }

  // Constellation: one star of the little ladle is missing in the twin.
  const ladle = [[262, 128], [292, 108], [322, 116], [344, 92], [344, 60], [376, 48], [404, 66]];
  ctx.strokeStyle = 'rgba(185,210,255,0.55)';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ladle.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  ctx.setLineDash([]);
  ladle.forEach(([x, y], i) => {
    if (on('constellation') && i === 3) return;
    star(ctx, x, y, i === 5 ? 11 : 8.5, '#ffe9b8');
  });
  text(ctx, 'the little ladle', 330, 152, 13, 'rgba(220,230,255,0.8)', 'center', 700);

  // Ringed planet: its ring turns teal in the twin.
  const px = 512; const py = 112;
  const pGlow = ctx.createRadialGradient(px, py, 20, px, py, 120);
  pGlow.addColorStop(0, 'rgba(255,180,200,0.4)');
  pGlow.addColorStop(1, 'rgba(255,180,200,0)');
  ctx.fillStyle = pGlow;
  ctx.fillRect(px - 125, py - 125, 250, 250);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(-0.32);
  ctx.beginPath();
  ctx.ellipse(0, 0, 92, 26, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = on('planet-ring') ? '#2ab8a0' : '#ffb43a';
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.restore();
  circ(ctx, px, py, 52, '#e88ab0');
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, 52, 0, Math.PI * 2);
  ctx.clip();
  ell(ctx, px - 8, py - 26, 58, 13, '#f2a8c4');
  ell(ctx, px + 4, py + 2, 60, 14, '#d86a98');
  ell(ctx, px - 6, py + 30, 54, 12, '#f2a8c4');
  ell(ctx, px + 22, py - 12, 17, 10, '#ffb8d0');
  ctx.restore();
  circ(ctx, px, py, 52, 'none', 'rgba(90,30,70,0.45)');
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(-0.32);
  ctx.beginPath();
  ctx.ellipse(0, 0, 92, 26, 0, 0, Math.PI);
  ctx.strokeStyle = on('planet-ring') ? '#2ab8a0' : '#ffb43a';
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 92, 26, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
  circ(ctx, 428, 62, 13, '#c9d8f0');
  circ(ctx, 424, 58, 3.4, '#9ab0d0');
  circ(ctx, 606, 176, 9, '#ffe3c2');

  // Crescent moon top left; the twin gains one small crater.
  circ(ctx, 66, 66, 30, '#fff3c4');
  circ(ctx, 82, 56, 26, '#1c1850');
  circ(ctx, 50, 82, 4.6, '#e8d8a8');
  if (on('moon-crater')) circ(ctx, 56, 56, 5.4, '#d8c48e');
  star(ctx, 112, 92, 8, '#ffe9b8');

  // Rocket on its launch hillock: fins change colour in the twin.
  const flame = 16 + Math.sin(t * 0.012) * 5;
  poly(ctx, [[128, 300], [150, 300 + flame + 22], [172, 300]], '#ff8a3d');
  poly(ctx, [[138, 300], [150, 300 + flame + 8], [162, 300]], '#ffd23e');
  const fin = on('rocket-fin') ? '#159a8c' : '#e14b3f';
  poly(ctx, [[126, 238], [98, 302], [128, 302]], fin, INK);
  poly(ctx, [[174, 238], [202, 302], [172, 302]], fin, INK);
  ctx.beginPath();
  ctx.moveTo(124, 302);
  ctx.lineTo(124, 214);
  ctx.quadraticCurveTo(124, 158, 150, 132);
  ctx.quadraticCurveTo(176, 158, 176, 214);
  ctx.lineTo(176, 302);
  ctx.closePath();
  ctx.fillStyle = '#f4f0fa';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  poly(ctx, [[124, 196], [150, 132], [176, 196]], '#e14b3f');
  circ(ctx, 150, 228, 17, '#8fd8ef', '#5b4a7a');
  circ(ctx, 144, 222, 5.5, 'rgba(255,255,255,0.85)');
  rr(ctx, 124, 262, 52, 13, 5, '#ffb43a');
  star(ctx, 150, 288, 9, '#e14b3f');
  for (let i = 0; i < 7; i++) {
    ell(ctx, 112 + i * 13 + range(rng, -4, 4), 330 + range(rng, -3, 6),
      range(rng, 13, 22), range(rng, 7, 11), 'rgba(220,215,240,0.75)');
  }

  // Hills.
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.lineTo(0, 386);
  ctx.bezierCurveTo(140, 330, 240, 392, 360, 372);
  ctx.bezierCurveTo(480, 352, 560, 396, 640, 378);
  ctx.lineTo(640, 500);
  ctx.closePath();
  ctx.fillStyle = '#22483e';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.lineTo(0, 438);
  ctx.bezierCurveTo(180, 402, 380, 448, 640, 428);
  ctx.lineTo(640, 500);
  ctx.closePath();
  ctx.fillStyle = '#18362e';
  ctx.fill();
  speckle(ctx, rng, 70, [0, 380, W, 498], ['#ffd98a', '#7fd8c9', '#ffffff'], 1.8);
  pine(ctx, 44, 452, 1.05);
  pine(ctx, 92, 466, 0.8);
  pine(ctx, 238, 448, 0.9);
  pine(ctx, 606, 458, 1.0);
  pine(ctx, 560, 470, 0.72);
  pine(ctx, 292, 472, 0.66);

  // Observatory dome with its telescope; the tube changes colour.
  groundShadow(ctx, 408, 446, 96, 12);
  rr(ctx, 336, 372, 144, 72, 10, '#e8e0f2', INK);
  for (const wx of [356, 392, 428]) rr(ctx, wx, 398, 22, 28, 9, '#ffe9a8', INK);
  rr(ctx, 396, 414, 26, 30, 10, '#5b4a7a');
  ctx.beginPath();
  ctx.arc(408, 376, 76, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#8e7cc0';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(408, 376, 58, Math.PI, 0);
  ctx.strokeStyle = 'rgba(60,45,100,0.5)';
  ctx.lineWidth = 3;
  ctx.stroke();
  poly(ctx, [[408, 300], [448, 318], [438, 376], [408, 376]], '#241839');
  ctx.save();
  ctx.translate(424, 344);
  ctx.rotate(-0.72);
  rr(ctx, -13, -104, 26, 112, 11, on('telescope') ? '#159a8c' : '#ff7a5e', INK);
  rr(ctx, -16, -118, 32, 22, 8, '#ffd23e', INK);
  rr(ctx, -9, 2, 18, 20, 6, '#5b4a7a');
  ctx.restore();
  circ(ctx, 408, 298, 6, '#ffd23e');
  line(ctx, 408, 298, 408, 282, '#ffd23e', 3.4);
  poly(ctx, [[408, 282], [428, 288], [408, 294]], '#ff6b5e');

  // Owl on a fence post, wearing a scarf in the original only.
  line(ctx, 196, 470, 196, 420, '#5c4630', 9);
  line(ctx, 158, 434, 236, 434, '#6e5638', 7);
  line(ctx, 158, 456, 236, 456, '#6e5638', 7);
  line(ctx, 164, 470, 164, 426, '#5c4630', 8);
  line(ctx, 228, 470, 228, 426, '#5c4630', 8);
  ell(ctx, 196, 396, 27, 31, '#a9713f');
  ell(ctx, 196, 404, 17, 21, '#e8c898');
  poly(ctx, [[176, 374], [182, 356], [192, 370]], '#8a5a30');
  poly(ctx, [[216, 374], [210, 356], [200, 370]], '#8a5a30');
  circ(ctx, 185, 384, 10, '#fff7e8');
  circ(ctx, 207, 384, 10, '#fff7e8');
  circ(ctx, 185, 385, 4.6, '#241839');
  circ(ctx, 207, 385, 4.6, '#241839');
  circ(ctx, 186.6, 383.4, 1.6, '#ffffff');
  circ(ctx, 208.6, 383.4, 1.6, '#ffffff');
  poly(ctx, [[191, 394], [201, 394], [196, 401]], '#ffb43a');
  ell(ctx, 170, 400, 10, 20, '#8a5a30', 0.35);
  ell(ctx, 222, 400, 10, 20, '#8a5a30', -0.35);
  for (const fy of [398, 410, 422]) {
    curve(ctx, 186, fy, 196, fy + 6, 206, fy, 'rgba(120,80,40,0.65)', 2.6);
  }
  if (!on('owl-scarf')) {
    rr(ctx, 172, 410, 48, 13, 6, '#e14b3f');
    rr(ctx, 206, 418, 13, 30, 6, '#e14b3f');
    line(ctx, 206, 430, 219, 430, '#ffd23e', 3.4);
    line(ctx, 208, 448, 208, 456, '#ffd23e', 3);
    line(ctx, 214, 448, 214, 456, '#ffd23e', 3);
  }
  line(ctx, 186, 428, 186, 436, '#ffb43a', 3.4);
  line(ctx, 206, 428, 206, 436, '#ffb43a', 3.4);

  // Camp tent with a flag that changes in the twin.
  groundShadow(ctx, 536, 478, 72, 10);
  poly(ctx, [[472, 478], [536, 402], [600, 478]], '#f2792f', INK);
  poly(ctx, [[536, 402], [600, 478], [562, 478]], '#e86a2a');
  poly(ctx, [[514, 478], [536, 434], [558, 478]], '#5c2a1a');
  poly(ctx, [[536, 434], [558, 478], [544, 478]], '#7a3a24');
  line(ctx, 536, 402, 536, 378, '#5c4630', 4);
  poly(ctx, [[536, 378], [562, 386], [536, 394]], on('tent-flag') ? '#159a8c' : '#ffd23e', INK);
  // Round tent window, lit in the original, dark in the twin.
  circ(ctx, 570, 452, 10.5, on('tent-window') ? '#7a4a3a' : '#ffe9a8', INK);
  line(ctx, 570, 442, 570, 462, '#5c3a24', 2.6);
  line(ctx, 560, 452, 580, 452, '#5c3a24', 2.6);
  lantern(ctx, 492, 462, 14, '#ffb43a');
  for (let i = 0; i < 6; i++) {
    circ(ctx, 330 + i * 22 + range(rng, -4, 4), 484 + range(rng, -3, 5), 4.5, '#9ab8a8');
  }
  // Campfire beside the tent, sparks drifting up.
  const flicker = Math.sin(t * 0.014) * 3;
  ell(ctx, 452, 482, 34, 9, 'rgba(255,160,80,0.35)');
  for (const dx of [-16, 0, 16]) circ(ctx, 452 + dx, 484, 7, '#6e7a8e');
  line(ctx, 436, 482, 468, 476, '#5c3a24', 6);
  line(ctx, 468, 482, 436, 476, '#6e4630', 6);
  poly(ctx, [[440, 478], [452, 448 + flicker], [464, 478]], '#ff8a3d');
  poly(ctx, [[445, 478], [452, 458 - flicker], [459, 478]], '#ffd23e');
  for (let i = 0; i < 6; i++) {
    const sy = 446 - ((t * 0.02 + i * 17) % 44);
    circ(ctx, 452 + Math.sin(t * 0.004 + i * 2.4) * 9, sy, 2.2, 'rgba(255,205,110,0.9)');
  }

  // Path of stepping stones to the observatory.
  for (let i = 0; i < 5; i++) {
    ell(ctx, 392 - i * 26, 478 - i * 7, 17 - i, 6.5, 'rgba(200,190,220,0.75)');
  }

  // Aurora ribbons drifting over the hill, and pine silhouettes
  // framing the foreground corners.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let band = 0; band < 3; band++) {
    ctx.beginPath();
    for (let x = -20; x <= 660; x += 20) {
      const y = 44 + band * 30 + Math.sin(x * 0.011 + t * 0.0008 + band * 1.7) * 17;
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ['rgba(90,255,190,0.20)', 'rgba(120,200,255,0.16)', 'rgba(200,140,255,0.14)'][band];
    ctx.lineWidth = 26 - band * 5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.restore();
  const foregroundPine = (x, base, s) => {
    rr(ctx, x - 4 * s, base - 26 * s, 8 * s, 26 * s, 3, '#2a1e3e');
    for (let i = 0; i < 3; i++) {
      const w = (44 - i * 11) * s;
      const y = base - (24 + i * 30) * s;
      poly(ctx, [[x - w, y], [x + w, y], [x, y - 42 * s]], '#1e3a4a');
    }
  };
  foregroundPine(24, 506, 1.1);
  foregroundPine(634, 508, 1.05);
}

function mushroom(ctx, x, y, s, cap, spots) {
  poly(ctx, [[x - 17 * s, y], [x - 12 * s, y - 52 * s], [x + 12 * s, y - 52 * s], [x + 17 * s, y]],
    '#f6e8d2', 'rgba(90,60,40,0.4)');
  ctx.beginPath();
  ctx.arc(x, y - 50 * s, 52 * s, Math.PI, 0);
  ctx.bezierCurveTo(x + 40 * s, y - 34 * s, x - 40 * s, y - 34 * s, x - 52 * s, y - 50 * s);
  ctx.closePath();
  ctx.fillStyle = cap;
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,40,0.45)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  for (const [sx, sy, sr] of spots) {
    ell(ctx, x + sx * s, y + sy * s, sr * s, sr * 0.72 * s, 'rgba(255,247,232,0.92)');
  }
  ell(ctx, x - 20 * s, y - 82 * s, 17 * s, 8 * s, 'rgba(255,255,255,0.4)', -0.4);
}

export function drawForest(ctx, alt, t) {
  const rng = makeRng(606060);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#cdeec9'], [0.42, '#9ed8a8'], [0.78, '#5ca87e'], [1, '#3a7a5c']]);
  sparkles(ctx, rng, 22, [14, 14, 626, 380], '#fff8d8', t);
  ctx.save();
  ctx.globalAlpha = 0.14;
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[90 + i * 150, 0], [170 + i * 150, 0], [90 + i * 150, 500], [0 + i * 150, 500]], '#fff8d8');
  }
  ctx.restore();

  // Layered tree line.
  for (let i = 0; i < 8; i++) {
    const tx = 26 + i * 86;
    const th = 150 + ((i * 53) % 70);
    line(ctx, tx, 330, tx, 330 - th * 0.42, '#5c4630', 13);
    circ(ctx, tx, 330 - th * 0.72, 52, i % 2 ? '#2f7a52' : '#3a8a5e');
    circ(ctx, tx - 36, 330 - th * 0.58, 36, '#45a06a');
    circ(ctx, tx + 36, 330 - th * 0.6, 38, i % 2 ? '#3a8a5e' : '#2f7a52');
  }
  speckle(ctx, rng, 90, [0, 40, W, 300], ['#b9ecd9', '#ffd98a', '#ffffff'], 2.2);

  // Ground, path and grass tufts.
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.lineTo(0, 398);
  ctx.bezierCurveTo(170, 368, 420, 404, 640, 382);
  ctx.lineTo(640, 500);
  ctx.closePath();
  ctx.fillStyle = '#4a9a62';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(268, 500);
  ctx.bezierCurveTo(320, 452, 380, 446, 452, 500);
  ctx.closePath();
  ctx.fillStyle = '#e8d8ae';
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    ell(ctx, 330 + (i % 2) * 44, 488 - i * 8, 20 - i * 1.4, 7, '#cbb98e');
  }
  for (let i = 0; i < 46; i++) {
    const gx = range(rng, 8, 632);
    const gy = range(rng, 404, 494);
    curve(ctx, gx, gy, gx - 3, gy - 11, gx - 7, gy - 15, '#2f7a4a', 2.6);
    curve(ctx, gx + 5, gy, gx + 7, gy - 12, gx + 11, gy - 15, '#5cb87e', 2.6);
  }
  for (let i = 0; i < 20; i++) {
    flower(ctx, range(rng, 14, 626), range(rng, 414, 490), range(rng, 4.5, 7.5),
      pick(rng, ['#ff8fab', '#ffd23e', '#ffffff', '#c9a8f0']), '#ffb43a');
  }

  // Treehouse in the big tree at the back.
  line(ctx, 322, 404, 322, 238, '#6e4a2a', 30);
  curve(ctx, 322, 290, 272, 250, 238, 214, '#6e4a2a', 15);
  curve(ctx, 322, 272, 376, 238, 414, 208, '#6e4a2a', 14);
  circ(ctx, 322, 168, 88, '#2f7a52');
  circ(ctx, 248, 196, 56, '#3a8a5e');
  circ(ctx, 398, 192, 58, '#45a06a');
  circ(ctx, 322, 120, 56, '#3a8a5e');
  speckle(ctx, rng, 60, [232, 62, 414, 240], ['#7ed8a0', '#ffd98a'], 2.6);
  for (let i = 0; i < 9; i++) circ(ctx, range(rng, 252, 396), range(rng, 96, 216), 5, '#e14b3f');
  rr(ctx, 282, 238, 84, 66, 9, '#b07a45', INK);
  poly(ctx, [[272, 242], [324, 204], [376, 242]], '#c94a3a', INK);
  rr(ctx, 306, 262, 34, 42, 14, '#6e4a2a', INK);
  circ(ctx, 332, 284, 3.6, '#ffd23e');
  circ(ctx, 294, 260, 11, '#ffe9a8', INK);
  line(ctx, 294, 249, 294, 271, '#6e4a2a', 3);
  line(ctx, 283, 260, 305, 260, '#6e4a2a', 3);
  circ(ctx, 356, 260, 11, '#ffe9a8', INK);
  line(ctx, 356, 249, 356, 271, '#6e4a2a', 3);
  // Rope ladder.
  line(ctx, 312, 304, 312, 392, '#a98a5e', 3.4);
  line(ctx, 336, 304, 336, 392, '#a98a5e', 3.4);
  for (let i = 0; i < 5; i++) line(ctx, 312, 320 + i * 17, 336, 320 + i * 17, '#c9a86e', 5);

  // Giant mushroom house at left; its cap spots thin out in the twin.
  groundShadow(ctx, 112, 428, 84, 12);
  const spots = on('mushroom-spots')
    ? [[-26, -78, 10], [24, -66, 8]]
    : [[-26, -78, 10], [4, -92, 12], [30, -70, 9], [-38, -58, 7], [16, -52, 6]];
  mushroom(ctx, 112, 424, 1.55, '#e14b3f', spots);
  rr(ctx, 92, 372, 40, 52, 18, '#6e4a2a', INK);
  circ(ctx, 122, 400, 4, '#ffd23e');
  circ(ctx, 78, 356, 12, '#ffe9a8', INK);
  line(ctx, 78, 344, 78, 368, '#6e4a2a', 3);
  line(ctx, 66, 356, 90, 356, '#6e4a2a', 3);
  circ(ctx, 146, 356, 12, on('mushroom-window') ? '#8a7a6e' : '#ffe9a8', INK);
  line(ctx, 146, 344, 146, 368, '#6e4a2a', 3);
  line(ctx, 134, 356, 158, 356, '#6e4a2a', 3);
  mushroom(ctx, 196, 446, 0.62, '#7c5cbf', [[-18, -76, 9], [16, -64, 8], [0, -90, 7]]);
  mushroom(ctx, 36, 462, 0.5, '#ffb43a', [[-14, -72, 9], [18, -80, 8]]);

  // Butterfly: purple wings in the original, orange in the twin.
  const bx = 500 + Math.sin(t * 0.0016) * 10;
  const by = 168 + Math.cos(t * 0.0023) * 8;
  const flapW = 0.72 + Math.abs(Math.sin(t * 0.008)) * 0.4;
  const wing = on('butterfly') ? '#ff9a3d' : '#9a6ce8';
  const wingDark = on('butterfly') ? '#e87a2a' : '#7c5cbf';
  ell(ctx, bx - 24 * flapW, by - 13, 25 * flapW, 16, wing, -0.55);
  ell(ctx, bx + 24 * flapW, by - 13, 25 * flapW, 16, wing, 0.55);
  ell(ctx, bx - 19 * flapW, by + 13, 19 * flapW, 13, wingDark, 0.5);
  ell(ctx, bx + 19 * flapW, by + 13, 19 * flapW, 13, wingDark, -0.5);
  circ(ctx, bx - 26 * flapW, by - 16, 5.5, '#fff7e8');
  circ(ctx, bx + 26 * flapW, by - 16, 5.5, '#fff7e8');
  ell(ctx, bx, by, 6.5, 21, '#3a2a4e');
  circ(ctx, bx, by - 23, 7.5, '#3a2a4e');
  curve(ctx, bx - 3, by - 29, bx - 14, by - 42, bx - 20, by - 40, '#3a2a4e', 2.6);
  curve(ctx, bx + 3, by - 29, bx + 14, by - 42, bx + 20, by - 40, '#3a2a4e', 2.6);
  circ(ctx, bx - 20, by - 40, 3.4, wing);
  circ(ctx, bx + 20, by - 40, 3.4, wing);
  // A second, smaller butterfly for company.
  ell(ctx, 452, 238, 14, 9, '#ff8fab', -0.5);
  ell(ctx, 478, 238, 14, 9, '#ff8fab', 0.5);
  ell(ctx, 465, 242, 4, 13, '#3a2a4e');

  // Tea-party table in the clearing.
  groundShadow(ctx, 382, 452, 128, 13);
  line(ctx, 318, 448, 330, 396, '#6e4a2a', 8);
  line(ctx, 446, 448, 434, 396, '#6e4a2a', 8);
  ell(ctx, 382, 398, 104, 19, '#fff7e8');
  ell(ctx, 382, 394, 104, 19, '#ffe3ec');
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    circ(ctx, 382 + Math.cos(a) * 96, 398 + Math.sin(a) * 15, 7, '#ffd3e2');
  }
  // Teapot: coral in the original, teal in the twin.
  const pot = on('teapot') ? '#159a8c' : '#ff7a5e';
  const potDark = on('teapot') ? '#0d7568' : '#e14b3f';
  ell(ctx, 332, 368, 31, 24, pot);
  ell(ctx, 332, 376, 31, 15, potDark);
  circ(ctx, 332, 344, 8, potDark);
  curve(ctx, 304, 362, 282, 352, 286, 334, potDark, 9);
  curve(ctx, 360, 356, 382, 366, 362, 380, potDark, 7);
  heart(ctx, 332, 368, 8, '#fff7e8');
  curve(ctx, 330, 330, 322, 316, 332, 304, 'rgba(255,255,255,0.85)', 3.6);
  curve(ctx, 344, 330, 352, 316, 342, 304, 'rgba(255,255,255,0.65)', 3.6);
  // Cups and a plate of biscuits.
  for (const cx of [292, 382]) {
    rr(ctx, cx - 13, 378, 26, 17, 6, '#ffffff', INK);
    ell(ctx, cx, 379, 13, 4.5, '#c98a52');
    curve(ctx, cx + 13, 382, cx + 22, 386, cx + 13, 391, '#c9b8e8', 3.4);
  }
  ell(ctx, 424, 392, 24, 7, '#ffffff');
  circ(ctx, 416, 386, 9, '#e8b07e', 'rgba(120,80,40,0.5)');
  circ(ctx, 432, 385, 9, '#d99a68', 'rgba(120,80,40,0.5)');
  // Cake with cherries: three, or one in the twin.
  ell(ctx, 462, 396, 34, 8, '#ffffff');
  rr(ctx, 436, 362, 52, 30, 8, '#fff3e0', INK);
  rr(ctx, 436, 362, 52, 12, 6, '#ff8fab');
  for (let i = 0; i < 5; i++) ell(ctx, 442 + i * 10, 376, 5.5, 7, '#ff8fab');
  line(ctx, 436, 384, 488, 384, '#f2c49b', 4);
  circ(ctx, 462, 354, 8, '#e14b3f', INK);
  curve(ctx, 462, 347, 468, 338, 476, 338, '#4a7a3a', 2.8);
  if (!on('cake-cherries')) {
    circ(ctx, 444, 357, 7, '#e14b3f', INK);
    circ(ctx, 480, 357, 7, '#e14b3f', INK);
  }
  // A candle beside the cake, its flame out in the twin.
  ell(ctx, 502, 394, 13, 4.6, '#c9a86e');
  rr(ctx, 498, 360, 8, 32, 3, '#ffffff', INK);
  line(ctx, 498, 370, 506, 366, '#ff8fab', 3);
  line(ctx, 498, 382, 506, 378, '#ff8fab', 3);
  if (!on('cake-candle')) {
    ell(ctx, 502, 348, 6, 10.5, '#ffb43a');
    ell(ctx, 502, 351, 3, 6, '#fff3c4');
  }
  // Toadstool stools around the table.
  mushroom(ctx, 262, 452, 0.58, '#ff8a6e', [[-16, -74, 9], [18, -66, 8]]);
  mushroom(ctx, 506, 456, 0.58, '#4a90d9', [[-16, -74, 9], [18, -66, 8]]);

  // Fox guest wearing a scarf in the original only.
  groundShadow(ctx, 212, 472, 54, 9);
  curve(ctx, 238, 456, 282, 452, 286, 420, '#e87a2a', 21);
  curve(ctx, 272, 434, 286, 428, 286, 420,
    on('fox-tail') ? '#ffb43a' : '#fff3e0', 15);
  ell(ctx, 212, 438, 34, 30, '#f28a3a');
  ell(ctx, 212, 448, 19, 20, '#fff3e0');
  circ(ctx, 212, 398, 26, '#f28a3a');
  poly(ctx, [[192, 384], [188, 356], [206, 376]], '#e87a2a');
  poly(ctx, [[232, 384], [236, 356], [218, 376]], '#e87a2a');
  poly(ctx, [[195, 380], [193, 366], [202, 376]], '#5c3a2a');
  poly(ctx, [[229, 380], [231, 366], [222, 376]], '#5c3a2a');
  ell(ctx, 212, 410, 15, 11, '#fff3e0');
  circ(ctx, 212, 404, 4.6, '#3a2a2a');
  curve(ctx, 196, 394, 201, 398, 206, 394, '#3a2a2a', 3);
  curve(ctx, 218, 394, 223, 398, 228, 394, '#3a2a2a', 3);
  ell(ctx, 190, 406, 7, 4.6, 'rgba(255,140,120,0.8)');
  ell(ctx, 234, 406, 7, 4.6, 'rgba(255,140,120,0.8)');
  if (!on('fox-scarf')) {
    rr(ctx, 188, 420, 48, 13, 6, '#159a8c');
    rr(ctx, 222, 428, 13, 28, 6, '#159a8c');
    line(ctx, 222, 442, 235, 442, '#ffd23e', 3.4);
  }
  ell(ctx, 190, 468, 13, 7, '#5c3a2a');
  ell(ctx, 234, 468, 13, 7, '#5c3a2a');

  // Hedgehog with an apple, arriving late.
  ell(ctx, 96, 474, 30, 19, '#7a5a42');
  for (let i = 0; i < 11; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    line(ctx, 96 + Math.cos(a) * 24, 472 + Math.sin(a) * 15,
      96 + Math.cos(a) * 36, 472 + Math.sin(a) * 24, '#5c4630', 4);
  }
  ell(ctx, 122, 474, 14, 11, '#e8c898');
  circ(ctx, 126, 470, 3, '#3a2a2a');
  circ(ctx, 134, 476, 3.4, '#3a2a2a');
  circ(ctx, 92, 448, 11, '#e14b3f', INK);
  leaf(ctx, 100, 438, 8, '#5cb85c', 0.7);

  // Hanging lanterns from a branch; one goes dark in the twin.
  curve(ctx, 640, 196, 580, 224, 520, 216, '#5c4630', 11);
  line(ctx, 556, 222, 556, 252, '#5c4630', 3.4);
  lantern(ctx, 556, 278, 24, on('lantern-lit') ? '#9a8aae' : '#ffb43a', !on('lantern-lit'));
  line(ctx, 606, 210, 606, 238, '#5c4630', 3.4);
  lantern(ctx, 606, 262, 19, '#ff8fab');
  line(ctx, 512, 218, 512, 242, '#5c4630', 3.4);
  lantern(ctx, 512, 264, 17, '#7fd8c9');

  // Snail on the path; its shell changes colour in the twin.
  ell(ctx, 548, 470, 34, 12, '#c9e8a8');
  circ(ctx, 578, 458, 11, '#c9e8a8');
  line(ctx, 574, 450, 566, 434, '#a8c988', 3.6);
  line(ctx, 582, 450, 584, 433, '#a8c988', 3.6);
  circ(ctx, 566, 432, 4.6, '#3a5a2a');
  circ(ctx, 584, 431, 4.6, '#3a5a2a');
  circ(ctx, 580, 460, 2.8, '#3a5a2a');
  circ(ctx, 540, 452, 25, on('snail') ? '#4a90d9' : '#ff9a5e', INK);
  ctx.beginPath();
  ctx.arc(540, 452, 17, 0.4, Math.PI * 1.7);
  ctx.strokeStyle = 'rgba(90,50,30,0.6)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(540, 452, 9, 0.4, Math.PI * 1.8);
  ctx.stroke();
  circ(ctx, 540, 452, 3.6, 'rgba(90,50,30,0.7)');

  // Fireflies and two songbirds to finish the clearing.
  for (let i = 0; i < 14; i++) {
    const fx = range(rng, 30, 610);
    const fy = range(rng, 240, 440) + Math.sin(t * 0.002 + i * 1.9) * 6;
    const glow = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.0026 + i * 2.3));
    ctx.save();
    ctx.globalAlpha = glow;
    circ(ctx, fx, fy, 7.5, 'rgba(255,240,160,0.4)');
    circ(ctx, fx, fy, 2.8, '#fff3a8');
    ctx.restore();
  }
  const songbird = (x, y, body) => {
    ell(ctx, x, y, 15, 11, body);
    circ(ctx, x + 13, y - 8, 8, body);
    poly(ctx, [[x + 20, y - 8], [x + 29, y - 5], [x + 20, y - 3]], '#ffb43a');
    circ(ctx, x + 15, y - 10, 2, '#2b2140');
    ell(ctx, x - 2, y - 1, 10, 6, 'rgba(255,255,255,0.45)', -0.4);
    poly(ctx, [[x - 13, y], [x - 27, y - 8], [x - 25, y + 5]], body);
  };
  curve(ctx, 64, 196, 110, 182, 158, 192, '#5c4630', 7);
  songbird(102, 178, '#4a90d9');
  songbird(140, 184, '#ff8fab');

  // Bunting from the mushroom house to the treehouse, and vines overhead.
  curve(ctx, 168, 286, 224, 316, 282, 272, 'rgba(90,60,40,0.75)', 2.6);
  const flagCols = ['#ff6b5e', '#ffb43a', '#159a8c', '#ff8fab', '#7c5cbf'];
  for (let i = 0; i < 6; i++) {
    const tPos = (i + 0.5) / 6;
    const fx = 168 + (282 - 168) * tPos;
    const fy = 286 + (272 - 286) * tPos + Math.sin(tPos * Math.PI) * 17;
    poly(ctx, [[fx - 9, fy], [fx + 9, fy], [fx, fy + 19]], flagCols[i % flagCols.length], INK);
  }
  for (const vx of [206, 452, 626]) {
    curve(ctx, vx, 96, vx - 12, 150, vx + 4, 196, '#2f7a52', 4);
    for (let i = 0; i < 4; i++) {
      leaf(ctx, vx - 6 + (i % 2) * 13, 122 + i * 22, 11, i % 2 ? '#45a06a' : '#5cb87e',
        i % 2 ? 0.9 : -0.9);
    }
  }
  // Chimney smoke curling from the mushroom house.
  rr(ctx, 152, 262, 17, 30, 5, '#a85a4a', INK);
  for (let i = 0; i < 4; i++) {
    const sy = 252 - i * 17 - Math.sin(t * 0.002 + i) * 3;
    ctx.save();
    ctx.globalAlpha = 0.55 - i * 0.11;
    circ(ctx, 160 + i * 7 + Math.sin(t * 0.0016 + i * 1.8) * 4, sy, 8 + i * 3.4, '#ffffff');
    ctx.restore();
  }
  // Fallen acorns and a toadstool cluster in the foreground grass.
  for (const [ax, ay] of [[150, 486], [560, 488], [330, 492]]) {
    ell(ctx, ax, ay, 7, 9, '#c98a52');
    ell(ctx, ax, ay - 6, 8, 5, '#7a4b2a');
    line(ctx, ax, ay - 10, ax + 3, ay - 15, '#5c4630', 2.6);
  }
  mushroom(ctx, 606, 492, 0.42, '#ff8fab', [[-16, -74, 9], [18, -66, 8]]);

  // Sunbeams through the canopy and a string of paper lanterns.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const rx = 90 + i * 150 + Math.sin(t * 0.0006 + i * 2.1) * 10;
    const beam = ctx.createLinearGradient(rx, 0, rx + 70, 500);
    beam.addColorStop(0, 'rgba(255,240,180,0.22)');
    beam.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(rx, -10);
    ctx.lineTo(rx + 52, -10);
    ctx.lineTo(rx + 170, 500);
    ctx.lineTo(rx + 84, 500);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  curve(ctx, 286, 214, 420, 252, 560, 196, 'rgba(90,60,40,0.8)', 2.8);
  for (let i = 0; i < 7; i++) {
    const tPos = (i + 0.5) / 7;
    const lx = 286 + (560 - 286) * tPos;
    const ly = 214 + (196 - 214) * tPos + Math.sin(tPos * Math.PI) * 20 + 14;
    lantern(ctx, lx, ly, 13, ['#ff8fab', '#ffb43a', '#7fd8c9'][i % 3], true);
  }
  // Foreground leaves framing the top corners.
  for (let i = 0; i < 9; i++) {
    leaf(ctx, 16 + i * 26, 12 + (i % 3) * 13, 24, i % 2 ? '#2f7a52' : '#45a06a', 0.9 - i * 0.14);
    leaf(ctx, 624 - i * 26, 12 + ((i + 1) % 3) * 13, 24, i % 2 ? '#45a06a' : '#2f7a52', -0.9 + i * 0.14);
  }
}
