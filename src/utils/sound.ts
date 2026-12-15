let audioCtx: AudioContext | null = null;
let isMuted = false;

export function setMuted(muted: boolean) {
  isMuted = muted;
}

export function getMuted(): boolean {
  return isMuted;
}

function getCtx(): AudioContext | null {
  if (isMuted || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainVal = 0.14,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick() {
  playTone(540, 0.08, 'triangle', 0.12, 0, 720);
}

export function playLetterPop(pitchOffset = 0) {
  const base = 460 + Math.min(pitchOffset, 10) * 32;
  playTone(base, 0.1, 'sine', 0.14, 0, base * 1.28);
}

export function playBackspace() {
  playTone(360, 0.09, 'triangle', 0.11, 0, 220);
}

export function playHint() {
  playTone(660, 0.12, 'sine', 0.12, 0);
  playTone(880, 0.18, 'sine', 0.12, 0.09);
}

export function playPoofHit() {
  playTone(220, 0.14, 'square', 0.11, 0, 90);
  playTone(523.25, 0.12, 'triangle', 0.14, 0.05);
  playTone(659.25, 0.14, 'triangle', 0.14, 0.12);
  playTone(783.99, 0.22, 'sine', 0.15, 0.19);
}

export function playSuperHit() {
  playTone(180, 0.24, 'sawtooth', 0.13, 0, 65);
  playTone(392.0, 0.12, 'square', 0.11, 0.03, 523.25);
  playTone(587.33, 0.16, 'triangle', 0.16, 0.11, 880);
  playTone(1046.5, 0.28, 'sine', 0.16, 0.2, 1318.5);
}

export function playClashParry() {
  playTone(980, 0.09, 'triangle', 0.15, 0, 1480);
  playTone(660, 0.14, 'square', 0.1, 0.05, 880);
  playTone(1320, 0.2, 'sine', 0.13, 0.09, 980);
}

export function playBotWarning() {
  playTone(440, 0.08, 'triangle', 0.08, 0, 560);
  playTone(560, 0.09, 'triangle', 0.08, 0.09, 680);
}

export function playWrongBoing() {
  playTone(270, 0.18, 'sawtooth', 0.09, 0, 150);
  playTone(190, 0.22, 'triangle', 0.11, 0.12, 120);
}

export function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.15, i * 0.11));
}

export function speakWord(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = 0.88;
  u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}
