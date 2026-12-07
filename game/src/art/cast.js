// The people Juno meets at night. Each reads by silhouette alone: Rudy is tall and thin with a
// flat cap and a mop, Mags is round with a tall bun and an apron, the gull is a white wedge.

import { PAL } from './palette.js';
import { ellipse, fillPoly, fillRound, groundShadow, line } from './draw.js';

/** Rudy the night janitor. awake changes his pose from slumped to upright. */
export function drawRudy(ctx, x, y, s, t, awake, talking) {
  groundShadow(ctx, x, y, 44 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const sway = awake ? Math.sin(t / 900) * 1.5 : Math.sin(t / 1400) * 3;
  const slump = awake ? 0 : 16;
  // mop, held at his side
  line(ctx, 40, -10, 52, -236 + slump, '#a0805a', 5);
  fillPoly(ctx, [[30, 0], [54, 0], [48, -22], [36, -22]], '#cfc8b0');
  // long legs
  fillRound(ctx, -16, -100, 13, 92, 5, '#33406a');
  fillRound(ctx, 4, -100, 13, 92, 5, '#2b3760');
  fillRound(ctx, -22, -12, 22, 12, 4, '#1a1a22');
  fillRound(ctx, 2, -12, 22, 12, 4, '#1a1a22');
  ctx.save();
  ctx.translate(0, slump);
  ctx.rotate((awake ? 0 : 0.08) + sway * 0.005);
  // coverall torso
  fillPoly(ctx, [[-24, -210], [22, -210], [20, -96], [-22, -96]], '#4a5d8f');
  fillRound(ctx, -10, -190, 20, 16, 3, '#3a4a78');
  ctx.fillStyle = PAL.cream;
  ctx.font = 'bold 9px Verdana';
  ctx.textAlign = 'center';
  ctx.fillText('RUDY', 0, -179);
  // arms: one on the mop
  fillRound(ctx, -30, -204, 12, 80, 6, '#4a5d8f');
  fillRound(ctx, 20, -204, 12, 64, 6, '#4a5d8f');
  ellipse(ctx, 44, -136, 7, 7, PAL.skin2);
  // head, long face, grey moustache
  ellipse(ctx, 0, -232, 17, 23, PAL.skin2);
  fillRound(ctx, -2, -226, 18, 5, 2, '#d8d8d8');
  ellipse(ctx, 8, -240, 2, awake ? 2.6 : 0.8, PAL.ink);
  if (talking) ellipse(ctx, 8, -218, 3, 2 + Math.abs(Math.sin(t / 80)) * 2, '#3a1a1a');
  // flat cap: the brim sticks out — his whole silhouette
  fillPoly(ctx, [[-20, -248], [18, -256], [34, -246], [-20, -240]], '#6b5a3a');
  fillRound(ctx, -20, -262, 36, 16, 8, '#7d6a44');
  ctx.restore();
  if (!awake) {
    ctx.fillStyle = 'rgba(200,220,255,0.8)';
    ctx.font = 'bold 22px Georgia';
    ctx.fillText('z', 30, -262 + Math.sin(t / 500) * 6);
    ctx.font = 'bold 16px Georgia';
    ctx.fillText('z', 44, -284 + Math.sin(t / 500 + 1) * 6);
  }
  ctx.restore();
}

/** Mags, owner and cook of the Owl Diner: round, tall grey bun, red apron. */
export function drawMags(ctx, x, y, s, t, talking, warm) {
  groundShadow(ctx, x, y, 50 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const breathe = Math.sin(t / 800) * 1.5;
  fillRound(ctx, -20, -40, 16, 36, 6, '#3a2a2a');
  fillRound(ctx, 4, -40, 16, 36, 6, '#3a2a2a');
  // round body and apron
  ellipse(ctx, 0, -100 - breathe, 46, 64, '#5c7fa8');
  fillPoly(ctx, [[-30, -140], [30, -140], [36, -44], [-36, -44]], '#c8423a');
  fillRound(ctx, -14, -104, 28, 18, 4, '#a8322c');
  // arms on hips
  fillPoly(ctx, [[-44, -140], [-62, -104], [-44, -86], [-36, -100]], '#5c7fa8');
  fillPoly(ctx, [[44, -140], [62, -104], [44, -86], [36, -100]], '#5c7fa8');
  // head
  ellipse(ctx, 0, -178 - breathe, 24, 24, PAL.skin3);
  ellipse(ctx, -9, -182 - breathe, 2.2, 2.6, PAL.ink);
  ellipse(ctx, 9, -182 - breathe, 2.2, 2.6, PAL.ink);
  if (warm) {
    ctx.beginPath();
    ctx.arc(0, -172 - breathe, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#7a3a2a';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else fillRound(ctx, -6, -168 - breathe, 12, 2, 1, '#7a3a2a');
  if (talking) ellipse(ctx, 0, -166 - breathe, 4, 2 + Math.abs(Math.sin(t / 85)) * 2, '#4a1a1a');
  // tall bun — her silhouette
  ellipse(ctx, 0, -200 - breathe, 24, 10, '#b8b8c4');
  ellipse(ctx, 0, -222 - breathe, 15, 17, '#c8c8d4');
  line(ctx, -14, -226 - breathe, 16, -218 - breathe, '#e0b040', 3);
  ctx.restore();
}

/** The alley cat: a thin tabby, curled on the crates — or washing its face by the drainpipe once fed. */
export function drawCat(ctx, x, y, s, t, fed) {
  groundShadow(ctx, x, y, 30 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const breathe = Math.sin(t / 700) * 1.5;
  // curled body and striped back
  ellipse(ctx, 0, -18 - breathe * 0.3, 30, 18, '#8a6a42');
  for (let k = 0; k < 4; k++) line(ctx, -18 + k * 12, -34 - breathe * 0.3, -14 + k * 12, -8 - breathe * 0.3, '#5a4028', 3);
  // tail, curled around the paws
  ctx.beginPath();
  ctx.ellipse(-24, -6, 16, 6, 0.5, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6a42';
  ctx.lineWidth = 7;
  ctx.stroke();
  // head with two sharp ears
  ellipse(ctx, 24, -34 - breathe * 0.3, 13, 12, '#9a7a4e');
  fillPoly(ctx, [[14, -42], [18, -56], [24, -44]], '#9a7a4e');
  fillPoly(ctx, [[26, -44], [32, -56], [36, -42]], '#9a7a4e');
  fillPoly(ctx, [[17, -44], [19, -52], [22, -45]], '#c98a9a');
  // eyes: green slits, watching
  ellipse(ctx, 28, -36 - breathe * 0.3, 2.4, 3, '#7ac74a');
  ellipse(ctx, 20, -36 - breathe * 0.3, 2.4, 3, '#7ac74a');
  // whiskers
  line(ctx, 32, -30, 44, -32, 'rgba(240,230,210,0.7)', 1);
  line(ctx, 32, -28, 44, -26, 'rgba(240,230,210,0.7)', 1);
  if (fed) {
    // one paw raised, washing its face — the picture of a smug cat
    ellipse(ctx, 30, -22 - breathe * 0.3, 5, 4, '#9a7a4e');
    ctx.beginPath();
    ctx.arc(24, -30, 6, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.strokeStyle = '#5a4028';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}
export function drawGull(ctx, x, y, s, t, fed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const peck = fed ? Math.sin(t / 120) * 4 : Math.sin(t / 600) * 2;
  ellipse(ctx, 0, -26, 34, 20, '#efefef');
  fillPoly(ctx, [[-30, -30], [-58, -40], [-34, -18]], '#9ea4b0');
  fillPoly(ctx, [[-6, -40], [22, -46], [12, -26]], '#c8ccd4');
  ellipse(ctx, 26, -46 + peck, 13, 12, '#f7f7f7');
  fillPoly(ctx, [[36, -48 + peck], [54, -44 + peck], [36, -42 + peck]], '#f2b13a');
  ellipse(ctx, 29, -50 + peck, 2, 2, PAL.ink);
  line(ctx, -6, -8, -8, 2, '#f2b13a', 3);
  line(ctx, 8, -8, 10, 2, '#f2b13a', 3);
  ctx.restore();
}
