// inventory.js — the inventory strip along the bottom of the screen. Items
// are drawn in code; click one to arm it, then click a hotspot to use it on.

import { paintItemIcon } from './scene.js';

export const STRIP = { x: 0, y: 640, w: 1280, h: 80 };
export const SLOT = 64;

export function slotRect(index) {
  return { x: 90 + index * (SLOT + 12), y: STRIP.y + 8, w: SLOT, h: SLOT };
}

export function drawInventory(ctx, state, time) {
  ctx.fillStyle = '#14102a';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#e8c96a';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 2);
  ctx.fillStyle = '#d8cfae';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('PACK', 24, STRIP.y + 46);
  state.inventory.forEach((item, i) => {
    const r = slotRect(i);
    const armed = state.selected === item.id;
    ctx.fillStyle = armed ? '#3a2c44' : '#241d3a';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = armed ? '#ffd970' : '#6b5a72';
    ctx.lineWidth = armed ? 3 : 1;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.save();
    ctx.translate(r.x + 10, r.y + 14);
    paintItemIcon(ctx, item.id, 0, 0, time);
    ctx.restore();
    ctx.fillStyle = '#d8cfae';
    ctx.font = '11px Georgia, serif';
    ctx.fillText(item.name, r.x + 4, r.y + r.h - 6);
  });
  // Hint line on the right of the strip.
  ctx.fillStyle = '#a89a7a';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selected
    ? `Using ${state.inventory.find((i) => i.id === state.selected)?.name ?? ''} — click something, or click it again to put it away.`
    : 'Click an object to use it. Talk to Maren first if you are lost.';
  ctx.fillText(hint, 1256, STRIP.y + 44);
  ctx.textAlign = 'left';
}

export function itemAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return state.inventory[i];
  }
  return null;
}
