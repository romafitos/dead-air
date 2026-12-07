// Elm Street at 2:40 AM: the WKND building on the left, the Owl Diner glowing on the right,
// one sodium streetlamp, and a payphone that rings for Juno. The diner neon is the focal point.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, litWindow, seeded, text, FONT } from '../art/draw.js';
import { drawGull } from '../art/cast.js';
import { flag } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';
import { talkToDex } from '../story/talk.js';


function paintElmStreet(ctx, t) {
  const r = seeded(5);
  ctx.fillStyle = linear(ctx, 0, 0, 0, 420, [[0, '#0d1129'], [1, '#3a2a4e']]);
  ctx.fillRect(0, 0, 1280, 420);
  for (let i = 0; i < 50; i++) ellipse(ctx, r() * 1280, r() * 160, r() + 0.3, r() + 0.3, 'rgba(255,240,220,0.8)');
  // the moon over Elm Street
  ellipse(ctx, 760, 80, 24, 24, '#f6e6c4');
  ellipse(ctx, 770, 74, 22, 22, '#1a1838');
  glow(ctx, 760, 80, 80, 'rgba(246,230,196,0.25)');
  // far houses
  for (let i = 0; i < 10; i++) fillRound(ctx, 380 + i * 50, 250 + (i % 3) * 14, 46, 200, 2, '#1d1832');
  // the alley gate: a dark arch between the houses, sodium light spilling out
  fillRound(ctx, 700, 330, 70, 120, 6, '#0e0c16');
  glow(ctx, 735, 390, 90, 'rgba(255,200,120,0.25)');
  text(ctx, 'ALLEY', 735, 322, { size: 13, color: '#8a7a64', weight: 'bold', font: FONT.sans, align: 'center' });
  // WKND building
  fillRound(ctx, 0, 90, 380, 380, 2, '#5a3a3a');
  for (let y = 100; y < 470; y += 22) for (let x = (y / 22) % 2 ? 0 : 20; x < 380; x += 40) fillRound(ctx, x + 1, y + 1, 38, 20, 2, (x + y) % 3 ? '#6a4040' : '#704444');
  fillRound(ctx, 40, 110, 300, 60, 6, '#1b1626');
  text(ctx, 'WKND 88.1', 190, 156, { size: 42, color: flag('onAir') ? '#ff6a5a' : '#6a3a40', weight: 'bold', font: FONT.sans, align: 'center' });
  if (flag('onAir')) glow(ctx, 190, 140, 220, 'rgba(255,80,70,0.4)');
  litWindow(ctx, 50, 200, 110, 80, true);
  litWindow(ctx, 210, 200, 110, 80, false);
  fillRound(ctx, 120, 320, 120, 150, 4, '#2a2038');
  fillRound(ctx, 132, 332, 96, 60, 3, '#ffcf73');
  glow(ctx, 180, 362, 90, 'rgba(255,200,110,0.3)');
  // Owl Diner
  fillRound(ctx, 860, 160, 420, 310, 6, '#2e5a5a');
  fillRound(ctx, 860, 160, 420, 30, 6, '#3fd0c0');
  for (let k = 0; k < 3; k++) {
    fillRound(ctx, 890 + k * 120, 240, 100, 120, 6, '#ffd890');
    glow(ctx, 940 + k * 120, 300, 110, 'rgba(255,200,120,0.32)');
  }
  // the neon owl: blinks, and its eyes swap side to side
  const on = Math.floor(t / 700) % 6 !== 0;
  const look = Math.floor(t / 1400) % 2 ? 4 : -4;
  ellipse(ctx, 1070, 110, 50, 44, on ? 'rgba(255,140,100,0.15)' : 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.ellipse(1070, 110, 46, 40, 0, 0, Math.PI * 2);
  ctx.strokeStyle = on ? '#ff8a6a' : '#5a3040';
  ctx.lineWidth = 5;
  ctx.stroke();
  ellipse(ctx, 1052, 104, 12, 12, on ? '#fff0b0' : '#3a3040');
  ellipse(ctx, 1088, 104, 12, 12, on ? '#fff0b0' : '#3a3040');
  ellipse(ctx, 1052 + look, 104, 5, 5, PAL.ink);
  ellipse(ctx, 1088 + look, 104, 5, 5, PAL.ink);
  if (on) glow(ctx, 1070, 110, 170, 'rgba(255,130,90,0.45)');
  text(ctx, 'OWL DINER · OPEN TILL SIGN-OFF', 1070, 182, { size: 15, color: '#14302e', weight: 'bold', font: FONT.sans, align: 'center' });
  fillRound(ctx, 1180, 330, 80, 140, 4, '#1e3a3a');
  fillRound(ctx, 1188, 340, 64, 70, 3, '#ffd890');
  // after the roof, the gull moves here — eating rhubarb pie on the neon owl
  if (flag('gullGone')) drawGull(ctx, 1120, 95, 0.8, t, true);
  // pavement, kerb and the wet road with reflections
  ctx.fillStyle = '#3a3040';
  ctx.fillRect(0, 470, 1280, 60);
  ctx.fillStyle = linear(ctx, 0, 530, 0, 640, [[0, '#231d30'], [1, '#14101c']]);
  ctx.fillRect(0, 530, 1280, 110);
  ctx.fillStyle = 'rgba(255,200,120,0.12)';
  ctx.fillRect(900, 540, 320, 6);
  ctx.fillRect(950, 560, 220, 4);
  for (let k = 0; k < 8; k++) fillRound(ctx, k * 170 + 40, 590, 90, 6, 3, 'rgba(240,230,200,0.25)');
  // streetlamp — a sodium cone
  line(ctx, 640, 470, 640, 120, '#2a2a33', 8);
  line(ctx, 640, 120, 690, 110, '#2a2a33', 6);
  fillRound(ctx, 676, 104, 40, 14, 6, PAL.sodium);
  fillPoly(ctx, [[680, 118], [712, 118], [790, 470], [600, 470]], 'rgba(255,200,97,0.12)');
  glow(ctx, 696, 120, 60, 'rgba(255,210,120,0.7)');
  // payphone
  fillRound(ctx, 470, 290, 70, 180, 6, '#3a5a8a');
  fillRound(ctx, 480, 310, 50, 60, 4, '#1b1626');
  fillRound(ctx, 500, 380, 22, 50, 6, '#222');
  const ringing = !flag('dexDone') && Math.floor(t / 300) % 4 < 2;
  if (ringing) {
    text(ctx, 'ring!', 505, 280 + Math.sin(t / 60) * 2, { size: 20, color: '#ffd040', weight: 'bold', font: FONT.sans, align: 'center' });
    glow(ctx, 505, 340, 60, 'rgba(255,210,60,0.3)');
  }
  // the bus stop: the 2:30 to the city left from here tonight
  line(ctx, 580, 470, 580, 330, '#4a4458', 5);
  fillRound(ctx, 556, 300, 48, 34, 4, '#1b1626');
  text(ctx, 'BUS', 580, 324, { size: 15, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // a parked van
  fillRound(ctx, 300, 480, 200, 80, 12, '#c8b48a');
  fillRound(ctx, 450, 488, 46, 34, 6, '#6a8aa8');
  ellipse(ctx, 340, 560, 18, 18, '#1a1a22');
  ellipse(ctx, 460, 560, 18, 18, '#1a1a22');
  text(ctx, 'HARBOR BAKERY', 380, 528, { size: 13, color: '#5a3a2a', weight: 'bold', font: FONT.sans, align: 'center' });
  // the harbour road sign: Pier 9 is down the hill, where the fog comes from
  line(ctx, 60, 630, 60, 520, '#4a4458', 5);
  fillRound(ctx, 14, 520, 100, 40, 5, '#1f6f73');
  text(ctx, 'PIER 9 ↓', 64, 547, { size: 17, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'station', name: 'WKND hallway', shape: { x: 120, y: 320, w: 120, h: 150 }, at: [180, 520], kind: 'exit', to: 'hallway', dir: -Math.PI / 2 });
  list.push({ id: 'diner', name: 'Owl Diner', shape: { x: 1180, y: 330, w: 80, h: 140 }, at: [1220, 520], kind: 'exit', to: 'diner', dir: -Math.PI / 2 });
  list.push({ id: 'harbour', name: 'Pier 9 (harbour)', shape: { x: 10, y: 515, w: 110, h: 120 }, at: [90, 600], kind: 'exit', to: 'harbour', dir: Math.PI / 2 });
  list.push({ id: 'alley', name: 'alley', shape: { x: 700, y: 330, w: 70, h: 120 }, at: [735, 520], kind: 'exit', to: 'alley', dir: -Math.PI / 2 });
  list.push({
    id: 'payphone', name: 'payphone', shape: { x: 470, y: 280, w: 70, h: 190 }, at: [505, 515], kind: 'talk',
    look: () => approach(at('payphone'), j(flag('dexDone') ? 'The payphone. Quiet now.' : 'The payphone is ringing. Nobody calls a payphone. Somebody is calling a payphone.')),
    use: () => approach(at('payphone'), run(() => talkToDex())),
  });
  list.push({
    id: 'lamp', name: 'streetlamp', shape: { x: 620, y: 100, w: 100, h: 370 }, at: [650, 520], kind: 'look',
    look: () => approach(at('lamp'), j('The only streetlamp the council still pays for. It hums in B-flat. I checked.')),
    use: () => approach(at('lamp'), j('I lean on it for a second. Okay. Back to work.')),
  });
  list.push({
    id: 'van', name: 'bakery van', shape: { x: 300, y: 480, w: 200, h: 90 }, at: [400, 600], kind: 'look',
    look: () => approach(at('van'), j('The bakery van. Its driver listens to my show on the 4 AM run. Not tonight, unless I fix this.')),
    use: () => approach(at('van'), j('Locked. Smells of tomorrow\'s bread.')),
  });
  list.push({
    id: 'sign', name: 'Owl Diner neon', shape: { x: 1010, y: 60, w: 120, h: 100 }, at: [1070, 520], kind: 'look',
    look: () => approach(at('sign'), j(flag('gullGone') ? 'There is a gull on the neon owl now, eating rhubarb pie. Good for him.' : 'The neon owl. Its eyes follow you. Mags says it is "for security".')),
    use: () => approach(at('sign'), j('Far too high. And far too electric.')),
  });
  list.push({
    id: 'houses', name: 'sleeping houses', shape: { x: 380, y: 250, w: 320, h: 200 }, at: [540, 540], kind: 'look',
    look: () => approach(at('houses'), j('The houses of Elm Street, one lit window at a time. Mrs. Ines on the second floor, the bakery driver\'s flat, the whole town waiting for three o\'clock without knowing it.')),
    use: () => approach(at('houses'), j('I do not knock on doors at 2:40 AM. The radio knocks for me.')),
  });
  list.push({
    id: 'road', name: 'wet road', shape: { x: 880, y: 540, w: 340, h: 60 }, at: [1050, 580], kind: 'look',
    look: () => approach(at('road'), j('The wet road, holding the sodium light in long orange streaks. The bakery van left two tyre tracks in it an hour ago, and the town has not woken since.')),
    use: () => approach(at('road'), j('I stand in the middle of Elm Street for one breath. Empty, except for me and the gulls.')),
  });
  list.push({
    id: 'bus', name: 'bus stop', shape: { x: 556, y: 300, w: 48, h: 170 }, at: [580, 540], kind: 'look',
    look: () => approach(at('bus'), j('The bus stop. The 2:30 to the city left from here tonight — with the manager on it, and a ticket in his coat pocket.')),
    use: () => approach(at('bus'), j('The next bus is at dawn. By then, one way or another, this will be over.')),
  });
  list.push({
    id: 'moon', name: 'moon', shape: { x: 730, y: 50, w: 60, h: 60 }, at: [760, 520], kind: 'look',
    look: () => approach(at('moon'), j('The moon over Elm Street, half full and all the way awake. Teo used to say the moon was the station\'s first listener.')),
    use: () => approach(at('moon'), j('I wave at it. It does not wave back, but it has never missed a broadcast.')),
  });
  return list;
}

export const street = {
  id: 'street',
  title: 'Elm Street',
  floor: [[60, 490], [1270, 490], [1270, 636], [10, 636]],
  depth: { far: 470, near: 640 },
  entries: { default: [640, 560], hallway: [190, 540, 1], diner: [1200, 540, -1], alley: [735, 540, 1], harbour: [110, 600, 1] },
  drawBack: paintElmStreet,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
