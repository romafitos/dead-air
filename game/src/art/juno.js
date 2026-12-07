// Juno Vale, night host of WKND 88.1: big studio headphones, a bob haircut, a mustard
// cardigan over a long coat and a red scarf. The silhouette reads even as a black shape.

import { PAL } from './palette.js';
import { ellipse, fillPoly, fillRound, groundShadow } from './draw.js';

/**
 * Draws Juno standing on (x, y) at scale s, facing f (1 right, -1 left).
 * phase drives the walk cycle; talking opens the mouth; reach raises the near arm.
 */
export function drawJuno(ctx, x, y, s, f, phase, walking, talking, reach = 0) {
  groundShadow(ctx, x, y, 46 * s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * f, s);
  const swing = walking ? Math.sin(phase) : 0;
  const bob = walking ? Math.abs(Math.cos(phase)) * 4 : 0;
  ctx.translate(0, -bob);

  // legs and boots
  legs(ctx, swing);
  // long coat
  fillPoly(ctx, [[-30, -150], [30, -150], [40, -50], [-38, -50]], '#2f4f5a');
  fillPoly(ctx, [[-30, -150], [-4, -150], [-10, -50], [-38, -50]], '#284450');
  // cardigan
  fillPoly(ctx, [[-24, -152], [24, -152], [28, -92], [-26, -92]], '#d99a2b');
  fillPoly(ctx, [[-3, -152], [3, -152], [3, -92], [-3, -92]], '#9c6a17');
  for (let i = 0; i < 3; i++) ellipse(ctx, 6, -140 + i * 16, 2.2, 2.2, PAL.cream);
  // far arm
  arm(ctx, -22, -146, -swing * 0.5 - 0.1, '#244452');
  // scarf
  fillRound(ctx, -20, -162, 40, 14, 6, '#d6403a');
  fillPoly(ctx, [[10, -152], [22, -152], [26, -112], [16, -110]], '#c0352f');
  // head
  ellipse(ctx, 0, -184, 21, 24, PAL.skin1);
  // hair: a dark bob with a fringe
  fillPoly(ctx, [[-24, -186], [-22, -206], [-6, -214], [14, -212], [25, -198], [26, -170], [16, -172], [16, -196], [-14, -196], [-18, -168], [-26, -168]], '#1e1622');
  // face
  ellipse(ctx, 11, -186, 2.4, 3, PAL.ink);
  ctx.fillStyle = '#7a3a2a';
  if (talking) ellipse(ctx, 12, -173, 4, 3 + Math.abs(Math.sin(phase * 3 + performance.now() / 90)) * 2, '#5a2020');
  else fillRound(ctx, 8, -174, 8, 2, 1, '#7a3a2a');
  // headphones: a band over the head and two big cups — her signature shape
  ctx.beginPath();
  ctx.arc(0, -190, 28, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = '#2a2a33';
  ctx.lineWidth = 6;
  ctx.stroke();
  fillRound(ctx, -32, -198, 14, 28, 6, '#3fd0c0');
  fillRound(ctx, -29, -194, 8, 20, 4, '#1f6f73');
  // near arm
  arm(ctx, 22, -146, swing * 0.5 + 0.1 - reach * 1.6, '#2f4f5a');
  ctx.restore();
}

function legs(ctx, swing) {
  const legL = swing * 12;
  fillRound(ctx, -16 + legL, -56, 12, 48, 5, '#1e1a28');
  fillRound(ctx, 4 - legL, -56, 12, 48, 5, '#262033');
  fillRound(ctx, -20 + legL, -12, 22, 12, 5, '#5a2e22');
  fillRound(ctx, 0 - legL, -12, 22, 12, 5, '#6b3a2a');
}

function arm(ctx, sx, sy, angle, sleeve) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(angle);
  fillRound(ctx, -7, 0, 14, 58, 7, sleeve);
  ellipse(ctx, 0, 62, 7, 7, PAL.skin1);
  ctx.restore();
}
