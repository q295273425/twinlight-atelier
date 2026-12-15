// Twinlight Atelier — tiny WebAudio synth: glass chimes, paper thuds,
// a music-box arpeggio for a finished picture. No audio files.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export function foundChime(streak) {
  const base = SCALE[Math.min(streak, SCALE.length - 1)];
  tone(base, 0, 0.5, 'sine', 0.18);
  tone(base * 2, 0.02, 0.34, 'triangle', 0.07);
  tone(base * 1.5, 0.09, 0.42, 'sine', 0.1);
}

export function wrongThud() {
  tone(146.83, 0, 0.22, 'triangle', 0.14);
  tone(110, 0.03, 0.26, 'sine', 0.12);
}

export function hintBell() {
  tone(1567.98, 0, 0.6, 'sine', 0.1);
  tone(2093, 0.12, 0.55, 'sine', 0.07);
}

export function tick() { tone(1046.5, 0, 0.07, 'square', 0.03); }

export function fanfare() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) => {
    tone(f, i * 0.13, 0.55, 'triangle', 0.15);
    tone(f / 2, i * 0.13, 0.5, 'sine', 0.06);
  });
}

export function pageTurn() {
  const ac = ensure();
  if (!ac || muted) return;
  const len = Math.floor(ac.sampleRate * 0.18);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1800;
  const env = ac.createGain();
  env.gain.value = 0.12;
  src.connect(filter).connect(env).connect(ac.destination);
  src.start();
}
