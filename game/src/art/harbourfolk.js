// Pier 9's people and boats: Pell the night harbourmaster (the Harbor Four's old drummer, in a
// sou'wester that reads as a triangle even as a black shape), Teo's dinghy MARGUERITE, and the
// fishing fleet out in the fog, each boat one masthead light.

import { PAL } from './palette.js';
import { ellipse, fillPoly, fillRound, glow, groundShadow, line, text, FONT } from './draw.js';

/** Pell standing on (x, y): yellow oilskin, sou'wester hat, a drumstick behind one ear. */
export function drawPell(ctx, x, y, s, t, talking, glad) {
  groundShadow(ctx, x, y, 48 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const sway = Math.sin(t / 900) * 1.2;
  // boots and legs
  fillRound(ctx, -22, -46, 18, 44, 5, '#2a2f3a');
  fillRound(ctx, 4, -46, 18, 44, 5, '#2a2f3a');
  fillRound(ctx, -26, -10, 26, 12, 4, '#1a1c22');
  fillRound(ctx, 2, -10, 26, 12, 4, '#1a1c22');
  // oilskin coat: a wide yellow bell
  fillPoly(ctx, [[-30, -168 - sway], [30, -168 - sway], [48, -40], [-48, -40]], '#e8b830');
  fillPoly(ctx, [[-30, -168 - sway], [-4, -168 - sway], [-14, -40], [-48, -40]], '#cf9e22');
  for (let k = 0; k < 4; k++) ellipse(ctx, 6, -150 + k * 26 - sway, 3, 3, '#6a4a10');
  // arms: one at his side, one raised to point out to sea when he talks
  fillPoly(ctx, [[-30, -160], [-50, -96], [-38, -90], [-22, -146]], '#d9a826');
  if (talking) fillPoly(ctx, [[30, -160], [76, -170], [78, -156], [26, -140]], '#d9a826');
  else fillPoly(ctx, [[30, -160], [50, -96], [38, -90], [22, -146]], '#d9a826');
  // beard and face
  ellipse(ctx, 0, -192 - sway, 22, 22, PAL.skin1);
  fillPoly(ctx, [[-22, -192 - sway], [22, -192 - sway], [14, -160 - sway], [-14, -160 - sway]], '#e8e4dc');
  ellipse(ctx, -8, -198 - sway, 2.2, 2.6, PAL.ink);
  ellipse(ctx, 8, -198 - sway, 2.2, 2.6, PAL.ink);
  if (glad) {
    ctx.beginPath();
    ctx.arc(0, -186 - sway, 7, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#5a3a2a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  if (talking) ellipse(ctx, 0, -180 - sway, 4, 2 + Math.abs(Math.sin(t / 90)) * 2, '#4a1a1a');
  // the sou'wester: his silhouette
  fillPoly(ctx, [[-36, -204 - sway], [36, -204 - sway], [16, -236 - sway], [-16, -236 - sway]], '#f0c43a');
  fillPoly(ctx, [[-44, -204 - sway], [44, -204 - sway], [40, -196 - sway], [-40, -196 - sway]], '#cf9e22');
  // a drumstick behind his ear, from 1974
  line(ctx, 20, -214 - sway, 34, -180 - sway, '#d8c49a', 3);
  ctx.restore();
}

/** Teo's dinghy MARGUERITE: drifts on its painter, or rides alongside once hooked in. */
export function drawDinghy(ctx, x, y, t, alongside, open) {
  const bob = Math.sin(t / 700) * 3;
  const drift = alongside ? 0 : Math.sin(t / 2100) * 10;
  ctx.save();
  ctx.translate(x + drift, y + bob);
  fillPoly(ctx, [[-90, -20], [90, -20], [70, 12], [-70, 12]], '#3a6a8a');
  fillPoly(ctx, [[-90, -20], [90, -20], [86, -12], [-86, -12]], '#e8d6ae');
  fillRound(ctx, -24, -30, 48, 12, 3, PAL.woodLite);
  if (open) {
    fillRound(ctx, -24, -44, 48, 14, 3, '#7a5236');
    glow(ctx, 0, -32, 30, 'rgba(255,220,140,0.35)');
  }
  text(ctx, 'MARGUERITE', 0, 4, { size: 15, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  ctx.restore();
}

/** One fishing boat as the fog shows it: a dark hull and its masthead light. */
export function drawFleetBoat(ctx, x, y, s, t, lit, seed) {
  const bob = Math.sin(t / 800 + seed) * 2 * s;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);
  fillPoly(ctx, [[-60, 0], [60, 0], [46, 20], [-50, 20]], '#1a2032');
  fillRound(ctx, -20, -26, 34, 26, 3, '#222a3e');
  line(ctx, 6, -26, 6, -86, '#2a3248', 3);
  ellipse(ctx, 6, -88, 4, 4, lit ? '#ffe9a8' : '#6a6a6a');
  if (lit) {
    glow(ctx, 6, -88, 36, 'rgba(255,230,150,0.55)');
    fillRound(ctx, -14, -20, 10, 10, 2, '#ffcf73');
  }
  ctx.restore();
}

/** The harbour bell on its post: swings when rung. */
export function drawHarbourBell(ctx, x, y, t, hasClapper, ringing) {
  line(ctx, x, y, x, y - 150, '#3a3040', 8);
  line(ctx, x - 30, y - 150, x + 30, y - 150, '#3a3040', 6);
  const swing = ringing ? Math.sin(t / 120) * 0.3 : 0;
  ctx.save();
  ctx.translate(x, y - 148);
  ctx.rotate(swing);
  fillPoly(ctx, [[-16, 6], [16, 6], [26, 50], [-26, 50]], '#c08a3a');
  fillRound(ctx, -28, 46, 56, 8, 3, '#a8742a');
  if (hasClapper) ellipse(ctx, 0, 56, 6, 6, '#6a4a20');
  ctx.restore();
  if (ringing) glow(ctx, x, y - 110, 80, 'rgba(255,200,110,0.25)');
}
