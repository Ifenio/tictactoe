// Tiny WebAudio sound effects, no audio files needed.
let soundEnabled = true;
let audioCtx = null;

function setSoundEnabled(enabled) {
  soundEnabled = enabled;
}

function playTone(frequency, duration) {
  if (!soundEnabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    oscillator.connect(gain).connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (e) { /* audio unavailable, stay silent */ }
}

function playMoveSound() { playTone(440, 0.08); }
function playWinSound() { playTone(660, 0.15); setTimeout(() => playTone(880, 0.2), 120); }
function playDrawSound() { playTone(330, 0.2); }
