// Gentle Web Audio Singing Bowl Chimes + Hands-Free Voice Coaching (Web Speech API)

let audioCtx = null;

function ensureCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  ensureCtx();
  // Prime speech synthesis gently on iOS user gesture
  if ('speechSynthesis' in window) {
    try {
      const prime = new SpeechSynthesisUtterance('');
      prime.volume = 0;
      window.speechSynthesis.speak(prime);
    } catch (_) {}
  }
}

export function playChime(type = 'start', enabled = true) {
  if (!enabled) return;
  const ctx = ensureCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const patterns = {
    start: [{ f: 432, d: 1.4, g: 0.16 }, { f: 648, d: 1.0, g: 0.06 }],
    switch: [{ f: 528, d: 0.9, g: 0.14 }],
    tick: [{ f: 660, d: 0.16, g: 0.05 }],
    transition: [{ f: 396, d: 1.1, g: 0.12 }, { f: 594, d: 0.8, g: 0.05 }],
    complete: [
      { f: 432, d: 1.6, g: 0.14 },
      { f: 540, d: 1.5, g: 0.1 },
      { f: 648, d: 1.9, g: 0.1 },
    ],
  };

  const notes = patterns[type] || patterns.start;
  notes.forEach((n, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(n.f, now + idx * 0.09);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
    gain.gain.exponentialRampToValueAtTime(n.g, now + idx * 0.09 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + n.d);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.09);
    osc.stop(now + idx * 0.09 + n.d + 0.05);
  });
}

let preferredVoice = null;

function loadVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer warm natural Apple English voices when available on iPhone
  const names = ['Samantha', 'Karen', 'Moira', 'Tessa', 'Ava', 'Allison', 'Serena', 'Google UK English Female'];
  for (const name of names) {
    const found = voices.find((v) => v.name.includes(name));
    if (found) return found;
  }
  return voices.find((v) => v.lang && v.lang.startsWith('en')) || voices[0];
}

export function speak(text, enabled = true, interrupt = true) {
  if (!enabled || !text || !('speechSynthesis' in window)) return;
  try {
    if (interrupt) window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    if (!preferredVoice) preferredVoice = loadVoice();
    if (preferredVoice) utter.voice = preferredVoice;
    utter.rate = 0.94;
    utter.pitch = 1.0;
    utter.volume = 0.95;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

export function stopSpeech() {
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
}

// Wake Lock to keep iPhone 15 Pro Max screen awake during hands-free flow
let wakeLock = null;

export async function acquireWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => {
        wakeLock = null;
      });
    }
  } catch (_) {}
}

export async function releaseWakeLock() {
  try {
    if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (_) {}
}
