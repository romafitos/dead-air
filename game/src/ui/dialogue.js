// The dialogue line and the conversation menu. One spoken line shows at a time, in the speaker's
// colour, big enough to read when the screen is shrunk; a click skips it.

import { VOICE } from '../art/palette.js';
import { FONT, fillRound, text, wrapLines } from '../art/draw.js';
import { drawPortrait } from './portraits.js';

const NAMES = { juno: 'JUNO', rudy: 'RUDY', mags: 'MAGS', ines: 'MRS. INES (line 2)', dex: 'DEX (payphone)', gull: 'THE GULL', cat: 'THE ALLEY CAT', radio: 'WKND 88.1', pell: 'PELL (Pier 9)' };

let line = null;
let menu = null;
let menuRects = [];

export function showLine(who, words, ms) {
  line = { who, words, left: ms };
}

export const lineActive = () => line !== null;

export function skipLine() {
  if (!line) return false;
  line = null;
  return true;
}

export function updateDialogue(dt) {
  if (line && (line.left -= dt) <= 0) line = null;
}

/** Shows a choice menu; each option is { text, pick } and the menu closes when one is picked. */
export function openMenu(title, options) {
  menu = { title, options };
}

export const menuOpen = () => menu !== null;

/** The open menu's option texts, for tests and the notebook: an empty list when no menu is open. */
export const menuOptions = () => (menu ? menu.options.map((o) => o.text) : []);

export function closeMenu() {
  menu = null;
}

export function clickMenu(x, y) {
  if (!menu) return false;
  const hit = menuRects.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
  if (hit) {
    const opt = hit.option;
    menu = null;
    opt.pick();
  }
  return true;
}

/** The spoken line: the speaker's portrait on the left, their name in their colour, the words. */
export function drawLine(ctx, t = 0) {
  if (!line) return;
  ctx.font = `bold 28px ${FONT.serif}`;
  const lines = wrapLines(ctx, line.words, 860);
  const h = Math.max(132, 56 + lines.length * 35);
  fillRound(ctx, 100, 16, 1080, h, 14, 'rgba(14, 10, 22, 0.88)');
  ctx.strokeStyle = VOICE[line.who] ?? '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawPortrait(ctx, line.who, 114, 30, 104, t);
  text(ctx, NAMES[line.who] ?? line.who.toUpperCase(), 240, 50, { size: 19, color: VOICE[line.who] ?? '#fff', weight: 'bold', font: FONT.sans });
  lines.forEach((l, i) => text(ctx, l, 240, 88 + i * 35, { size: 28, color: '#fbf1dc', weight: 'bold' }));
}

export function drawMenu(ctx, hoverX, hoverY) {
  menuRects = [];
  if (!menu) return;
  const w = 820;
  const rowH = 46;
  const h = 62 + menu.options.length * rowH;
  const x = 230;
  const y = 600 - h;
  fillRound(ctx, x, y, w, h, 16, 'rgba(14, 10, 22, 0.94)');
  ctx.strokeStyle = '#f0a640';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, menu.title, x + 26, y + 36, { size: 20, color: '#f0a640', weight: 'bold', font: FONT.sans });
  menu.options.forEach((opt, i) => {
    const r = { x: x + 16, y: y + 50 + i * rowH, w: w - 32, h: rowH - 6, option: opt };
    const hot = hoverX >= r.x && hoverX <= r.x + r.w && hoverY >= r.y && hoverY <= r.y + r.h;
    if (hot) fillRound(ctx, r.x, r.y, r.w, r.h, 8, 'rgba(240, 166, 64, 0.2)');
    text(ctx, `${i + 1}. ${opt.text}`, r.x + 14, r.y + 28, { size: 22, color: hot ? '#ffe2a8' : '#e8d6ae' });
    menuRects.push(r);
  });
}

/** Number keys pick a menu option too. */
export function keyMenu(key) {
  if (!menu) return false;
  const i = Number(key) - 1;
  if (Number.isInteger(i) && menu.options[i]) {
    const opt = menu.options[i];
    menu = null;
    opt.pick();
    return true;
  }
  if (key === 'Escape') menu = null;
  return true;
}
