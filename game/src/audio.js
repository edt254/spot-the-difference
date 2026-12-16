// Tiny WebAudio chimes: no audio files, everything is synthesised.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A find rings higher as the combo climbs: a little pentatonic ladder.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export function playFound(combo) {
  const base = LADDER[Math.min(combo, LADDER.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.09);
}

export function playWrong() {
  tone(196, 0, 0.22, 'triangle', 0.13);
  tone(155.56, 0.09, 0.3, 'triangle', 0.11);
}

export function playHint() {
  tone(1318.51, 0, 0.2, 'sine', 0.1);
  tone(1567.98, 0.11, 0.28, 'sine', 0.1);
}

export function playClick() {
  tone(740, 0, 0.09, 'triangle', 0.07);
}

export function playComplete(stars) {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.5, 'sine', 0.15));
  if (stars >= 3) {
    tone(1567.98, 0.68, 0.7, 'triangle', 0.12);
    tone(2093, 0.82, 0.8, 'sine', 0.08);
  }
}

export function setSoundEnabled(value) {
  enabled = value;
  if (enabled) playClick();
  return enabled;
}

export function soundEnabled() {
  return enabled;
}
