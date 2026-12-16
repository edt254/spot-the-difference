// Shared drawing kit for every illustrated scene.
// Scenes are painted with these small primitives so both panels share
// one hand-drawn style: soft shapes, a plum outline, warm highlights.

export const W = 640;
export const H = 500;
export const INK = 'rgba(43,33,64,0.55)';

// Deterministic random source: reset with the same seed for each panel
// so speckles, stars and book spines land identically on both sides.
export function makeRng(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function range(rng, lo, hi) {
  return lo + rng() * (hi - lo);
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function rr(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke(); }
}

export function circ(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill && fill !== 'none') { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke(); }
}

export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.72, y - s * 0.95, x, y - s * 0.28);
  ctx.bezierCurveTo(x + s * 0.72, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s * 0.85);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function cloud(ctx, x, y, s, fill) {
  ell(ctx, x, y, 42 * s, 20 * s, fill);
  ell(ctx, x - 30 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ell(ctx, x + 32 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ell(ctx, x + 2 * s, y - 12 * s, 28 * s, 18 * s, fill);
}

export function leaf(ctx, x, y, s, fill, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.quadraticCurveTo(s * 0.85, -s * 0.2, 0, s);
  ctx.quadraticCurveTo(-s * 0.85, -s * 0.2, 0, -s);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function flower(ctx, x, y, s, petal, center) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(ctx, x + Math.cos(a) * s * 0.78, y + Math.sin(a) * s * 0.78, s * 0.62, s * 0.42, petal, a);
  }
  circ(ctx, x, y, s * 0.5, center);
}

export function text(ctx, str, x, y, size, fill, align = 'center', weight = 900) {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Avenir Next", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// A soft cast shadow that grounds stalls, boats and furniture.
export function groundShadow(ctx, x, y, rx, ry = 10) {
  ell(ctx, x, y, rx, ry, 'rgba(43,33,64,0.18)');
}

// Twinkling four-point sparkles, identical phase on both panels.
export function sparkles(ctx, rng, count, area, color, t) {
  for (let i = 0; i < count; i++) {
    const x = range(rng, area[0], area[2]);
    const y = range(rng, area[1], area[3]);
    const phase = rng() * Math.PI * 2;
    const s = 3 + 2.6 * (0.5 + 0.5 * Math.sin(t * 0.0022 + phase));
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.0022 + phase));
    poly(ctx, [[x, y - s * 1.7], [x + s * 0.45, y - s * 0.45], [x + s * 1.7, y],
      [x + s * 0.45, y + s * 0.45], [x, y + s * 1.7], [x - s * 0.45, y + s * 0.45],
      [x - s * 1.7, y], [x - s * 0.45, y - s * 0.45]], color);
    ctx.restore();
  }
}

// Grain that keeps flat colour from looking empty at screenshot size.
export function speckle(ctx, rng, count, area, colors, maxR = 2.4) {
  for (let i = 0; i < count; i++) {
    const x = range(rng, area[0], area[2]);
    const y = range(rng, area[1], area[3]);
    ctx.globalAlpha = range(rng, 0.10, 0.30);
    circ(ctx, x, y, range(rng, 0.8, maxR), pick(rng, colors));
  }
  ctx.globalAlpha = 1;
}

// Striped awning / sail cloth with a scalloped lower edge.
export function stripes(ctx, x, y, w, h, colorA, colorB, count = 7) {
  const step = w / count;
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(x + i * step, y, step + 1, h);
    ctx.beginPath();
    ctx.arc(x + i * step + step / 2, y + h, step / 2, 0, Math.PI);
    ctx.fill();
  }
}

// Bunting strung between two points, flags sagging along the curve.
export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9) {
  curve(ctx, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2, 'rgba(43,33,64,0.65)', 2.4);
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const cx = (x1 + x2) / 2;
    const cy = Math.max(y1, y2) + sag * 2;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    poly(ctx, [[px - 11, py], [px + 11, py], [px, py + 24]], colors[i % colors.length], INK);
  }
}

// A round paper lantern with ribs and a warm core.
export function lantern(ctx, x, y, r, body, lit = true) {
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
    glow.addColorStop(0, 'rgba(255,205,110,0.55)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ell(ctx, x, y, r, r * 0.86, body);
  ctx.strokeStyle = 'rgba(43,33,64,0.35)';
  ctx.lineWidth = 1.6;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * k) + 2, r * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rr(ctx, x - r * 0.42, y - r * 0.98, r * 0.84, 7, 3, '#7a4b2a');
  rr(ctx, x - r * 0.42, y + r * 0.86, r * 0.84, 7, 3, '#7a4b2a');
  if (lit) circ(ctx, x, y, r * 0.34, 'rgba(255,240,190,0.9)');
}

// A simple seated cat: body, head, ears, curled tail, closed happy eyes.
export function cat(ctx, x, y, s, fur, belly, opts = {}) {
  const tailSide = opts.tailSide || 1;
  curve(ctx, x + tailSide * 26 * s, y + 16 * s, x + tailSide * 52 * s, y + 14 * s,
    x + tailSide * 46 * s, y - 14 * s, fur, 11 * s);
  ell(ctx, x, y, 27 * s, 24 * s, fur);
  ell(ctx, x, y + 7 * s, 15 * s, 15 * s, belly);
  circ(ctx, x, y - 27 * s, 19 * s, fur);
  poly(ctx, [[x - 16 * s, y - 38 * s], [x - 12 * s, y - 56 * s], [x - 2 * s, y - 43 * s]], fur);
  poly(ctx, [[x + 16 * s, y - 38 * s], [x + 12 * s, y - 56 * s], [x + 2 * s, y - 43 * s]], fur);
  poly(ctx, [[x - 13 * s, y - 41 * s], [x - 11 * s, y - 50 * s], [x - 6 * s, y - 43 * s]], '#ffb3ab');
  poly(ctx, [[x + 13 * s, y - 41 * s], [x + 11 * s, y - 50 * s], [x + 6 * s, y - 43 * s]], '#ffb3ab');
  if (opts.stripes) {
    for (const dx of [-12, 0, 12]) line(ctx, x + dx * s, y - 44 * s, x + dx * s, y - 36 * s, 'rgba(43,33,64,0.35)', 3 * s);
  }
  if (opts.awake) {
    circ(ctx, x - 7 * s, y - 28 * s, 2.6 * s, '#2b2140');
    circ(ctx, x + 7 * s, y - 28 * s, 2.6 * s, '#2b2140');
  } else {
    curve(ctx, x - 11 * s, y - 28 * s, x - 7 * s, y - 24 * s, x - 3 * s, y - 28 * s, '#2b2140', 2.4 * s);
    curve(ctx, x + 3 * s, y - 28 * s, x + 7 * s, y - 24 * s, x + 11 * s, y - 28 * s, '#2b2140', 2.4 * s);
  }
  poly(ctx, [[x - 3 * s, y - 21 * s], [x + 3 * s, y - 21 * s], [x, y - 17 * s]], '#e14b3f');
  if (opts.bow) {
    poly(ctx, [[x + 13 * s, y - 46 * s], [x + 27 * s, y - 54 * s], [x + 27 * s, y - 38 * s]], opts.bow);
    poly(ctx, [[x + 13 * s, y - 46 * s], [x + 1 * s, y - 54 * s], [x + 1 * s, y - 38 * s]], opts.bow);
    circ(ctx, x + 13 * s, y - 46 * s, 4.5 * s, opts.bow);
  }
}
