// input.js — mouse and keyboard, and hotspot hit-testing. The mouse is the
// main control: hovering a hotspot shows a glowing outline and a label, and
// the cursor turns into a pointer. Number keys 1-5 jump to hotspots, Tab
// cycles them, Space or Esc closes dialogue, Enter restarts after a win.

import { HOTSPOTS } from './scene.js';

export function hotspotAt(x, y) {
  for (const hs of HOTSPOTS) {
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
  }
  return null;
}

export function toStage(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = 1280 / rect.width;
  const scaleY = 720 / rect.height;
  return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
}

export function installInput(canvas, handlers) {
  canvas.addEventListener('mousemove', (event) => {
    const p = toStage(canvas, event.clientX, event.clientY);
    handlers.onHover(p.x, p.y);
  });
  canvas.addEventListener('mouseleave', () => handlers.onHover(-1, -1));
  canvas.addEventListener('click', (event) => {
    const p = toStage(canvas, event.clientX, event.clientY);
    handlers.onClick(p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') handlers.onEscape();
    else if (event.key === ' ' || event.key === 'Enter') handlers.onAdvance(event.key);
    else if (event.key === 'Tab') { event.preventDefault(); handlers.onTab(); }
    else if (/^[1-5]$/.test(event.key)) handlers.onHotkey(Number(event.key) - 1);
  });
}
