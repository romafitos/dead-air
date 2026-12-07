// The sixteen things Juno can carry: each has a name, a look line, and a flat-vector icon drawn
// in a square of the given size so the inventory strip reads at a glance.

import { PAL } from './palette.js';
import { ellipse, fillPoly, fillRound, glow, line, roundRect } from './draw.js';

export const ITEMS = {
  keys: { name: 'station keys', look: 'Studio, hallway, record vault. The roof key went missing with Teo.' },
  mug: { name: 'empty mug', look: '"WKND — We Keep Night Diving." Stained with eleven years of coffee.' },
  coffee: { name: 'hot coffee', look: 'Owl Diner coffee. Strong enough to restart a transmitter, nearly.' },
  coin: { name: 'quarter', look: 'A 1979 quarter from the couch. Vending machines still love these.' },
  battery: { name: '9-volt battery', look: 'Tongue test says: full. (Do not tell Rudy.)' },
  flashlight: { name: 'dead flashlight', look: 'A heavy flashlight with an empty battery bay.' },
  torch: { name: 'lit flashlight', look: 'A good white beam. Dark rooms are rooms again.' },
  record: { name: '"Slow Boats" LP', look: 'Teo Marsh & the Harbor Four, 1974. A note inside: "for M., every night at three."' },
  fuse: { name: '30-amp fuse', look: 'Rudy\'s spare. The label says TX MAIN in his blocky capitals.' },
  tape: { name: 'gaffer tape', look: 'Half a roll of black gaffer. Holds radio together since 1962.' },
  wire: { name: 'copper wire', look: 'Two metres of heavy copper, stripped at both ends.' },
  cable: { name: 'patched feed cable', look: 'Copper wire wrapped in gaffer. Ugly. Will carry a signal.' },
  roofkey: { name: 'roof key', look: 'A brass key on a ring shaped like a little boat.' },
  wrench: { name: '10mm wrench', look: 'Cold, heavy, slightly rusty. Fits the mast clamp.' },
  logpage: { name: 'engineer\'s log page', look: 'Teo\'s last entry: "Feed clamp loose again. 10mm. If I\'m gone, M. has the roof key."' },
  pie: { name: 'slice of pie', look: 'Rhubarb. Mags insists it is for "whoever is hungrier than you."' },
};

/** Two items that join into a third: the only combinations the story allows. */
export const COMBOS = [
  { a: 'flashlight', b: 'battery', makes: 'torch', puzzle: 'light', say: 'Battery in, click. Light!' },
  { a: 'wire', b: 'tape', makes: 'cable', puzzle: 'cable', say: 'Copper, gaffer, a little prayer. One feed cable.' },
];

export function findCombo(a, b) {
  return COMBOS.find((c) => (c.a === a && c.b === b) || (c.a === b && c.b === a));
}

export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 70, s / 70);
  ICONS[id]?.(ctx);
  ctx.restore();
}

const ICONS = {
  keys(ctx) {
    ctx.beginPath();
    ctx.arc(24, 26, 12, 0, Math.PI * 2);
    ctx.strokeStyle = PAL.steelLite;
    ctx.lineWidth = 4;
    ctx.stroke();
    fillRound(ctx, 30, 30, 30, 7, 2, PAL.sodium);
    fillRound(ctx, 52, 36, 5, 9, 1, PAL.sodium);
    fillRound(ctx, 22, 36, 8, 26, 2, PAL.steelLite);
    fillRound(ctx, 28, 52, 7, 4, 1, PAL.steelLite);
  },
  mug(ctx) {
    fillRound(ctx, 16, 20, 32, 38, 6, PAL.cream);
    ctx.beginPath();
    ctx.arc(50, 38, 9, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = PAL.cream;
    ctx.lineWidth = 5;
    ctx.stroke();
    fillRound(ctx, 20, 32, 24, 8, 2, PAL.teal);
  },
  coffee(ctx) {
    ICONS.mug(ctx);
    ellipse(ctx, 32, 22, 15, 4, '#4a2a18');
    line(ctx, 26, 14, 28, 4, 'rgba(255,255,255,0.7)', 3);
    line(ctx, 36, 14, 38, 6, 'rgba(255,255,255,0.7)', 3);
  },
  coin(ctx) {
    ellipse(ctx, 35, 36, 20, 20, '#c9c9d4');
    ellipse(ctx, 35, 36, 15, 15, '#e6e6ee');
    ctx.fillStyle = '#8c93a8';
    ctx.font = 'bold 16px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('25', 35, 42);
  },
  battery(ctx) {
    fillRound(ctx, 18, 18, 34, 42, 4, PAL.tealDeep);
    fillRound(ctx, 18, 18, 34, 14, 4, PAL.teal);
    fillRound(ctx, 24, 10, 8, 9, 2, PAL.steelLite);
    fillRound(ctx, 38, 10, 8, 9, 2, PAL.steelLite);
    ctx.fillStyle = PAL.cream;
    ctx.font = 'bold 14px Verdana';
    ctx.textAlign = 'center';
    ctx.fillText('9V', 35, 50);
  },
  flashlight(ctx) {
    fillRound(ctx, 10, 28, 36, 16, 5, PAL.steel);
    fillPoly(ctx, [[46, 24], [60, 18], [60, 54], [46, 48]], PAL.steelLite);
    fillRound(ctx, 22, 24, 8, 4, 1, PAL.ink);
  },
  torch(ctx) {
    glow(ctx, 64, 36, 30, 'rgba(255,240,180,0.9)');
    ICONS.flashlight(ctx);
    fillPoly(ctx, [[60, 20], [70, 12], [70, 60], [60, 52]], 'rgba(255,250,210,0.8)');
  },
  record(ctx) {
    fillRound(ctx, 6, 6, 58, 58, 3, PAL.wine);
    ellipse(ctx, 40, 36, 24, 24, PAL.ink);
    ellipse(ctx, 40, 36, 8, 8, PAL.sodium);
    ctx.beginPath();
    ctx.arc(40, 36, 16, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();
  },
  fuse(ctx) {
    fillRound(ctx, 14, 26, 42, 18, 8, 'rgba(230,240,255,0.55)');
    fillRound(ctx, 8, 26, 10, 18, 2, PAL.sodium);
    fillRound(ctx, 52, 26, 10, 18, 2, PAL.sodium);
    line(ctx, 18, 35, 52, 35, PAL.rust, 2);
  },
  tape(ctx) {
    ellipse(ctx, 35, 35, 25, 25, '#232028');
    ellipse(ctx, 35, 35, 11, 11, PAL.paper);
    fillPoly(ctx, [[54, 46], [66, 60], [58, 64], [48, 52]], '#232028');
  },
  wire(ctx) {
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 6; a += 0.2) ctx.lineTo(35 + Math.cos(a) * (8 + a * 2.2), 36 + Math.sin(a) * (8 + a * 2.2) * 0.7);
    ctx.strokeStyle = '#d27a3c';
    ctx.lineWidth = 3;
    ctx.stroke();
  },
  cable(ctx) {
    ctx.beginPath();
    ctx.moveTo(8, 50);
    ctx.bezierCurveTo(20, 10, 46, 64, 62, 18);
    ctx.strokeStyle = '#d27a3c';
    ctx.lineWidth = 5;
    ctx.stroke();
    fillRound(ctx, 26, 30, 18, 12, 3, '#232028');
  },
  roofkey(ctx) {
    fillPoly(ctx, [[8, 22], [30, 22], [26, 32], [12, 32]], PAL.teal);
    line(ctx, 19, 10, 19, 22, PAL.cream, 2);
    fillRound(ctx, 26, 32, 34, 7, 2, '#d4a648');
    fillRound(ctx, 50, 38, 5, 10, 1, '#d4a648');
    fillRound(ctx, 42, 38, 4, 7, 1, '#d4a648');
  },
  wrench(ctx) {
    ctx.save();
    ctx.translate(35, 35);
    ctx.rotate(-0.7);
    fillRound(ctx, -28, -5, 44, 10, 4, PAL.steelLite);
    ellipse(ctx, 20, 0, 12, 12, PAL.steelLite);
    fillRound(ctx, 18, -5, 16, 10, 1, '#1b1630');
    ctx.restore();
  },
  logpage(ctx) {
    fillPoly(ctx, [[14, 8], [52, 8], [60, 18], [60, 62], [14, 62]], PAL.paper);
    for (let i = 0; i < 5; i++) line(ctx, 20, 22 + i * 8, 54 - (i % 2) * 8, 22 + i * 8, '#7a6a52', 2);
    fillPoly(ctx, [[52, 8], [60, 18], [52, 18]], '#c8b48a');
  },
  pie(ctx) {
    fillPoly(ctx, [[10, 50], [60, 50], [36, 14]], '#e7b56b');
    fillPoly(ctx, [[16, 46], [54, 46], [36, 20]], '#b8364a');
    roundRect(ctx, 8, 48, 54, 10, 4);
    ctx.fillStyle = '#d99a52';
    ctx.fill();
  },
};
