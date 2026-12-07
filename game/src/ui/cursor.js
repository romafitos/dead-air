// The cursor says what will answer before you click: an eye to look, a hand to use, a speech
// bubble to talk, an arrow to leave, or the held item itself, with the hotspot named beside it.

import { FONT, fillRound, line, text } from '../art/draw.js';
import { drawItemIcon } from '../art/items.js';

function eye(ctx, x, y) {
  ctx.beginPath();
  ctx.ellipse(x, y, 13, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#fbf1dc';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#1b1630';
  ctx.fill();
}

function hand(ctx, x, y) {
  ctx.fillStyle = '#ffc861';
  fillRound(ctx, x - 8, y - 4, 17, 15, 5, '#ffc861');
  for (let i = 0; i < 4; i++) fillRound(ctx, x - 8 + i * 4.4, y - 14 + (i === 0 ? 6 : 0), 3.8, 12, 2, '#ffc861');
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x - 8, y - 4, 17, 15);
}

function bubble(ctx, x, y) {
  fillRound(ctx, x - 13, y - 11, 26, 18, 8, '#8fd0ff');
  ctx.beginPath();
  ctx.moveTo(x - 4, y + 6);
  ctx.lineTo(x - 9, y + 13);
  ctx.lineTo(x + 3, y + 6);
  ctx.fill();
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(x + i * 7, y - 2, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#1b1630';
    ctx.fill();
    ctx.fillStyle = '#8fd0ff';
  }
}

function exitArrow(ctx, x, y, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(dir);
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-2, -12);
  ctx.lineTo(-2, -5);
  ctx.lineTo(-14, -5);
  ctx.lineTo(-14, 5);
  ctx.lineTo(-2, 5);
  ctx.lineTo(-2, 12);
  ctx.closePath();
  ctx.fillStyle = '#3fd0c0';
  ctx.fill();
  ctx.restore();
}

function crosshair(ctx, x, y) {
  line(ctx, x - 9, y, x - 3, y, '#fbf1dc', 2);
  line(ctx, x + 3, y, x + 9, y, '#fbf1dc', 2);
  line(ctx, x, y - 9, x, y - 3, '#fbf1dc', 2);
  line(ctx, x, y + 3, x, y + 9, '#fbf1dc', 2);
}

function lock(ctx, x, y) {
  ctx.strokeStyle = '#ffc861';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 4, 7, Math.PI, 0);
  ctx.stroke();
  fillRound(ctx, x - 11, y - 4, 22, 17, 4, '#ffc861');
  ctx.beginPath();
  ctx.arc(x, y + 3, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#1b1630';
  ctx.fill();
  line(ctx, x, y + 5, x, y + 9, '#1b1630', 2);
}

/**
 * kind: 'walk' | 'look' | 'use' | 'talk' | 'exit' | 'item' | 'locked'.
 * label: the hotspot's verb line, e.g. "Talk to Rudy" or "Use fuse on fuse box".
 */
export function drawCursor(ctx, x, y, kind, label, held, exitDir = 0) {
  if (kind === 'item' && held) {
    ctx.save();
    ctx.translate(x - 22, y - 22);
    ctx.scale(0.62, 0.62);
    drawItemIcon(ctx, held, 0, 0, 70);
    ctx.restore();
  } else if (kind === 'look') eye(ctx, x, y);
  else if (kind === 'use') hand(ctx, x, y);
  else if (kind === 'talk') bubble(ctx, x, y);
  else if (kind === 'exit') exitArrow(ctx, x, y, exitDir);
  else if (kind === 'locked') lock(ctx, x, y);
  else crosshair(ctx, x, y);
  if (label) {
    ctx.font = `bold 19px ${FONT.sans}`;
    const w = ctx.measureText(label).width + 22;
    const lx = Math.min(1270 - w, Math.max(10, x - w / 2));
    const ly = y < 90 ? y + 30 : y - 50;
    fillRound(ctx, lx, ly, w, 30, 8, 'rgba(14, 10, 22, 0.88)');
    text(ctx, label, lx + 11, ly + 21, { size: 19, color: kind === 'exit' ? '#3fd0c0' : '#ffe2a8', weight: 'bold', font: FONT.sans });
  }
}
