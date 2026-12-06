// scene.js — paints the whole cliff at dusk: sky, sea, lighthouse, cottage,
// rowboat, workbench and Maren. Everything is drawn in code; there are no
// image files. The canvas is a fixed 1280x720 stage, scaled to the window.

export const STAGE_W = 1280;
export const STAGE_H = 720;

// Hotspot rectangles in stage coordinates, shared with input.js.
export const HOTSPOTS = [
  { id: 'maren', label: 'Maren, the keeper', x: 288, y: 428, w: 96, h: 182 },
  { id: 'lamp', label: 'The great lamp', x: 936, y: 96, w: 132, h: 118 },
  { id: 'oilcan', label: 'Oil can', x: 496, y: 516, w: 88, h: 66 },
  { id: 'flint', label: 'Flint stone', x: 88, y: 588, w: 148, h: 62 },
  { id: 'door', label: 'Cottage door', x: 246, y: 478, w: 62, h: 122 },
];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function star(ctx, x, y, r, twinkle) {
  ctx.globalAlpha = 0.35 + 0.45 * twinkle;
  ctx.fillStyle = '#fff8e0';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

const STARS = [
  [60, 60, 1.6], [150, 110, 1.1], [240, 50, 1.4], [330, 130, 1.0], [430, 70, 1.5],
  [520, 40, 1.0], [620, 100, 1.3], [700, 55, 1.1], [790, 120, 1.4], [880, 60, 1.0],
  [1200, 90, 1.3], [1150, 160, 1.0], [90, 200, 1.0], [380, 200, 1.2], [560, 170, 1.0],
];

function paintSky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, '#141a3d');
  g.addColorStop(0.55, '#3a2b5c');
  g.addColorStop(0.85, '#c65f3c');
  g.addColorStop(1, '#e8905a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 442);
  for (let i = 0; i < STARS.length; i++) {
    const s = STARS[i];
    star(ctx, s[0], s[1], s[2], 0.5 + 0.5 * Math.sin(time / 700 + i * 1.7));
  }
  // Low moon, pale and watching.
  ctx.fillStyle = '#f7ecd0';
  ctx.beginPath();
  ctx.arc(1120, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9ae';
  ctx.beginPath();
  ctx.arc(1108, 100, 7, 0, Math.PI * 2);
  ctx.arc(1132, 120, 5, 0, Math.PI * 2);
  ctx.fill();
  // Thin clouds catching the last light.
  ctx.fillStyle = 'rgba(232, 144, 90, 0.35)';
  ctx.beginPath();
  ctx.ellipse(300, 150, 150, 14, 0, 0, Math.PI * 2);
  ctx.ellipse(700, 210, 190, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintSea(ctx, time) {
  const g = ctx.createLinearGradient(0, 440, 0, 640);
  g.addColorStop(0, '#e8905a');
  g.addColorStop(0.25, '#4a4a72');
  g.addColorStop(1, '#1c2340');
  ctx.fillStyle = g;
  ctx.fillRect(0, 440, 1280, 200);
  // Moon road on the water.
  ctx.fillStyle = 'rgba(247, 236, 208, 0.25)';
  for (let i = 0; i < 5; i++) {
    const w = 90 - i * 12;
    ctx.fillRect(1120 - w / 2, 452 + i * 26, w, 6);
  }
  // Slow wave lines.
  ctx.strokeStyle = 'rgba(220, 225, 255, 0.28)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 480 + row * 34;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 16) {
      const yy = y + Math.sin(x / 90 + time / 900 + row * 2) * 4;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // A small fishing boat far out, heading home.
  ctx.fillStyle = '#0f1430';
  ctx.beginPath();
  ctx.moveTo(760, 500);
  ctx.lineTo(820, 500);
  ctx.lineTo(800, 516);
  ctx.lineTo(778, 516);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(788, 470, 4, 30);
  ctx.beginPath();
  ctx.moveTo(792, 472);
  ctx.lineTo(792, 496);
  ctx.lineTo(816, 496);
  ctx.closePath();
  ctx.fill();
}

function paintCliff(ctx) {
  ctx.fillStyle = '#2c2438';
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(0, 560);
  ctx.quadraticCurveTo(180, 520, 380, 560);
  ctx.quadraticCurveTo(620, 600, 900, 580);
  ctx.quadraticCurveTo(1120, 566, 1280, 600);
  ctx.lineTo(1280, 640);
  ctx.closePath();
  ctx.fill();
  // Grass tufts and stones on the cliff top.
  ctx.strokeStyle = '#4a3f5e';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const x = 40 + i * 88;
    const y = 566 + ((i * 37) % 22);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 10);
    ctx.moveTo(x + 3, y);
    ctx.lineTo(x + 6, y - 12);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a3049';
  ctx.beginPath();
  ctx.ellipse(700, 620, 26, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(150, 628, 20, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Worn path from the cottage to the lighthouse.
  ctx.strokeStyle = '#6b5a72';
  ctx.lineWidth = 16;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(330, 606);
  ctx.quadraticCurveTo(620, 626, 960, 612);
  ctx.stroke();
  ctx.setLineDash([]);
}

function paintCottage(ctx, time) {
  // Stone walls, slate roof, warm window.
  ctx.fillStyle = '#5d4a63';
  ctx.fillRect(180, 470, 240, 132);
  ctx.fillStyle = '#3a2c44';
  ctx.beginPath();
  ctx.moveTo(168, 472);
  ctx.lineTo(300, 400);
  ctx.lineTo(432, 472);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c2233';
  ctx.fillRect(386, 420, 22, 52);
  // Door.
  ctx.fillStyle = '#6e4a2f';
  ctx.fillRect(246, 478, 62, 122);
  ctx.fillStyle = '#54371f';
  ctx.fillRect(246, 478, 62, 10);
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath();
  ctx.arc(300, 540, 4, 0, Math.PI * 2);
  ctx.fill();
  // Window, warm against the dusk.
  const flicker = 0.85 + 0.15 * Math.sin(time / 240);
  ctx.fillStyle = `rgba(255, 196, 90, ${flicker})`;
  ctx.fillRect(340, 500, 52, 52);
  ctx.strokeStyle = '#3a2c44';
  ctx.lineWidth = 4;
  ctx.strokeRect(340, 500, 52, 52);
  ctx.beginPath();
  ctx.moveTo(366, 500);
  ctx.lineTo(366, 552);
  ctx.moveTo(340, 526);
  ctx.lineTo(392, 526);
  ctx.stroke();
  // Chimney smoke curling up.
  ctx.fillStyle = 'rgba(200, 200, 220, 0.35)';
  for (let i = 0; i < 3; i++) {
    const y = 400 - i * 22 - ((time / 60) % 22);
    ctx.beginPath();
    ctx.arc(398 + Math.sin(time / 800 + i) * 6, y, 9 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintWorkbench(ctx, state) {
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(480, 566, 160, 12);
  ctx.fillRect(492, 578, 10, 44);
  ctx.fillRect(618, 578, 10, 44);
  ctx.fillStyle = '#5d452e';
  ctx.fillRect(492, 540, 40, 26);
  ctx.fillStyle = '#7a5a38';
  ctx.fillRect(560, 548, 60, 18);
  if (!state.hasOil) paintOilCan(ctx, 520, 520);
}

function paintRowboat(ctx, state) {
  ctx.fillStyle = '#6e3b2a';
  ctx.beginPath();
  ctx.moveTo(70, 600);
  ctx.lineTo(250, 600);
  ctx.lineTo(228, 648);
  ctx.lineTo(96, 648);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#54301f';
  ctx.fillRect(78, 596, 164, 8);
  ctx.fillStyle = '#8a4f33';
  ctx.fillRect(120, 606, 80, 8);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(150, 570, 6, 40);
  ctx.save();
  ctx.translate(153, 570);
  ctx.rotate(0.5);
  ctx.fillRect(-4, -34, 8, 36);
  ctx.fill();
  ctx.restore();
  if (!state.hasFlint) {
    ctx.fillStyle = '#9aa0a8';
    ctx.beginPath();
    ctx.moveTo(196, 592);
    ctx.lineTo(214, 584);
    ctx.lineTo(226, 596);
    ctx.lineTo(208, 602);
    ctx.closePath();
    ctx.fill();
  }
}

// The keeper herself: grey bun, shawl, long skirt, a small lantern in hand.
function paintMaren(ctx, state, time) {
  const x = 336;
  const feet = 610;
  const sway = Math.sin(time / 1200) * 1.5;
  // Skirt and shawl.
  ctx.fillStyle = '#5e3a5e';
  ctx.beginPath();
  ctx.moveTo(x - 26, feet);
  ctx.quadraticCurveTo(x - 30, feet - 80, x - 12, feet - 104);
  ctx.lineTo(x + 12, feet - 104);
  ctx.quadraticCurveTo(x + 30, feet - 80, x + 26, feet);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4a6e';
  ctx.beginPath();
  ctx.moveTo(x - 20, feet - 96);
  ctx.quadraticCurveTo(x - 26, feet - 130, x, feet - 138);
  ctx.quadraticCurveTo(x + 26, feet - 130, x + 20, feet - 96);
  ctx.closePath();
  ctx.fill();
  // Head, bun and face.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x + sway, feet - 152, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8c0c8';
  ctx.beginPath();
  ctx.arc(x + sway, feet - 164, 14, Math.PI, 0);
  ctx.arc(x + sway - 2, feet - 172, 7, 0, Math.PI * 2);
  ctx.fill();
  // Arm holding her lantern out toward you.
  ctx.strokeStyle = '#7a4a6e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 12, feet - 118);
  ctx.lineTo(x + 38, feet - 96);
  ctx.stroke();
  paintHandLantern(ctx, x + 44, feet - 92, time);
  // A soft glow around her lantern.
  const glow = ctx.createRadialGradient(x + 44, feet - 92, 4, x + 44, feet - 92, 60);
  glow.addColorStop(0, 'rgba(255, 200, 100, 0.35)');
  glow.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + 44, feet - 92, 60, 0, Math.PI * 2);
  ctx.fill();
}

function paintLighthouse(ctx, state, time) {
  // Tower: whitewashed stone with two red bands, on the high rock.
  ctx.fillStyle = '#3a2c44';
  ctx.beginPath();
  ctx.moveTo(930, 640);
  ctx.lineTo(1090, 640);
  ctx.lineTo(1070, 560);
  ctx.lineTo(950, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e0d0';
  ctx.beginPath();
  ctx.moveTo(956, 560);
  ctx.lineTo(1064, 560);
  ctx.lineTo(1050, 210);
  ctx.lineTo(970, 210);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b83a2e';
  ctx.beginPath();
  ctx.moveTo(962, 480);
  ctx.lineTo(1058, 480);
  ctx.lineTo(1054, 420);
  ctx.lineTo(966, 420);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(968, 320);
  ctx.lineTo(1052, 320);
  ctx.lineTo(1048, 268);
  ctx.lineTo(972, 268);
  ctx.closePath();
  ctx.fill();
  // Gallery rail and lamp room.
  ctx.fillStyle = '#2c2233';
  ctx.fillRect(946, 196, 128, 16);
  ctx.fillStyle = state.lampLit ? '#ffd970' : '#20263a';
  ctx.fillRect(962, 128, 96, 68);
  ctx.strokeStyle = '#2c2233';
  ctx.lineWidth = 5;
  ctx.strokeRect(962, 128, 96, 68);
  ctx.beginPath();
  ctx.moveTo(975, 128);
  ctx.lineTo(975, 196);
  ctx.moveTo(1010, 128);
  ctx.lineTo(1010, 196);
  ctx.moveTo(1045, 128);
  ctx.lineTo(1045, 196);
  ctx.stroke();
  // Roof cap.
  ctx.fillStyle = '#b83a2e';
  ctx.beginPath();
  ctx.moveTo(952, 128);
  ctx.lineTo(1010, 92);
  ctx.lineTo(1068, 128);
  ctx.closePath();
  ctx.fill();
  // The beam, once the lamp is lit: a slow sweep across the sea.
  if (state.lampLit) {
    const angle = Math.sin(time / 2400) * 0.5;
    ctx.save();
    ctx.translate(1010, 162);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 700, 0);
    beam.addColorStop(0, 'rgba(255, 220, 130, 0.5)');
    beam.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(700, -90);
    ctx.lineTo(700, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const halo = ctx.createRadialGradient(1010, 162, 6, 1010, 162, 130);
    halo.addColorStop(0, 'rgba(255, 220, 130, 0.55)');
    halo.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(1010, 162, 130, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintHotspotGlow(ctx, hover, time) {
  if (!hover) return;
  const hs = HOTSPOTS.find((h) => h.id === hover);
  if (!hs) return;
  const pulse = 0.45 + 0.2 * Math.sin(time / 300);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 220, 130, ${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  roundRect(ctx, hs.x - 4, hs.y - 4, hs.w + 8, hs.h + 8, 12);
  ctx.stroke();
  ctx.restore();
}

// Small pulsing gold sparks above the things you can use, so a player —
// and a screenshot — can see at a glance what answers back. A hotspot
// whose item is already taken stops sparkling.
function paintHotspotMarkers(ctx, state, time) {
  const alpha = 0.55 + 0.35 * Math.sin(time / 450);
  ctx.save();
  ctx.fillStyle = `rgba(255, 215, 110, ${alpha})`;
  for (const hs of HOTSPOTS) {
    if (hs.id === 'oilcan' && state.hasOil) continue;
    if (hs.id === 'flint' && state.hasFlint) continue;
    const cx = hs.x + hs.w / 2;
    const cy = hs.y - 12;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx + 5, cy);
    ctx.lineTo(cx, cy + 8);
    ctx.lineTo(cx - 5, cy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function paintScene(ctx, state, hover, time) {
  paintSky(ctx, time);
  paintSea(ctx, time);
  paintCliff(ctx);
  paintCottage(ctx, time);
  paintWorkbench(ctx, state);
  paintRowboat(ctx, state);
  paintMaren(ctx, state, time);
  paintLighthouse(ctx, state, time);
  paintHotspotMarkers(ctx, state, time);
  paintHotspotGlow(ctx, hover, time);
}

// ---- inventory icons, drawn small for the strip ----

export function paintOilCan(ctx, x, y) {
  ctx.fillStyle = '#c8a03a';
  ctx.fillRect(x, y + 14, 34, 26);
  ctx.fillStyle = '#a8842c';
  ctx.fillRect(x, y + 6, 14, 10);
  ctx.strokeStyle = '#8a6d22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 18);
  ctx.lineTo(x + 44, y + 6);
  ctx.stroke();
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath();
  ctx.arc(x + 17, y + 27, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function paintFlint(ctx, x, y) {
  ctx.fillStyle = '#9aa0a8';
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 30);
  ctx.lineTo(x + 18, y + 4);
  ctx.lineTo(x + 38, y + 14);
  ctx.lineTo(x + 30, y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c8ccd2';
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 4);
  ctx.lineTo(x + 38, y + 14);
  ctx.lineTo(x + 24, y + 18);
  ctx.closePath();
  ctx.fill();
}

export function paintHandLantern(ctx, x, y, time) {
  const flicker = 0.8 + 0.2 * Math.sin(time / 180);
  ctx.strokeStyle = '#3a2c44';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 4, 10, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#2c2233';
  ctx.fillRect(x - 12, y, 24, 26);
  ctx.fillStyle = `rgba(255, 200, 100, ${flicker})`;
  ctx.fillRect(x - 8, y + 4, 16, 18);
  ctx.fillStyle = '#2c2233';
  ctx.fillRect(x - 13, y + 26, 26, 4);
}

export function paintLetter(ctx, x, y) {
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(x, y + 8, 38, 26);
  ctx.strokeStyle = '#b8a888';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y + 8, 38, 26);
  ctx.beginPath();
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x + 19, y + 24);
  ctx.lineTo(x + 38, y + 8);
  ctx.stroke();
  ctx.fillStyle = '#b83a2e';
  ctx.beginPath();
  ctx.arc(x + 19, y + 24, 5, 0, Math.PI * 2);
  ctx.fill();
}

export function paintItemIcon(ctx, id, x, y, time) {
  if (id === 'oil') paintOilCan(ctx, x, y);
  else if (id === 'flint') paintFlint(ctx, x, y);
  else if (id === 'lantern') paintHandLantern(ctx, x, y, time);
  else if (id === 'letter') paintLetter(ctx, x, y);
}
