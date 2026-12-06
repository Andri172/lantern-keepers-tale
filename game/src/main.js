// main.js — the game loop and the wiring. One canvas, one state object from
// puzzles.js, painted by scene.js, with dialogue.js and inventory.js drawing
// their own panels. ?shot= jumps straight to a state for screenshots:
//   ?shot=start  — mid-game, oil and flint already in the pack, Maren talking
//   ?shot=talk   — the lamp oiled, Maren urging you to strike the flint
//   ?shot=win    — the lamp lit, the win screen up
// window.__shotReady is set once the first frame is painted, so a screenshot
// tool knows the scene is ready.

import { paintScene, HOTSPOTS, STAGE_W, STAGE_H } from './scene.js';
import { drawDialogue, drawToast } from './dialogue.js';
import { drawInventory, itemAt } from './inventory.js';
import { freshState, clickHotspot, useItemOn, marenLine } from './puzzles.js';
import { hotspotAt, installInput } from './input.js';
import { playSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = freshState();
let hoverId = null;
let hoverLabel = '';
let tabIndex = -1;
let shotReady = false;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = STAGE_W * dpr;
  canvas.height = STAGE_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function applyShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot === 'start') {
    // Cover state: the pack already holds the oil and the flint, and Maren
    // is mid-sentence, so the first screenshot shows the scene, the
    // character, the hotspots, a dialogue line and two (here four) objects.
    state.hasOil = true;
    state.hasFlint = true;
    state.metMaren = true;
    state.inventory.push({ id: 'oil', name: 'Oil Can', hint: 'Lamp oil, heavy and full' });
    state.inventory.push({ id: 'flint', name: 'Flint Stone', hint: 'A sharp grey flint' });
    state.dialogue = { speaker: 'Maren, the keeper', text: marenLine(state) };
  } else if (shot === 'talk') {
    state.hasOil = true;
    state.lampOiled = true;
    state.metMaren = true;
    state.inventory.push({ id: 'flint', name: 'Flint Stone', hint: 'A sharp grey flint' });
    state.dialogue = { speaker: 'Maren, the keeper', text: marenLine(state) };
  } else if (shot === 'win') {
    state.hasOil = true;
    state.hasFlint = true;
    state.lampOiled = true;
    state.lampLit = true;
    state.won = true;
    state.metMaren = true;
    state.dialogue = { speaker: 'Maren, the keeper', text: marenLine(state) };
  }
}

function drawHoverLabel() {
  if (!hoverLabel) return;
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(hoverLabel).width + 24;
  const x = Math.min(Math.max(hoverLabelX - w / 2, 8), 1280 - w - 8);
  const y = Math.max(hoverLabelY - 44, 8);
  ctx.fillStyle = 'rgba(16, 14, 34, 0.9)';
  ctx.fillRect(x, y, w, 30);
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, 30);
  ctx.fillStyle = '#ffd970';
  ctx.fillText(hoverLabel, x + 12, y + 20);
}

let hoverLabelX = 0;
let hoverLabelY = 0;

function drawWinScreen() {
  ctx.fillStyle = 'rgba(10, 10, 28, 0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#ffd970';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The light is back!', 640, 300);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '24px Georgia, serif';
  ctx.fillText('You lit the great lamp. The ships will find their way home.', 640, 350);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#d8cfae';
  ctx.fillText('Click or press Enter to play again.', 640, 400);
  ctx.textAlign = 'left';
}

function frame(time) {
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);
  paintScene(ctx, state, hoverId, time);
  drawDialogue(ctx, state);
  drawToast(ctx, state);
  drawInventory(ctx, state, time);
  if (hoverId) drawHoverLabel();
  if (state.won) drawWinScreen();
  if (!shotReady) {
    shotReady = true;
    window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}

function announce(text) {
  statusEl.textContent = text;
}

function handleClick(x, y) {
  if (state.won) {
    restart();
    return;
  }
  if (state.dialogue) {
    state.dialogue = null;
    playSound('click');
    return;
  }
  const item = itemAt(state, x, y);
  if (item) {
    state.selected = state.selected === item.id ? null : item.id;
    playSound('click');
    return;
  }
  const hs = hotspotAt(x, y);
  if (!hs) return;
  let sound;
  if (state.selected && hs.id !== 'oilcan' && hs.id !== 'flint') {
    // An armed item is used on the hotspot.
    sound = useItemOn(state, state.selected, hs.id);
  } else {
    // A pickup hotspot always picks the item up, even with an item armed:
    // arming the flint must never stop you taking the oil can.
    if ((hs.id === 'oilcan' || hs.id === 'flint') && state.selected) state.selected = null;
    sound = clickHotspot(state, hs.id);
  }
  playSound(sound);
  announce(state.dialogue ? state.dialogue.text : `${hs.label}.`);
}

function restart() {
  const fresh = freshState();
  Object.assign(state, fresh);
  hoverId = null;
  hoverLabel = '';
  // Greet the player again, as at first load — a fresh game should open
  // with Maren's line, not with silence.
  state.dialogue = { speaker: 'Maren, the keeper', text: marenLine(state) };
  playSound('click');
}

installInput(canvas, {
  onHover(x, y) {
    const hs = hotspotAt(x, y);
    hoverId = hs ? hs.id : null;
    hoverLabel = hs ? hs.label : '';
    hoverLabelX = x;
    hoverLabelY = y;
    canvas.style.cursor = hs ? 'pointer' : 'default';
    const item = hs ? null : itemAt(state, x, y);
    if (item) canvas.style.cursor = 'pointer';
  },
  onClick(x, y) { handleClick(x, y); },
  onEscape() {
    if (state.dialogue) state.dialogue = null;
    else state.selected = null;
  },
  onAdvance(key) {
    if (state.won && key === 'Enter') { restart(); return; }
    if (state.dialogue) state.dialogue = null;
  },
  onTab() {
    tabIndex = (tabIndex + 1) % HOTSPOTS.length;
    const hs = HOTSPOTS[tabIndex];
    hoverId = hs.id;
    hoverLabel = hs.label;
    hoverLabelX = hs.x + hs.w / 2;
    hoverLabelY = hs.y + hs.h / 2;
    announce(`${hs.label}. Press Enter to use it.`);
  },
  onHotkey(index) {
    const hs = HOTSPOTS[index];
    if (!hs) return;
    hoverId = hs.id;
    hoverLabel = hs.label;
    hoverLabelX = hs.x + hs.w / 2;
    hoverLabelY = hs.y + hs.h / 2;
    handleClick(hs.x + hs.w / 2, hs.y + hs.h / 2);
  },
});

resize();
window.addEventListener('resize', resize);
applyShot();
state.dialogue = state.dialogue || { speaker: 'Maren, the keeper', text: marenLine(state) };
// Test hook only: lets a headless playtest read the live state. It changes
// nothing about how the game plays.
window.__game = { state, restart, HOTSPOTS };
requestAnimationFrame(frame);
