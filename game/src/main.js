// Double Take — game flow: hunt, mark, hint, score, celebrate.
// Both panels repaint every frame from the same clock, so animated
// details (waves, balloons, bubbles) stay in perfect sync and the
// only disagreements on screen are the differences themselves.

import { LEVELS, TOTAL_DIFFERENCES } from './levels.js';
import { W, H } from './draw-helpers.js';
import {
  playFound, playWrong, playHint, playClick, playComplete,
  setSoundEnabled, soundEnabled,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvasA');
const canvasB = $('canvasB');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');

const state = {
  levelIndex: 0,
  found: new Map(), // diff id -> order found (1-based)
  foundAt: new Map(), // diff id -> timestamp, for the marker pop
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  score: 0,
  combo: 0,
  bestCombo: 0,
  elapsed: 0,
  lastTick: null,
  paused: false,
  complete: false,
  hintPulse: null, // { diff, until }
  ripples: [], // wrong-tap marks { x, y, born, side }
  bursts: [], // sparkle bursts { x, y, born }
  confetti: [],
  lens: { x: W / 2, y: H / 2, visible: false },
  toastTimer: null,
  lastSecondShown: -1,
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;

function loadBestStars() {
  try {
    return JSON.parse(window.localStorage.getItem('double-take-stars') || '{}');
  } catch {
    return {};
  }
}

function saveBestStars(stars) {
  try {
    window.localStorage.setItem('double-take-stars', JSON.stringify(stars));
  } catch {
    // Private mode: stars simply do not persist.
  }
}

let bestStars = loadBestStars();

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(message, bad = false) {
  const toast = $('toast');
  toast.textContent = message;
  toast.className = bad ? 'show bad' : 'show';
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => { toast.className = ''; }, 2400);
}

function updateHud() {
  const lv = level();
  $('remainCount').textContent = String(remaining());
  $('foundCount').textContent = `${state.found.size} / ${lv.differences.length}`;
  $('scoreText').textContent = String(state.score);
  $('comboText').textContent = `×${Math.max(1, state.combo)}`;
  $('comboPill').className = `stat-pill combo-pill${state.combo >= 3 ? ' hot' : ''}`;
  $('hintCount').textContent = String(state.hintsLeft);
  $('hintBtn').disabled = state.hintsLeft <= 0 || state.complete || remaining() === 0;
  $('versusCount').textContent = remaining() === 1 ? '1 to find' : `${remaining()} to find`;
  $('mistakeText').textContent = `Mistakes ${state.mistakes}`;
  $('progressFill').style.width = `${(state.found.size / lv.differences.length) * 100}%`;
  const dots = $('progressDots').children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = i < state.found.size ? 'dot done' : 'dot';
    dots[i].textContent = i < state.found.size ? '✓' : '';
  }
  const par = lv.parSeconds;
  // Difficulty climbs one star per level, Easy to Master, alongside
  // the difference count (5, 6, 7, 8, 9, 10).
  $('parText').textContent =
    `${lv.differences.length} differences · ${lv.difficultyName} ` +
    `${'★'.repeat(lv.difficulty)}${'☆'.repeat(6 - lv.difficulty)} · Par ${formatTime(par)}`;
  const pill = $('timerPill');
  pill.className = `stat-pill${state.elapsed > par * 1.6 ? ' danger' : state.elapsed > par ? ' warn' : ''}`;
}

function buildLevelSelect() {
  const nav = $('levelSelect');
  nav.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `level-card${i === state.levelIndex ? ' active' : ''}`;
    card.setAttribute('aria-label',
      `Play level ${i + 1}: ${lv.name}, ${lv.difficultyName}, ${lv.differences.length} differences`);
    const preview = document.createElement('canvas');
    // A wide crop of the scene's top half keeps the level strip compact
    // enough that the whole atelier fits one desktop screen.
    preview.width = 320;
    preview.height = 82;
    const pctx = preview.getContext('2d');
    pctx.scale(0.5, 0.5);
    lv.draw(pctx, new Set(), 1400);
    const name = document.createElement('span');
    name.className = 'lc-name';
    name.textContent = `${i + 1}. ${lv.name}`;
    const meta = document.createElement('span');
    meta.className = 'lc-meta';
    const earned = bestStars[lv.id] || 0;
    meta.innerHTML =
      `<span>${lv.differences.length} diffs · ${lv.difficultyName}</span>` +
      `<span class="lc-stars">${'★'.repeat(earned)}${'☆'.repeat(3 - earned)}</span>`;
    card.append(preview, name, meta);
    card.addEventListener('click', () => {
      playClick();
      startLevel(i);
    });
    nav.append(card);
  });
}

function startLevel(index, preset = {}) {
  state.levelIndex = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
  state.found = new Map();
  state.foundAt = new Map();
  state.mistakes = preset.mistakes || 0;
  state.hintsLeft = 3 - (preset.hintsUsed || 0);
  state.hintsUsed = preset.hintsUsed || 0;
  state.score = preset.score || 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.elapsed = preset.elapsed || 0;
  state.paused = false;
  state.complete = false;
  state.hintPulse = null;
  state.ripples = [];
  state.bursts = [];
  state.confetti = [];
  state.lens.visible = false;
  state.lastSecondShown = -1;
  $('overlay').className = 'hidden';
  $('pauseBtn').textContent = 'Pause';

  const lv = level();
  $('levelKicker').textContent = lv.kicker;
  $('levelName').textContent = lv.name;
  $('levelBlurb').textContent = lv.blurb;
  const dots = $('progressDots');
  dots.innerHTML = '';
  lv.differences.forEach(() => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dots.append(dot);
  });

  const preFound = Math.min(preset.found || 0, lv.differences.length);
  for (let i = 0; i < preFound; i++) {
    state.found.set(lv.differences[i].id, i + 1);
    state.combo = i + 1;
    if (!preset.score) state.score += 100 + i * 25;
  }
  state.bestCombo = state.combo;
  buildLevelSelect();
  updateHud();
  $('timerText').textContent = formatTime(state.elapsed);
  if (preset.complete && remaining() === 0) {
    finishLevel(true);
  } else if (!preset.quiet) {
    showToast(`${lv.name} (${lv.difficultyName}) — find ${lv.differences.length} differences!`);
  }
}

function starsForRun() {
  const lv = level();
  if (state.mistakes <= 1 && state.hintsUsed === 0 && state.elapsed <= lv.parSeconds * 1.25) return 3;
  if (state.mistakes <= 4 && state.elapsed <= lv.parSeconds * 2.1) return 2;
  return 1;
}

function launchConfetti() {
  const colors = ['#ff6b5e', '#ffb43a', '#159a8c', '#7c5cbf', '#ff8fab', '#ffd23e'];
  for (let i = 0; i < 130; i++) {
    state.confetti.push({
      x: Math.random() * W,
      y: -30 - Math.random() * 260,
      vx: (Math.random() - 0.5) * 46,
      vy: 92 + Math.random() * 130,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 7,
      color: colors[i % colors.length],
      born: performance.now(),
    });
  }
}

function finishLevel(silent = false) {
  state.complete = true;
  state.combo = Math.max(state.combo, 1);
  const lv = level();
  const timeBonus = Math.max(0, Math.round((lv.parSeconds - state.elapsed) * 2));
  if (!silent) state.score += timeBonus;
  const stars = starsForRun();
  if ((bestStars[lv.id] || 0) < stars) {
    bestStars[lv.id] = stars;
    saveBestStars(bestStars);
  }
  const attempts = state.found.size + state.mistakes;
  const accuracy = attempts ? Math.round((state.found.size / attempts) * 100) : 100;
  const totalStars = LEVELS.reduce((sum, l) => sum + (bestStars[l.id] || 0), 0);
  $('overlayKicker').textContent =
    `${lv.name} · complete · ${totalStars}/${LEVELS.length * 3} stars in the atelier`;
  $('overlayTitle').textContent =
    stars === 3 ? 'Flawless eyes!' : stars === 2 ? 'Every difference found!' : 'Picture solved!';
  const starSpans = $('starRow').children;
  for (let i = 0; i < 3; i++) starSpans[i].className = i < stars ? 'lit' : '';
  $('ovTime').textContent = formatTime(state.elapsed);
  $('ovAccuracy').textContent = `${accuracy}%`;
  $('ovScore').textContent = String(state.score);
  $('ovHints').textContent = String(state.hintsUsed);
  $('overlayNote').textContent = timeBonus > 0 && !silent
    ? `Beat par by ${formatTime(lv.parSeconds - state.elapsed)} for a +${timeBonus} time bonus.`
    : state.levelIndex === LEVELS.length - 1
      ? 'That was the finale — replay any picture to chase three stars.'
      : 'Sharp eyes. The next picture hides its changes better.';
  $('ovReplayBtn').textContent = 'Replay';
  $('ovNextBtn').textContent =
    state.levelIndex === LEVELS.length - 1 ? 'Back to level 1 →' : 'Next level →';
  $('overlay').className = '';
  launchConfetti();
  if (!silent) playComplete(stars);
  buildLevelSelect();
  updateHud();
}

function markFound(diff) {
  state.found.set(diff.id, state.found.size + 1);
  state.foundAt.set(diff.id, performance.now());
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = 100 + (state.combo - 1) * 25;
  state.score += points;
  state.bursts.push({ x: diff.x, y: diff.y, born: performance.now(), points });
  playFound(state.combo - 1);
  if (remaining() === 0) {
    showToast(`Found — ${diff.label}! That was the last one.`);
    window.setTimeout(() => finishLevel(), 650);
  } else if (state.combo >= 3) {
    showToast(`Combo ×${state.combo}! ${diff.label}  +${points} · ${remaining()} still hiding`);
  } else {
    showToast(`Found — ${diff.label}!  +${points} · ${remaining()} still hiding`);
  }
  updateHud();
}

function guessAt(x, y, side) {
  if (state.paused || state.complete) return;
  const lv = level();
  let best = null;
  let bestDist = Infinity;
  for (const diff of lv.differences) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < bestDist) { bestDist = dist; best = diff; }
  }
  if (best && bestDist <= best.r + 16) {
    markFound(best);
    return;
  }
  // Tapping an already-found ring is not a mistake.
  for (const diff of lv.differences) {
    if (state.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r + 10) {
      showToast(`Already found — ${diff.label}.`);
      return;
    }
  }
  state.mistakes += 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - 25);
  state.ripples.push({ x, y, born: performance.now(), side });
  const card = side === 'A' ? $('panelCardA') : $('panelCardB');
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
  playWrong();
  showToast('Not there — the pictures agree on that spot. −25', true);
  updateHud();
}

function useHint() {
  if (state.paused || state.complete || state.hintsLeft <= 0 || remaining() === 0) return;
  const unfound = level().differences.filter((d) => !state.found.has(d.id));
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.hintPulse = { diff, until: performance.now() + 1900 };
  playHint();
  showToast('Hint: watch for the golden rings… −40');
  updateHud();
}

function togglePause(force) {
  if (state.complete) return;
  state.paused = force !== undefined ? force : !state.paused;
  $('pauseBtn').textContent = state.paused ? 'Resume' : 'Pause';
  if (state.paused) {
    $('overlayKicker').textContent = level().name;
    $('overlayTitle').textContent = 'Paused for tea';
    const starSpans = $('starRow').children;
    for (let i = 0; i < 3; i++) starSpans[i].className = '';
    $('ovTime').textContent = formatTime(state.elapsed);
    $('ovAccuracy').textContent = `${state.found.size}/${level().differences.length}`;
    $('ovScore').textContent = String(state.score);
    $('ovHints').textContent = String(state.hintsUsed);
    $('overlayNote').textContent = 'The pictures are waiting patiently. No peeking at the twin.';
    $('ovReplayBtn').textContent = 'Restart level';
    $('ovNextBtn').textContent = 'Keep hunting →';
    $('overlay').className = '';
  } else {
    $('overlay').className = 'hidden';
  }
}

// ---------- painting markers over a scene ----------

function drawMarker(ctx, diff, order, now) {
  const pulse = 1 + Math.sin(now * 0.004 + order) * 0.045;
  // Fresh finds pop in with a little overshoot, then settle to the pulse.
  const born = state.foundAt.get(diff.id) || 0;
  const age = born ? Math.min(1, (now - born) / 420) : 1;
  const pop = age >= 1 ? 1 : 0.55 + 0.62 * age - 0.17 * age * age;
  const r = Math.max(35, diff.r * 0.94) * pulse * pop;
  ctx.save();
  // Soft outer glow so found rings read even in a thumbnail.
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,90,74,0.35)';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,247,232,0.98)';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ff5a4a';
  ctx.lineWidth = 5.6;
  ctx.setLineDash([14, 8]);
  ctx.lineDashOffset = -now * 0.02;
  ctx.stroke();
  ctx.setLineDash([]);
  // Numbered badge so the order of finds reads at a glance.
  const bx = diff.x + r * 0.74;
  const by = diff.y - r * 0.74;
  ctx.beginPath();
  ctx.arc(bx, by, 16.5, 0, Math.PI * 2);
  ctx.fillStyle = '#159a8c';
  ctx.fill();
  ctx.strokeStyle = '#fff7e8';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(order), bx, by + 1);
  ctx.restore();
}

function drawBursts(ctx, now) {
  state.bursts = state.bursts.filter((b) => now - b.born < 950);
  for (const burst of state.bursts) {
    const age = (now - burst.born) / 950;
    // Floating score text drifts up from the find.
    if (burst.points) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - age * 1.15);
      ctx.font = '900 27px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(255,247,232,0.95)';
      const label = `+${burst.points}`;
      ctx.strokeText(label, burst.x, burst.y - 34 - age * 44);
      ctx.fillStyle = '#e14b3f';
      ctx.fillText(label, burst.x, burst.y - 34 - age * 44);
      ctx.restore();
    }
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + burst.x * 0.01;
      const dist = 16 + age * 58;
      const x = burst.x + Math.cos(a) * dist;
      const y = burst.y + Math.sin(a) * dist - age * 14;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.beginPath();
      ctx.arc(x, y, 4.6 - age * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? '#ffb43a' : i % 3 === 1 ? '#ff6b5e' : '#159a8c';
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawRipples(ctx, side, now) {
  state.ripples = state.ripples.filter((r) => now - r.born < 650);
  for (const ripple of state.ripples) {
    if (ripple.side !== side) continue;
    const age = (now - ripple.born) / 650;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = '#e14b3f';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    const s = 11 + age * 7;
    ctx.beginPath();
    ctx.moveTo(ripple.x - s, ripple.y - s);
    ctx.lineTo(ripple.x + s, ripple.y + s);
    ctx.moveTo(ripple.x + s, ripple.y - s);
    ctx.lineTo(ripple.x - s, ripple.y + s);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, 18 + age * 26, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(225,75,63,0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = '900 21px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(255,247,232,0.95)';
    ctx.strokeText('−25', ripple.x, ripple.y - 26 - age * 26);
    ctx.fillStyle = '#c93327';
    ctx.fillText('−25', ripple.x, ripple.y - 26 - age * 26);
    ctx.restore();
  }
}

function drawHintPulse(ctx, now) {
  if (!state.hintPulse) return;
  if (now > state.hintPulse.until) { state.hintPulse = null; return; }
  const { diff } = state.hintPulse;
  for (let i = 0; i < 3; i++) {
    const phase = ((now * 0.0011 + i / 3) % 1);
    ctx.save();
    ctx.globalAlpha = (1 - phase) * 0.95;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 18 + phase * 64, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb43a';
    ctx.lineWidth = 5.5 - phase * 2.5;
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 9 + Math.sin(now * 0.01) * 2.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,180,58,0.9)';
  ctx.fill();
  ctx.strokeStyle = '#fff7e8';
  ctx.lineWidth = 3;
  ctx.stroke();
  // A spinning dashed ring so the hint reads even in a still frame.
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 44, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,180,58,0.95)';
  ctx.lineWidth = 4.6;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = now * 0.045;
  ctx.stroke();
  ctx.restore();
}

function drawLens(ctx, now) {
  if (!state.lens.visible || state.paused || state.complete) return;
  const { x, y } = state.lens;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,247,232,0.95)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.strokeStyle = '#3a2a5e';
  ctx.lineWidth = 3.6;
  ctx.stroke();
  ctx.strokeStyle = '#3a2a5e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 25, y + 25);
  ctx.lineTo(x + 46, y + 46);
  ctx.stroke();
  ctx.fillStyle = '#ff5a4a';
  ctx.beginPath();
  ctx.arc(x, y, 4.4 + Math.sin(now * 0.008) * 1.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawConfetti(ctx, now, dt, advance) {
  if (!state.confetti.length) return;
  state.confetti = state.confetti.filter((c) => now - c.born < 5200 && c.y < H + 40);
  for (const c of state.confetti) {
    if (advance) {
      c.x += c.vx * dt + Math.sin(now * 0.004 + c.rot) * 0.7;
      c.y += c.vy * dt;
      c.rot += c.spin * dt;
    }
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
    ctx.restore();
  }
}

// A soft vignette and inner frame, identical on both panels, so the
// illustrations feel printed rather than pasted into the cards.
function paintVignette(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.92);
  g.addColorStop(0, 'rgba(36,24,57,0)');
  g.addColorStop(1, 'rgba(36,24,57,0.20)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,247,232,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, W - 8, H - 8);
}

function paintPanel(ctx, alt, side, now, dt) {
  level().draw(ctx, alt, now);
  paintVignette(ctx);
  for (const diff of level().differences) {
    const order = state.found.get(diff.id);
    if (order) drawMarker(ctx, diff, order, now);
  }
  drawHintPulse(ctx, now);
  drawBursts(ctx, now);
  drawRipples(ctx, side, now);
  drawLens(ctx, now);
  drawConfetti(ctx, now, dt, side === 'A');
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.paused && !state.complete) {
    state.elapsed += dt;
    const second = Math.floor(state.elapsed);
    if (second !== state.lastSecondShown) {
      state.lastSecondShown = second;
      $('timerText').textContent = formatTime(state.elapsed);
      updateHud();
    }
  }
  const twinAlt = new Set(level().differences.map((d) => d.id));
  paintPanel(ctxA, new Set(), 'A', now, dt);
  paintPanel(ctxB, twinAlt, 'B', now, dt);
  window.requestAnimationFrame(frame);
}

// ---------- input ----------

function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const [canvas, side] of [[canvasA, 'A'], [canvasB, 'B']]) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = canvasPoint(event, canvas);
    state.lens.x = point.x;
    state.lens.y = point.y;
    guessAt(point.x, point.y, side);
  });
}

$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', () => { playClick(); togglePause(); });
$('restartBtn').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
$('soundBtn').addEventListener('click', () => {
  const on = setSoundEnabled(!soundEnabled());
  $('soundBtn').textContent = on ? '♪' : '∅';
  showToast(on ? 'Sound on' : 'Sound off');
});
$('ovReplayBtn').addEventListener('click', () => {
  playClick();
  startLevel(state.levelIndex);
});
$('ovNextBtn').addEventListener('click', () => {
  playClick();
  if (state.paused && !state.complete) togglePause(false);
  else startLevel(state.levelIndex + 1);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p' || key === 'escape') { togglePause(); return; }
  if (key === 'r') { startLevel(state.levelIndex); return; }
  if (key >= '1' && key <= String(LEVELS.length)) {
    startLevel(Number(key) - 1);
    return;
  }
  const step = event.shiftKey ? 44 : 18;
  let moved = true;
  if (event.key === 'ArrowLeft') state.lens.x -= step;
  else if (event.key === 'ArrowRight') state.lens.x += step;
  else if (event.key === 'ArrowUp') state.lens.y -= step;
  else if (event.key === 'ArrowDown') state.lens.y += step;
  else moved = false;
  if (moved) {
    event.preventDefault();
    state.lens.visible = true;
    state.lens.x = Math.max(8, Math.min(W - 8, state.lens.x));
    state.lens.y = Math.max(8, Math.min(H - 8, state.lens.y));
    return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && state.lens.visible) {
    event.preventDefault();
    guessAt(state.lens.x, state.lens.y, 'A');
  }
});

// ---------- boot (deep links: ?level=4&found=3&elapsed=47) ----------

function bootFromQuery() {
  const params = new URLSearchParams(window.location.search);
  let index = 0;
  const levelParam = params.get('level');
  if (levelParam) {
    const byId = LEVELS.findIndex((l) => l.id === levelParam);
    const byNumber = Number(levelParam) - 1;
    index = byId >= 0 ? byId : Number.isFinite(byNumber) ? byNumber : 0;
  }
  startLevel(index, {
    found: Number(params.get('found')) || 0,
    elapsed: Number(params.get('elapsed')) || 0,
    mistakes: Number(params.get('mistakes')) || 0,
    hintsUsed: Number(params.get('hints')) || 0,
    complete: params.get('complete') === '1',
    quiet: params.has('found') || params.has('complete'),
  });
  if (params.get('lens') === '1') {
    state.lens.visible = true;
    state.lens.x = Number(params.get('lensx')) || W / 2;
    state.lens.y = Number(params.get('lensy')) || H / 2;
  }
  document.title = `Double Take — ${level().name} (${TOTAL_DIFFERENCES} differences in all)`;
}

bootFromQuery();
window.requestAnimationFrame(frame);
