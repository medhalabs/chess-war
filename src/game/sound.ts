'use client';
// All sounds are made in the browser, so there are no audio files to download or license.
let ctx: AudioContext | null = null;
let enabled = true;
export const setSoundEnabled = (on: boolean) => { enabled = on; };

function ac(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, at = 0, slideTo?: number) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}

function noise(dur: number, gain: number, at = 0, lowpass = 1800) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + at, buf = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = 'lowpass'; f.frequency.value = lowpass; g.gain.value = gain;
  s.connect(f).connect(g).connect(a.destination); s.start(t);
}

export const sfx = {
  move: () => { tone(180, 0.08, 'triangle', 0.25); noise(0.05, 0.15, 0, 900); },
  enemyMove: () => { tone(120, 0.1, 'triangle', 0.22); noise(0.05, 0.12, 0, 700); },
  capture: (streak: number) => {
    noise(0.22, 0.55, 0.12, 2600);
    tone(90 + streak * 12, 0.3, 'sine', 0.6, 0.12, 40);
    if (streak >= 2) tone(330 + streak * 55, 0.18, 'square', 0.08, 0.16);
  },
  hit: () => { noise(0.3, 0.45, 0.1, 900); tone(70, 0.35, 'sine', 0.5, 0.1, 35); },
  check: () => { tone(660, 0.09, 'square', 0.1); tone(880, 0.12, 'square', 0.1, 0.09); },
  win: () => [262, 330, 392, 523].forEach((f, i) => { tone(f, 0.35, 'sawtooth', 0.12, i * 0.11); tone(f / 2, 0.35, 'triangle', 0.2, i * 0.11); }),
  lose: () => [330, 294, 247, 196].forEach((f, i) => tone(f, 0.35, 'triangle', 0.18, i * 0.16)),
  click: () => tone(520, 0.04, 'triangle', 0.1),
};
