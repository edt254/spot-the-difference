// Levels 1-2: Sunrise Market and Harbor at Dusk.
// `alt` holds the difference ids that are switched on for the twin panel;
// the original panel is painted with an empty set.

import {
  W, H, INK, makeRng, range, pick, skyGradient, rr, circ, ell, poly, line,
  curve, star, cloud, flower, leaf, text, groundShadow, sparkles, speckle,
  stripes, bunting, lantern, cat,
} from './draw-helpers.js';

function awning(ctx, x, y, w, colorA, colorB) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 34);
  ctx.lineTo(x + 18, y - 22);
  ctx.lineTo(x + w - 18, y - 22);
  ctx.lineTo(x + w + 14, y + 34);
  ctx.closePath();
  ctx.clip();
  stripes(ctx, x - 16, y - 24, w + 32, 56, colorA, colorB, 8);
  ctx.restore();
  line(ctx, x - 14, y + 34, x + 18, y - 22, INK, 2.6);
  line(ctx, x + w + 14, y + 34, x + w - 18, y - 22, INK, 2.6);
}

function crate(ctx, x, y, w, h, wood = '#b07a45') {
  rr(ctx, x, y, w, h, 6, wood, INK);
  line(ctx, x + 4, y + h / 3, x + w - 4, y + h / 3, 'rgba(90,55,25,0.55)', 3);
  line(ctx, x + 4, y + (2 * h) / 3, x + w - 4, y + (2 * h) / 3, 'rgba(90,55,25,0.55)', 3);
  line(ctx, x + 8, y + 4, x + 8, y + h - 4, 'rgba(90,55,25,0.45)', 3);
  line(ctx, x + w - 8, y + 4, x + w - 8, y + h - 4, 'rgba(90,55,25,0.45)', 3);
}

function fruitPile(ctx, x, y, colors, rng, count = 9) {
  for (let i = 0; i < count; i++) {
    const fx = x + (i % 5) * 21 + range(rng, -3, 3);
    const fy = y - Math.floor(i / 5) * 17 + range(rng, -2, 2);
    circ(ctx, fx, fy, 11, pick(rng, colors), 'rgba(43,33,64,0.35)');
    circ(ctx, fx - 3.5, fy - 3.5, 3.2, 'rgba(255,255,255,0.65)');
    line(ctx, fx, fy - 10, fx + 3, fy - 15, '#5c7a3a', 2.4);
  }
}

function jar(ctx, x, y, body, lid) {
  rr(ctx, x - 13, y - 30, 26, 34, 7, body, 'rgba(43,33,64,0.4)');
  rr(ctx, x - 14, y - 38, 28, 10, 4, lid, 'rgba(43,33,64,0.4)');
  ell(ctx, x - 5, y - 14, 4, 10, 'rgba(255,255,255,0.55)');
  circ(ctx, x + 3, y - 6, 5, 'rgba(255,255,255,0.5)');
}

export function drawMarket(ctx, alt, t) {
  const rng = makeRng(20261216);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#ffe3ae'], [0.42, '#ffc98f'], [0.72, '#ffb59d'], [1, '#f7a58b']]);
  speckle(ctx, rng, 46, [0, 0, W, 240], ['#ffffff', '#ffd98a'], 2);

  // Sun with a teal cap in the original; bare-headed in the twin.
  const sunX = 545; const sunY = 74;
  const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 110);
  glow.addColorStop(0, 'rgba(255,214,120,0.85)');
  glow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 115, sunY - 115, 230, 230);
  ctx.strokeStyle = '#f59b23';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.2;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 44, sunY + Math.sin(a) * 44);
    ctx.lineTo(sunX + Math.cos(a) * 58, sunY + Math.sin(a) * 58);
    ctx.stroke();
  }
  circ(ctx, sunX, sunY, 40, '#ffd23e', 'rgba(180,110,10,0.5)');
  circ(ctx, sunX - 13, sunY - 4, 3.6, '#8a5a10');
  circ(ctx, sunX + 13, sunY - 4, 3.6, '#8a5a10');
  curve(ctx, sunX - 13, sunY + 10, sunX, sunY + 20, sunX + 13, sunY + 10, '#8a5a10', 3.4);
  ell(ctx, sunX - 24, sunY + 9, 7, 4.5, 'rgba(255,130,110,0.75)');
  ell(ctx, sunX + 24, sunY + 9, 7, 4.5, 'rgba(255,130,110,0.75)');
  if (!on('sun-hat')) {
    ctx.beginPath();
    ctx.arc(sunX, sunY - 12, 34, Math.PI * 1.04, Math.PI * 1.96);
    ctx.closePath();
    ctx.fillStyle = '#159a8c';
    ctx.fill();
    ell(ctx, sunX + 30, sunY - 26, 24, 7, '#0d7568', -0.16);
    circ(ctx, sunX, sunY - 47, 7, '#ff6b5e');
  }

  cloud(ctx, 108, 62, 0.95, 'rgba(255,250,240,0.95)');
  cloud(ctx, 300, 44, 0.7, 'rgba(255,244,226,0.9)');
  cloud(ctx, 430, 96, 0.58, 'rgba(255,250,240,0.85)');

  // Rooftops behind the stalls.
  const roofs = ['#c96f5a', '#b85c68', '#d98a5a', '#a85a72', '#c96f5a'];
  for (let i = 0; i < 6; i++) {
    const bx = i * 112 - 14;
    const bh = 74 + ((i * 37) % 44);
    rr(ctx, bx, 268 - bh, 104, bh + 40, 4, ['#f2c49b', '#eeb28e', '#f6d3a7'][i % 3]);
    poly(ctx, [[bx - 8, 268 - bh], [bx + 52, 228 - bh], [bx + 112, 268 - bh]], roofs[i % roofs.length], INK);
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = 0; wx < 3; wx++) {
        rr(ctx, bx + 14 + wx * 32, 282 - bh + wy * 34, 17, 22, 3,
          (i + wx + wy) % 3 === 0 ? '#ffe9a8' : '#8fb8c9', 'rgba(43,33,64,0.35)');
      }
    }
  }

  bunting(ctx, -6, 118, 318, 96, 26, ['#ff6b5e', '#ffb43a', '#159a8c', '#7c5cbf', '#ff8fab'], 10);
  bunting(ctx, 330, 92, 648, 128, 24, ['#159a8c', '#ff8fab', '#ffb43a', '#ff6b5e', '#4a90d9'], 10);

  // Hanging market sign: FRESH in the original, SWEET in the twin.
  line(ctx, 322, 96, 322, 118, '#7a4b2a', 5);
  rr(ctx, 252, 116, 140, 52, 14, '#3a2a5e', '#ffd98a');
  star(ctx, 276, 142, 12, '#ffb43a');
  star(ctx, 368, 142, 12, '#ffb43a');
  text(ctx, on('sign') ? 'SWEET' : 'FRESH', 322, 143, 27, '#fff7e8');

  // Ground and cobbles.
  ctx.fillStyle = '#e8b07e';
  ctx.fillRect(0, 428, W, H - 428);
  ctx.fillStyle = '#d99a68';
  ctx.fillRect(0, 428, W, 10);
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 11; i++) {
      ell(ctx, 34 + i * 60 + (row % 2) * 28, 452 + row * 22, 24, 8,
        row % 2 ? 'rgba(190,125,80,0.55)' : 'rgba(245,200,150,0.7)');
    }
  }

  // Left stall: fruit under a striped awning (stripes change colour).
  groundShadow(ctx, 150, 440, 128, 13);
  rr(ctx, 52, 300, 196, 132, 8, '#a9713f', INK);
  rr(ctx, 52, 300, 196, 26, 8, '#8a5a30');
  for (let i = 0; i < 5; i++) line(ctx, 76 + i * 38, 330, 76 + i * 38, 428, 'rgba(90,55,25,0.4)', 3);
  line(ctx, 66, 196, 66, 432, '#7a4b2a', 8);
  line(ctx, 236, 196, 236, 432, '#7a4b2a', 8);
  rr(ctx, 44, 284, 212, 22, 8, '#c98a52', INK);
  fruitPile(ctx, 72, 282, ['#ff8a3d', '#ffb43a', '#ff7a45'], rng);
  fruitPile(ctx, 168, 282, ['#b388e8', '#8e6cc9', '#c9a8f0'], rng);
  awning(ctx, 38, 196, 224, on('awning') ? '#159a8c' : '#e14b3f', '#fff3e0');
  lantern(ctx, 84, 246, 17, '#ff8fab');
  lantern(ctx, 150, 256, 15, '#ffd23e');
  lantern(ctx, 216, 246, 17, '#7fd8c9');
  rr(ctx, 96, 352, 44, 30, 5, '#fff7e8', INK);
  text(ctx, '3¢', 118, 368, 19, '#e14b3f');
  rr(ctx, 172, 352, 44, 30, 5, '#fff7e8', INK);
  text(ctx, '5¢', 194, 368, 19, '#0d7568');

  // Right stall: bread, cheese and jam jars.
  groundShadow(ctx, 505, 440, 118, 13);
  rr(ctx, 414, 306, 182, 126, 8, '#9c6a42', INK);
  for (let i = 0; i < 4; i++) line(ctx, 444 + i * 42, 336, 444 + i * 42, 428, 'rgba(90,55,25,0.4)', 3);
  line(ctx, 428, 208, 428, 432, '#7a4b2a', 8);
  line(ctx, 584, 208, 584, 432, '#7a4b2a', 8);
  rr(ctx, 406, 290, 198, 22, 8, '#c98a52', INK);
  for (let i = 0; i < 4; i++) {
    ell(ctx, 440 + i * 38, 282, 19, 12, '#e8a856');
    curve(ctx, 430 + i * 38, 276, 440 + i * 38, 270, 450 + i * 38, 276, '#b97a34', 3);
  }
  poly(ctx, [[556, 292], [594, 292], [594, 262]], '#ffd23e', INK);
  circ(ctx, 580, 284, 5, '#e8a81c');
  circ(ctx, 566, 288, 3.6, '#e8a81c');
  jar(ctx, 452, 388, '#ff8fab', '#e14b3f');
  jar(ctx, 496, 388, '#ffb43a', '#b97a34');
  jar(ctx, 540, 388, '#7fd8c9', '#0d7568');
  rr(ctx, 428, 398, 150, 12, 5, '#8a5a30');
  awning(ctx, 402, 208, 208, '#7c5cbf', '#fff3e0');

  // Balloons tied to the right stall: the yellow one escapes in the twin.
  const sway = Math.sin(t * 0.0016) * 4;
  const balloon = (x, y, color) => {
    curve(ctx, 452, 300, x + sway * 0.4, (y + 300) / 2, x + sway, y + 34, 'rgba(43,33,64,0.55)', 2);
    ell(ctx, x + sway, y, 24, 30, color);
    ell(ctx, x + sway - 8, y - 10, 7, 11, 'rgba(255,255,255,0.55)', -0.4);
    poly(ctx, [[x + sway - 5, y + 29], [x + sway + 5, y + 29], [x + sway, y + 38]], color);
  };
  balloon(438, 128, '#ff6b5e');
  if (!on('balloons')) balloon(478, 104, '#ffd23e');
  balloon(514, 140, '#4a90d9');

  // Foreground apple crate: red apples turn green in the twin.
  groundShadow(ctx, 112, 466, 74, 10);
  fruitPile(ctx, 62, 414, on('apples') ? ['#7ec850', '#9ede6a', '#5cb85c'] : ['#e14b3f', '#ff6b5e', '#c93327'], rng, 10);
  crate(ctx, 44, 420, 136, 48);

  // Market cat on a rug; its bow vanishes in the twin.
  ell(ctx, 338, 452, 86, 20, '#7c5cbf');
  ell(ctx, 338, 452, 64, 14, '#9a7fd4');
  ell(ctx, 338, 452, 40, 9, '#b9a3e8');
  crate(ctx, 292, 398, 92, 42, '#c98a52');
  cat(ctx, 338, 382, 1.05, '#f59b4a', '#ffe3c2',
    { stripes: true, bow: '#e14b3f' });
  circ(ctx, 282, 442, 13, '#ff8fab', INK);
  curve(ctx, 272, 434, 282, 442, 292, 434, '#e14b3f', 2.4);
  curve(ctx, 272, 450, 282, 442, 292, 450, '#e14b3f', 2.4);

  // Sunflower pot: three blooms, or two in the twin.
  groundShadow(ctx, 562, 468, 52, 9);
  poly(ctx, [[528, 420], [596, 420], [586, 466], [538, 466]], '#c96f4a', INK);
  rr(ctx, 522, 408, 80, 16, 6, '#a85a38', INK);
  const sunflower = (x, y, s) => {
    curve(ctx, 562, 414, x, (y + 414) / 2, x, y + 12, '#4a7a3a', 4.5);
    leaf(ctx, (x + 562) / 2 + 8, (y + 414) / 2, 13, '#5cb85c', 0.9);
    flower(ctx, x, y, s, '#ffb43a', '#7a4b2a');
  };
  sunflower(530, 372, 17);
  sunflower(564, 348, 20);
  sunflower(596, 376, 16);

  // Pigeons pecking between the stalls.
  const pigeon = (x, y, flip) => {
    ell(ctx, x, y, 17, 11, '#9aa7c4');
    circ(ctx, x + flip * 15, y - 9, 7.5, '#7c8ab0');
    poly(ctx, [[x + flip * 21, y - 9], [x + flip * 29, y - 6], [x + flip * 21, y - 4]], '#ffb43a');
    circ(ctx, x + flip * 16, y - 11, 1.8, '#2b2140');
    poly(ctx, [[x - flip * 14, y - 2], [x - flip * 28, y - 10], [x - flip * 26, y + 3]], '#7c8ab0');
    line(ctx, x - 4, y + 10, x - 4, y + 16, '#e14b3f', 2.4);
    line(ctx, x + 5, y + 10, x + 5, y + 16, '#e14b3f', 2.4);
  };
  pigeon(268, 466, 1);
  pigeon(430, 472, -1);

  // A bicycle leaning by the flower pot, basket full of baguettes.
  circ(ctx, 466, 456, 21, 'none', '#3a2a5e');
  circ(ctx, 522, 456, 21, 'none', '#3a2a5e');
  line(ctx, 466, 456, 492, 420, '#e14b3f', 5);
  line(ctx, 492, 420, 522, 456, '#e14b3f', 5);
  line(ctx, 466, 456, 500, 456, '#e14b3f', 5);
  line(ctx, 492, 420, 486, 408, '#3a2a5e', 5);
  curve(ctx, 474, 406, 486, 400, 498, 406, '#3a2a5e', 5);
  line(ctx, 522, 456, 514, 416, '#3a2a5e', 5);
  rr(ctx, 496, 416, 38, 26, 6, '#c98a52', INK);
  for (const dx of [-8, 2, 12]) {
    ell(ctx, 515 + dx, 408, 6, 17, '#e8a856', dx * 0.02);
    curve(ctx, 511 + dx, 398, 515 + dx, 394, 519 + dx, 398, '#b97a34', 2.6);
  }
  circ(ctx, 493, 456, 6, '#3a2a5e');

  // String lights sagging under both awnings, bulbs warm against the shade.
  const stringLights = (x1, x2, y) => {
    curve(ctx, x1, y, (x1 + x2) / 2, y + 30, x2, y, 'rgba(90,55,25,0.7)', 2.4);
    for (let i = 0; i < 7; i++) {
      const tPos = (i + 0.5) / 7;
      const bx = x1 + (x2 - x1) * tPos;
      const by = y + Math.sin(tPos * Math.PI) * 15 + 5;
      const glow = 0.5 + 0.5 * Math.sin(t * 0.004 + i * 1.9 + x1);
      ctx.save();
      ctx.globalAlpha = 0.3 + glow * 0.45;
      circ(ctx, bx, by, 11, 'rgba(255,205,110,0.55)');
      ctx.restore();
      circ(ctx, bx, by, 4.6, ['#ffd23e', '#ff8fab', '#7fd8c9'][i % 3]);
    }
  };
  stringLights(58, 242, 238);
  stringLights(420, 592, 248);

  // Flower boxes along the stall counters and petals on the cobbles.
  for (const fx of [70, 108, 196, 234]) flower(ctx, fx, 306, 8, '#ff8fab', '#ffd23e');
  for (const fx of [430, 578]) flower(ctx, fx, 312, 8, '#c9a8f0', '#ffd23e');
  for (let i = 0; i < 26; i++) {
    ell(ctx, range(rng, 16, 624), range(rng, 438, 494), range(rng, 3, 6), 2.2,
      pick(rng, ['rgba(255,143,171,0.75)', 'rgba(255,217,138,0.8)', 'rgba(255,255,255,0.7)']),
      range(rng, 0, 3));
  }
  // Two distant birds riding the morning thermal.
  for (const [bx, by, s] of [[196, 96, 1], [238, 76, 0.75]]) {
    curve(ctx, bx - 13 * s, by, bx - 4 * s, by - 7 * s, bx, by, 'rgba(90,60,80,0.75)', 2.8);
    curve(ctx, bx, by, bx + 4 * s, by - 7 * s, bx + 13 * s, by, 'rgba(90,60,80,0.75)', 2.8);
  }

  // Warm morning glow washing down from the sun corner.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sunGlow = ctx.createRadialGradient(560, 40, 30, 560, 40, 520);
  sunGlow.addColorStop(0, 'rgba(255,220,140,0.34)');
  sunGlow.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // Foreground flower crates anchoring the bottom corners.
  crate(ctx, 4, 458, 78, 38, '#a86a3a');
  crate(ctx, 540, 458, 96, 38, '#a86a3a');
  for (let i = 0; i < 5; i++) {
    flower(ctx, 16 + i * 14, 454 - (i % 2) * 8, 10, i % 2 ? '#ff8fab' : '#ffd23e', '#fff3c4');
  }
  for (let i = 0; i < 7; i++) {
    flower(ctx, 554 + i * 14, 454 - (i % 2) * 8, 10, i % 2 ? '#c9a8f0' : '#ff8fab', '#fff3c4');
  }

  sparkles(ctx, rng, 10, [20, 30, 620, 300], '#fff3c4', t);
}

function gull(ctx, x, y, s, flap) {
  curve(ctx, x - 20 * s, y + flap, x - 7 * s, y - 9 * s, x, y, '#ffffff', 4.4 * s);
  curve(ctx, x, y, x + 7 * s, y - 9 * s, x + 20 * s, y + flap, '#ffffff', 4.4 * s);
  ell(ctx, x, y + 2 * s, 9 * s, 5 * s, '#ffffff');
  poly(ctx, [[x + 8 * s, y], [x + 16 * s, y + 2 * s], [x + 8 * s, y + 4 * s]], '#ffb43a');
}

function waveRow(ctx, y, color, amp, phase, width = 4) {
  ctx.beginPath();
  for (let x = -10; x <= W + 10; x += 14) {
    const yy = y + Math.sin(x * 0.045 + phase) * amp;
    if (x === -10) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawHarbor(ctx, alt, t) {
  const rng = makeRng(77031);
  const on = (id) => alt.has(id);
  skyGradient(ctx, [[0, '#3a2a5e'], [0.34, '#8e5a8e'], [0.58, '#e87a6e'], [0.72, '#ffb37e'], [1, '#2a6a8a']]);
  sparkles(ctx, rng, 26, [10, 8, 630, 170], '#ffe9b8', t);
  speckle(ctx, rng, 60, [0, 0, W, 190], ['#ffffff', '#ffd98a'], 1.8);

  // Low sun and its glitter path.
  circ(ctx, 330, 292, 46, '#ffd98a');
  circ(ctx, 330, 292, 36, '#fff0c0');
  cloud(ctx, 150, 84, 0.85, 'rgba(94,64,120,0.85)');
  cloud(ctx, 470, 62, 0.7, 'rgba(120,80,140,0.8)');
  cloud(ctx, 560, 140, 0.55, 'rgba(232,140,130,0.75)');
  cloud(ctx, 240, 150, 0.5, 'rgba(232,140,130,0.65)');

  // Far headland.
  poly(ctx, [[380, 296], [470, 238], [560, 262], [640, 282], [640, 300], [380, 300]], '#5a4a7e');
  poly(ctx, [[0, 298], [70, 262], [150, 292], [190, 300], [0, 300]], '#4a3a6e');

  // Sea.
  const sea = ctx.createLinearGradient(0, 292, 0, H);
  sea.addColorStop(0, '#e88a6e');
  sea.addColorStop(0.18, '#5a7aa8');
  sea.addColorStop(1, '#1d4a6e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 292, W, H - 292);
  for (let i = 0; i < 26; i++) {
    const rx = 330 + range(rng, -52, 52) * (0.4 + i / 26);
    const ry = 306 + i * 6.4;
    line(ctx, rx - range(rng, 8, 26), ry, rx + range(rng, 8, 26), ry,
      `rgba(255,214,140,${0.75 - i * 0.02})`, 3.4);
  }
  const drift = t * 0.0011;
  waveRow(ctx, 330, 'rgba(255,255,255,0.35)', 3.4, drift * 2);
  waveRow(ctx, 372, 'rgba(160,220,240,0.4)', 4, drift * 2 + 2);
  waveRow(ctx, 420, 'rgba(160,220,240,0.32)', 4.6, drift * 2 + 4);
  waveRow(ctx, 466, 'rgba(255,255,255,0.26)', 5, drift * 2 + 1);

  // Lighthouse on its rocks; the bands change colour in the twin.
  poly(ctx, [[18, 330], [70, 292], [150, 300], [188, 338], [170, 362], [40, 362]], '#4a4258', INK);
  poly(ctx, [[52, 340], [96, 312], [138, 330], [120, 354], [66, 354]], '#655a78');
  const band = on('lighthouse-band') ? '#159a8c' : '#e14b3f';
  poly(ctx, [[78, 300], [86, 150], [122, 150], [132, 300]], '#fff7e8', INK);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(78, 300); ctx.lineTo(86, 150); ctx.lineTo(122, 150); ctx.lineTo(132, 300);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = band;
  ctx.fillRect(70, 176, 72, 30);
  ctx.fillRect(70, 238, 72, 32);
  ctx.restore();
  rr(ctx, 96, 258, 17, 26, 7, '#3a2a5e');
  circ(ctx, 104, 222, 8, '#ffe9a8', INK);
  rr(ctx, 80, 138, 48, 14, 5, '#3a2a5e');
  rr(ctx, 90, 112, 28, 28, 5, '#ffe9a8', INK);
  circ(ctx, 104, 126, 9, '#fff3c4');
  poly(ctx, [[82, 112], [104, 88], [126, 112]], '#e14b3f', INK);
  const beam = ctx.createLinearGradient(118, 122, 330, 84);
  beam.addColorStop(0, 'rgba(255,233,168,0.5)');
  beam.addColorStop(1, 'rgba(255,233,168,0)');
  ctx.fillStyle = beam;
  poly(ctx, [[116, 114], [336, 66], [336, 118], [116, 134]], beam);
  ell(ctx, 104, 366, 78, 9, 'rgba(255,255,255,0.35)');

  // Sailboat: star emblem becomes a crescent in the twin.
  const bob = Math.sin(t * 0.0018) * 3;
  ctx.save();
  ctx.translate(0, bob);
  line(ctx, 318, 128, 318, 318, '#6e4a2a', 6);
  poly(ctx, [[326, 142], [326, 292], [404, 292]], '#fff7e8', INK);
  poly(ctx, [[310, 156], [310, 292], [244, 292]], '#ffe3c2', INK);
  if (on('sail-star')) {
    circ(ctx, 352, 224, 21, '#ffb43a');
    circ(ctx, 363, 216, 18, '#fff7e8');
  } else {
    star(ctx, 352, 224, 24, '#ffb43a');
    star(ctx, 352, 224, 11, '#ff8a3d');
  }
  curve(ctx, 318, 130, 344, 122, 362, 134, '#e14b3f', 7);
  poly(ctx, [[318, 128], [352, 136], [318, 146]], '#e14b3f');
  poly(ctx, [[238, 306], [410, 306], [384, 344], [264, 344]], '#8a4a3a', INK);
  rr(ctx, 238, 300, 172, 13, 6, '#c96f4a', INK);
  for (const px of [282, 318, 354]) circ(ctx, px, 326, 8, '#ffe9a8', INK);
  cat(ctx, 386, 296, 0.52, '#3a3a4e', '#d8d8e8', { awake: true, tailSide: -1 });
  ctx.restore();
  ell(ctx, 324, 352 + bob, 96, 9, 'rgba(255,255,255,0.4)');
  waveRow(ctx, 358 + bob, 'rgba(255,255,255,0.55)', 3, drift * 3, 3.4);

  // Fishing boat with a flag that changes colour.
  const bob2 = Math.sin(t * 0.0018 + 2) * 2.6;
  ctx.save();
  ctx.translate(0, bob2);
  line(ctx, 512, 238, 512, 330, '#6e4a2a', 5);
  poly(ctx, [[512, 240], [548, 252], [512, 266]], on('boat-flag') ? '#159a8c' : '#ff6b5e', INK);
  rr(ctx, 520, 292, 62, 40, 6, '#f2e3c8', INK);
  rr(ctx, 532, 302, 20, 18, 4, '#8fb8c9', INK);
  rr(ctx, 514, 284, 74, 11, 5, '#8a4a3a');
  poly(ctx, [[452, 330], [606, 330], [580, 364], [478, 364]], '#2a6a7e', INK);
  rr(ctx, 452, 324, 154, 12, 6, '#e8a856', INK);
  for (let i = 0; i < 5; i++) circ(ctx, 486 + i * 24, 348, 5.5, '#ffe9a8');
  curve(ctx, 470, 330, 452, 306, 470, 288, 'rgba(255,247,232,0.8)', 2.6);
  curve(ctx, 486, 330, 470, 306, 486, 288, 'rgba(255,247,232,0.6)', 2.2);
  ctx.restore();
  ell(ctx, 528, 372 + bob2, 82, 8, 'rgba(255,255,255,0.35)');

  // Gulls: one is missing in the twin.
  const flap = Math.sin(t * 0.006) * 3;
  gull(ctx, 448, 92, 1, flap);
  if (!on('gulls')) gull(ctx, 498, 70, 0.8, -flap);
  gull(ctx, 540, 108, 0.9, flap * 0.7);
  gull(ctx, 196, 120, 0.75, -flap);

  // Buoy bobbing in the foreground; its paint changes in the twin.
  const buoyY = 402 + Math.sin(t * 0.0022) * 3;
  ell(ctx, 438, buoyY + 34, 34, 7, 'rgba(255,255,255,0.4)');
  poly(ctx, [[414, buoyY + 30], [424, buoyY - 16], [452, buoyY - 16], [462, buoyY + 30]],
    on('buoy') ? '#ffd23e' : '#e14b3f', INK);
  ctx.fillStyle = '#fff7e8';
  ctx.fillRect(419, buoyY + 2, 38, 12);
  circ(ctx, 438, buoyY - 24, 8, '#ffe9a8', INK);
  line(ctx, 438, buoyY - 16, 438, buoyY - 20, '#3a2a5e', 4);

  // Dock across the bottom with crates, barrels and a lantern post.
  ctx.fillStyle = '#7a5636';
  ctx.fillRect(0, 448, W, 52);
  for (let i = 0; i < 9; i++) {
    line(ctx, i * 76 + 8, 448, i * 76 + 8, 500, 'rgba(60,38,18,0.55)', 4);
    circ(ctx, i * 76 + 40, 462, 3, 'rgba(60,38,18,0.7)');
    circ(ctx, i * 76 + 40, 488, 3, 'rgba(60,38,18,0.7)');
  }
  line(ctx, 0, 448, W, 448, '#5c3f24', 6);
  crate(ctx, 128, 404, 104, 48, '#b07a45');
  if (on('crate-fish')) {
    // Crabs instead of fish.
    for (const cx of [156, 196]) {
      ell(ctx, cx, 402, 17, 11, '#e14b3f');
      circ(ctx, cx - 19, 392, 8, '#ff6b5e', INK);
      circ(ctx, cx + 19, 392, 8, '#ff6b5e', INK);
      circ(ctx, cx - 6, 394, 3, '#2b2140');
      circ(ctx, cx + 6, 394, 3, '#2b2140');
    }
  } else {
    for (const fx of [152, 190]) {
      ell(ctx, fx, 400, 21, 10, '#a8d8ea');
      poly(ctx, [[fx + 18, 400], [fx + 32, 390], [fx + 32, 410]], '#6ab0cc');
      circ(ctx, fx - 12, 397, 3, '#2b2140');
      curve(ctx, fx - 2, 392, fx + 4, 400, fx - 2, 408, '#6ab0cc', 2.6);
    }
  }
  const barrel = (x, y) => {
    rr(ctx, x, y, 44, 52, 12, '#9c6a42', INK);
    line(ctx, x + 2, y + 14, x + 42, y + 14, '#5c3f24', 4);
    line(ctx, x + 2, y + 38, x + 42, y + 38, '#5c3f24', 4);
  };
  barrel(258, 400);
  barrel(306, 408);
  ctx.beginPath();
  ctx.ellipse(392, 442, 30, 10, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#d8b98a';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(392, 442, 17, 6, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Dock lantern: lit in the original, dark in the twin.
  line(ctx, 562, 448, 562, 330, '#3a2a5e', 7);
  curve(ctx, 562, 332, 562, 312, 544, 310, '#3a2a5e', 6);
  line(ctx, 544, 310, 544, 322, '#3a2a5e', 3.4);
  lantern(ctx, 544, 344, 21, '#ffb43a', true);
  rr(ctx, 540, 442, 44, 10, 4, '#3a2a5e');

  // Distant sailboats on the horizon and foam worrying the rocks.
  const farBoat = (x, y, s, sail) => {
    poly(ctx, [[x, y], [x, y - 34 * s], [x + 20 * s, y]], sail);
    poly(ctx, [[x - 3 * s, y], [x - 3 * s, y - 26 * s], [x - 17 * s, y]], sail);
    poly(ctx, [[x - 19 * s, y + 3 * s], [x + 22 * s, y + 3 * s], [x + 15 * s, y + 10 * s], [x - 12 * s, y + 10 * s]],
      'rgba(58,42,94,0.85)');
  };
  farBoat(238, 290, 0.8, 'rgba(255,227,194,0.9)');
  farBoat(452, 284, 0.62, 'rgba(255,205,190,0.85)');
  for (let i = 0; i < 9; i++) {
    const fx = 34 + i * 19 + Math.sin(t * 0.002 + i * 1.7) * 3;
    curve(ctx, fx - 9, 366 + (i % 3) * 5, fx, 360 + (i % 3) * 5, fx + 9, 366 + (i % 3) * 5,
      'rgba(255,255,255,0.65)', 3);
  }
  // Sparkle crosses dancing on the water.
  for (let i = 0; i < 16; i++) {
    const sx = range(rng, 200, 624);
    const sy = range(rng, 312, 436);
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.003 + i * 2.1));
    ctx.save();
    ctx.globalAlpha = tw * 0.8;
    line(ctx, sx - 6, sy, sx + 6, sy, '#ffe9b8', 2.4);
    line(ctx, sx, sy - 4, sx, sy + 4, '#ffe9b8', 2.4);
    ctx.restore();
  }
  // Sunset glow pooling on the water under the sun.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const pool = ctx.createRadialGradient(330, 320, 20, 330, 360, 330);
  pool.addColorStop(0, 'rgba(255,180,90,0.30)');
  pool.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 240, W, 260);
  ctx.restore();
}
