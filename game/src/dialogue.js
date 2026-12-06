// dialogue.js — the dialogue box. It sits as a banner across the top of the
// sky, so the scene below — Maren, the cottage, the bench, the boat — stays
// fully visible while someone is talking. One line at a time; click anywhere
// or press Space to close.

export const DIALOGUE_BOX = { x: 90, y: 12, w: 800, h: 96 };

export function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const box = DIALOGUE_BOX;
  ctx.fillStyle = 'rgba(16, 14, 34, 0.92)';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 17px Georgia, serif';
  const speaker = state.dialogue.speaker || 'You';
  ctx.fillText(speaker, box.x + 22, box.y + 30);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, state.dialogue.text, box.x + 22, box.y + 60, box.w - 44, 26);
  ctx.fillStyle = '#a89a7a';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('click to continue', box.x + box.w - 130, box.y + box.h - 12);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

export function drawToast(ctx, state) {
  if (!state.toast) return;
  ctx.fillStyle = 'rgba(16, 14, 34, 0.8)';
  const w = ctx.measureText(state.toast).width + 36;
  ctx.fillRect((1280 - w) / 2, 606, w, 30);
  ctx.fillStyle = '#d8cfae';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.toast, 640, 626);
  ctx.textAlign = 'left';
}
