// The bottom strip: room name and night clock on the left, the inventory in the middle, the
// ON AIR lamp and the hint / save / load buttons on the right.

import { S, clockText, flag } from '../core/state.js';
import { ITEMS, drawItemIcon } from '../art/items.js';
import { FONT, fillRound, glow, linear, text } from '../art/draw.js';
import { PAL } from '../art/palette.js';

const SLOT = 78;
const GAP = 8;
const SLOTS_X = 296;
const SLOTS_Y = 670;
const SLOT_COUNT = 8;
const BUTTONS = [
  { id: 'hint', label: '? Hint', x: 1046, y: 724, w: 104 },
  { id: 'save', label: 'Save', x: 1158, y: 724, w: 54 },
  { id: 'load', label: 'Load', x: 1218, y: 724, w: 54 },
];
const SCROLL_LEFT = { x: 262, y: 700, w: 28, h: 28 };
const SCROLL_RIGHT = { x: 992, y: 700, w: 28, h: 28 };

let invOffset = 0;

function slotRect(i) {
  return { x: SLOTS_X + i * (SLOT + GAP), y: SLOTS_Y, w: SLOT, h: SLOT };
}

const maxOffset = () => Math.max(0, S.inv.length - SLOT_COUNT);

function clampOffset() {
  if (invOffset > maxOffset()) invOffset = maxOffset();
}

/** The inventory window's first visible index, for tests and the notebook. */
export const getInvOffset = () => invOffset;
export function scrollInv(dir) {
  invOffset = Math.max(0, Math.min(maxOffset(), invOffset + dir * SLOT_COUNT));
}

export function hudHit(x, y) {
  if (y < 640) return null;
  const hit = (r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  if (hit(SCROLL_LEFT)) return { type: 'scroll', dir: -1 };
  if (hit(SCROLL_RIGHT)) return { type: 'scroll', dir: 1 };
  for (let i = 0; i < SLOT_COUNT; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      const id = S.inv[i + invOffset];
      return id ? { type: 'slot', item: id } : { type: 'empty' };
    }
  }
  const b = BUTTONS.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + 34);
  if (b) return { type: 'button', id: b.id };
  return { type: 'empty' };
}

export function drawHud(ctx, t, sceneTitle, hx, hy, toast) {
  ctx.fillStyle = linear(ctx, 0, 640, 0, 800, [[0, '#211a33'], [1, '#110d1b']]);
  ctx.fillRect(0, 640, 1280, 160);
  ctx.fillStyle = PAL.amber;
  ctx.fillRect(0, 640, 1280, 3);

  text(ctx, sceneTitle.toUpperCase(), 24, 682, { size: 17, color: PAL.amber, weight: 'bold', font: FONT.sans });
  text(ctx, clockText(), 24, 724, { size: 40, color: PAL.cream, weight: 'bold', font: FONT.mono });
  text(ctx, 'sign-off at 3:00', 26, 750, { size: 15, color: '#9a8f7a', font: FONT.sans });
  const solvedText = `${S.solved.length} / 31 story puzzles`;
  text(ctx, solvedText, 26, 772, { size: 15, color: '#9a8f7a', font: FONT.sans });
  const memoryText = `${S.memory.length} ${S.memory.length === 1 ? 'memory' : 'memories'} the town keeps`;
  text(ctx, memoryText, 26, 792, { size: 13, color: '#6a5f7a', font: FONT.sans });

  for (let i = 0; i < SLOT_COUNT; i++) {
    const r = slotRect(i);
    const id = S.inv[i + invOffset];
    const hot = hx >= r.x && hx <= r.x + r.w && hy >= r.y && hy <= r.y + r.h;
    fillRound(ctx, r.x, r.y, r.w, r.h, 12, id && S.held === id ? 'rgba(240,166,64,0.35)' : hot ? '#3a2f52' : '#2a2240');
    ctx.strokeStyle = id && S.held === id ? PAL.sodium : '#4d4068';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (id) drawItemIcon(ctx, id, r.x + 7, r.y + 7, 70);
  }
  const heldName = S.held ? `Holding: ${ITEMS[S.held].name} — click a hotspot or another item` : 'Inventory — click an item to hold it, right-click to look';
  text(ctx, heldName, SLOTS_X, 783, { size: 15, color: S.held ? PAL.sodium : '#9a8f7a', font: FONT.sans });
  // scroll arrows beside the strip: only lit when there is another page in that direction
  clampOffset();
  const canLeft = invOffset > 0;
  const canRight = invOffset < maxOffset();
  const drawArrow = (r, ch, on) => {
    fillRound(ctx, r.x, r.y, r.w, r.h, 6, on ? '#5a4a38' : '#221f1e');
    text(ctx, ch, r.x + 14, r.y + 20, { size: 20, color: on ? '#e8dcc8' : '#3a3430', weight: 'bold', font: FONT.sans, align: 'center' });
  };
  drawArrow(SCROLL_LEFT, '‹', canLeft);
  drawArrow(SCROLL_RIGHT, '›', canRight);

  const onAir = flag('onAir');
  const lampOn = onAir || Math.floor(t / 700) % 2 === 0;
  fillRound(ctx, 1046, 664, 226, 48, 10, onAir ? '#5a1414' : '#2a2240');
  if (onAir) glow(ctx, 1159, 688, 120, 'rgba(255,80,80,0.45)');
  text(ctx, onAir ? 'ON AIR' : 'DEAD AIR', 1159, 698, { size: 30, color: onAir ? PAL.onAir : lampOn ? '#a05050' : '#5a4060', weight: 'bold', font: FONT.sans, align: 'center' });
  for (const b of BUTTONS) {
    const hot = hx >= b.x && hx <= b.x + b.w && hy >= b.y && hy <= b.y + 34;
    fillRound(ctx, b.x, b.y, b.w, 34, 8, hot ? '#4a3b66' : '#2a2240');
    text(ctx, b.label, b.x + b.w / 2, b.y + 23, { size: 16, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  }
  if (toast) text(ctx, toast, 1159, 784, { size: 14, color: PAL.teal, font: FONT.sans, align: 'center' });
}
