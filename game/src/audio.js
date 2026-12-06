// audio.js — tiny sounds made in code with WebAudio. No audio files, no
// network. The context is created on the first click, so nothing plays
// before the player has touched the game.

let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function blip(freq, at, dur, type, vol) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ac.currentTime + at);
  gain.gain.linearRampToValueAtTime(vol, ac.currentTime + at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export function playSound(kind) {
  try {
    if (kind === 'click') blip(660, 0, 0.07, 'sine', 0.12);
    else if (kind === 'pickup') { blip(523, 0, 0.1, 'sine', 0.15); blip(784, 0.09, 0.14, 'sine', 0.15); }
    else if (kind === 'talk') { blip(392, 0, 0.09, 'triangle', 0.12); blip(494, 0.08, 0.09, 'triangle', 0.1); }
    else if (kind === 'use') { blip(330, 0, 0.12, 'triangle', 0.14); blip(440, 0.1, 0.16, 'triangle', 0.14); }
    else if (kind === 'fail') blip(180, 0, 0.16, 'sawtooth', 0.06);
    else if (kind === 'win') {
      [523, 659, 784, 1047].forEach((f, i) => blip(f, i * 0.13, 0.3, 'sine', 0.16));
    }
  } catch {
    // Sound is garnish; a game that cannot beep must still play.
  }
}
