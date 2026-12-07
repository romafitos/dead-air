// Speaker portraits for the dialogue line: a close-up of whoever is talking, drawn by their own
// figure code at three times size and framed in their voice colour, so a shrunk screenshot
// still shows a face beside every line.

import { drawJuno } from '../art/juno.js';
import { drawRudy, drawMags, drawCat, drawGull } from '../art/cast.js';
import { drawPell } from '../art/harbourfolk.js';
import { VOICE } from '../art/palette.js';
import { FONT, fillRound, glow, text } from '../art/draw.js';

// Where each figure's face sits above its feet at scale 1, so the close-up centres on it.
const FACE_Y = { juno: 184, rudy: 232, mags: 182, pell: 196, cat: 40, gull: 30 };
const PAINT = {
  juno: (ctx, t) => drawJuno(ctx, 0, 0, 1, 1, 0, false, true),
  rudy: (ctx, t) => drawRudy(ctx, 0, 0, 1, t, true, true),
  mags: (ctx, t) => drawMags(ctx, 0, 0, 1, t, true, true),
  pell: (ctx, t) => drawPell(ctx, 0, 0, 1, t, true, true),
  cat: (ctx, t) => drawCat(ctx, 0, 0, 1, t, true),
  gull: (ctx, t) => drawGull(ctx, 0, 0, 1, t, true),
};

/** True when the speaker has a face to show; voices on a phone line get the radio dial instead. */
export const hasPortrait = (who) => Boolean(PAINT[who]);

/** Draws the speaker's portrait in a size x size frame at (x, y). */
export function drawPortrait(ctx, who, x, y, size, t) {
  const color = VOICE[who] ?? '#fff';
  fillRound(ctx, x, y, size, size, 12, '#241c34');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 3, size - 6, size - 6, 10);
  ctx.clip();
  glow(ctx, x + size / 2, y + size / 2, size * 0.7, 'rgba(255,200,120,0.18)');
  if (PAINT[who]) {
    const zoom = who === 'cat' || who === 'gull' ? 1.3 : 1.75;
    ctx.translate(x + size / 2, y + size * 0.56 + FACE_Y[who] * zoom);
    ctx.scale(zoom, zoom);
    PAINT[who](ctx, t);
  } else {
    // a phone voice: the 88.1 dial and the caller's initial
    text(ctx, '88.1', x + size / 2, y + size / 2 + 12, { size: 34, color, weight: 'bold', font: FONT.sans, align: 'center' });
  }
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(x + 1, y + 1, size - 2, size - 2, 12);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
}
