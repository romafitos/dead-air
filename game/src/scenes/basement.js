// The basement: the station's old generator, the main fuse box for the transmitter, and the
// workbench with a coil of copper wire. Lit only by Juno's flashlight and the pilot light.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, radial, text, FONT } from '../art/draw.js';
import { pointer } from '../core/input.js';
import { flag, give, setFlag, solve, take } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';


function paintBasement(ctx, t) {
  ctx.fillStyle = linear(ctx, 0, 0, 0, 500, [[0, '#1e2a2e'], [1, '#2c3a3a']]);
  ctx.fillRect(0, 0, 1280, 500);
  // brick wall
  for (let y = 0; y < 500; y += 28) {
    for (let x = (y / 28) % 2 ? -40 : 0; x < 1280; x += 80) fillRound(ctx, x + 2, y + 2, 76, 24, 3, (x + y) % 3 ? '#3a3030' : '#433434');
  }
  // pipes along the ceiling
  line(ctx, 0, 40, 1280, 40, '#6b5a4a', 14);
  line(ctx, 0, 70, 1280, 70, '#4a5a5a', 10);
  // stairs up (left)
  fillPoly(ctx, [[0, 140], [140, 140], [220, 500], [0, 500]], '#151b1e');
  for (let k = 0; k < 7; k++) fillRound(ctx, 0, 160 + k * 48, 150 + k * 10, 10, 2, '#2a3236');
  // the generator: a big green drum
  fillRound(ctx, 300, 270, 300, 210, 20, '#3f5a48');
  fillRound(ctx, 320, 290, 260, 40, 10, '#55745e');
  ellipse(ctx, 360, 420, 30, 30, '#2a3a30');
  ellipse(ctx, 540, 420, 30, 30, '#2a3a30');
  text(ctx, 'WKND AUX GEN · 1971', 450, 316, { size: 15, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  const pilot = Math.sin(t / 300) * 0.3 + 0.7;
  ellipse(ctx, 580, 360, 6, 6, `rgba(255,120,60,${pilot})`);
  glow(ctx, 580, 360, 40, 'rgba(255,120,60,0.4)', pilot);
  // fuse box on the wall
  fillRound(ctx, 700, 160, 160, 200, 6, '#8c93a8');
  fillRound(ctx, 712, 172, 136, 176, 4, flag('fuseIn') ? '#2a3a3a' : '#22282e');
  for (let k = 0; k < 3; k++) {
    const isMain = k === 1;
    const lit = isMain ? flag('fuseIn') : true;
    fillRound(ctx, 726 + k * 42, 200, 30, 90, 4, '#151a1e');
    fillRound(ctx, 732 + k * 42, 210, 18, 70, 6, isMain && !flag('fuseIn') ? '#3a2020' : 'rgba(220,235,255,0.6)');
    ellipse(ctx, 741 + k * 42, 306, 5, 5, lit ? PAL.teal : '#5a2020');
    if (lit) glow(ctx, 741 + k * 42, 306, 20, 'rgba(63,208,192,0.6)');
  }
  text(ctx, 'TX MAIN', 780, 336, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // Teo's fuse chart pinned beside the box
  fillRound(ctx, 880, 160, 90, 120, 3, PAL.paper);
  text(ctx, 'FUSES', 925, 182, { size: 12, color: '#8a2f2f', weight: 'bold', font: FONT.sans, align: 'center' });
  for (let k = 0; k < 3; k++) line(ctx, 890, 200 + k * 22, 960, 200 + k * 22, '#7a6a52', 2);
  text(ctx, '30A', 925, 268, { size: 13, color: '#2e2420', weight: 'bold', font: FONT.sans, align: 'center' });
  // a shelf of old broadcast tapes above the workbench
  fillRound(ctx, 940, 260, 300, 14, 3, '#6a4630');
  for (let k = 0; k < 8; k++) fillRound(ctx, 950 + k * 36, 232, 28, 28, 2, ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae', '#5c7fa8', '#2b2448', '#8a3f36'][k]);
  text(ctx, 'BROADCASTS', 1090, 220, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the bench calendar, stuck on March 1998
  fillRound(ctx, 880, 290, 70, 60, 3, PAL.paper);
  text(ctx, 'MAR', 915, 312, { size: 12, color: '#8a2f2f', weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, '1998', 915, 332, { size: 13, color: '#2e2420', weight: 'bold', font: FONT.sans, align: 'center' });
  // workbench with the wire coil
  fillRound(ctx, 940, 360, 300, 22, 4, '#6a4630');
  line(ctx, 960, 382, 960, 500, '#4a3020', 8);
  line(ctx, 1220, 382, 1220, 500, '#4a3020', 8);
  fillRound(ctx, 980, 330, 70, 30, 4, '#3a3a46');
  if (!flag('wireTaken')) {
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 8; a += 0.25) ctx.lineTo(1150 + Math.cos(a) * (6 + a * 1.6), 344 + Math.sin(a) * (6 + a * 1.6) * 0.45);
    ctx.strokeStyle = '#d27a3c';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // floor
  ctx.fillStyle = linear(ctx, 0, 480, 0, 640, [[0, '#2e3434'], [1, '#141818']]);
  ctx.fillRect(0, 480, 1280, 160);
  // the flashlight beam (she always has it here; she could not get in without it)
  const bx = Math.max(60, Math.min(1220, pointer.x));
  const by = Math.max(60, Math.min(600, pointer.y));
  ctx.fillStyle = radial(ctx, bx, by, 80, 520, [[0, 'rgba(6,8,10,0)'], [0.6, 'rgba(6,8,10,0.4)'], [1, 'rgba(6,8,10,0.75)']]);
  ctx.fillRect(0, 0, 1280, 640);
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'up', name: 'hallway', shape: { x: 0, y: 140, w: 200, h: 360 }, at: [140, 560], kind: 'exit', to: 'hallway', dir: -Math.PI / 2 });
  list.push({
    id: 'gen', name: 'generator', shape: { x: 300, y: 270, w: 300, h: 210 }, at: [450, 560], kind: 'look',
    look: () => approach(at('gen'), j('The 1971 auxiliary generator. The pilot is lit; the transmitter just is not getting the current.')),
    use: () => approach(at('gen'), j('It is humming fine. The problem is between it and the transmitter — the fuse box.')),
  });
  list.push({
    id: 'fusebox', name: 'fuse box', shape: { x: 700, y: 160, w: 160, h: 200 }, at: [780, 560], kind: 'use',
    look: () => approach(at('fusebox'), j(flag('fuseIn') ? 'Three green lights. TX MAIN is live.' : 'TX MAIN is black and blistered. Blown. Rudy always keeps spares somewhere.')),
    use: () => approach(at('fusebox'), j(flag('fuseIn') ? 'Not touching it. It is working.' : 'I pull the blown fuse out. I need a 30-amp to replace it.')),
    items: {
      fuse: () => approach(at('fusebox'), j('Rudy\'s 30-amp, into TX MAIN...'), run(() => (take('fuse'), setFlag('fuseIn'), solve('fuse'), flag('feedIn') && flag('clampTight') && setFlag('onAir'))), j(flag('feedIn') && flag('clampTight') ? 'Green! And the roof feed is already up — we are ON AIR. Back to the booth!' : 'Green! Power to the roof. Now the signal has to leave the building.')),
    },
  });
  if (!flag('wireTaken')) {
    list.push({
      id: 'wire', name: 'copper wire', shape: { x: 1110, y: 320, w: 90, h: 50 }, at: [1150, 560], kind: 'use',
      look: () => approach(at('wire'), j('Heavy copper, already stripped. Teo never threw anything away.')),
      use: () => approach(at('wire'), j('This could carry a feed, if it were insulated.'), run(() => (setFlag('wireTaken'), give('wire')))),
    });
  }
  list.push({
    id: 'bench', name: 'workbench', shape: { x: 940, y: 320, w: 160, h: 180 }, at: [1020, 560], kind: 'look',
    look: () => approach(at('bench'), j('Teo\'s bench. A soldering iron with no plug, and a calendar stuck on March 1998.')),
    use: () => approach(at('bench'), j('Nothing here works except, apparently, the calendar\'s sense of humour.')),
  });
  list.push({
    id: 'chart', name: 'fuse chart', shape: { x: 880, y: 160, w: 90, h: 120 }, at: [900, 560], kind: 'look',
    look: () => approach(at('chart'), j('Teo\'s fuse chart, in his own hand: "TX MAIN — 30 amp. Nothing smaller will hold. Nothing bigger is safe."')),
    use: () => approach(at('chart'), j('I have read it three times. Thirty amps, no smaller, no bigger. Rudy\'s fuse is exactly right.')),
  });
  list.push({
    id: 'tapes', name: 'old broadcast tapes', shape: { x: 940, y: 210, w: 300, h: 70 }, at: [1090, 560], kind: 'look',
    look: () => approach(at('tapes'), j('A shelf of old broadcast tapes above the bench. "Flood \'81", "Blackout \'94", "Storm — Juno, 6 hours". That last one is mine.')),
    use: () => approach(at('tapes'), j('They are all labelled in Teo\'s pencil. He kept every night that mattered. The master of his last night is in the archive, not here.')),
  });
  list.push({
    id: 'pipes', name: 'ceiling pipes', shape: { x: 0, y: 20, w: 1280, h: 70 }, at: [640, 560], kind: 'look',
    look: () => approach(at('pipes'), j('The ceiling pipes, sweating in the cold. One of them carries hot water to the diner across the street — Mags and the station share more than a street.')),
    use: () => approach(at('pipes'), j('Cold, damp, and older than I am. They are not the problem tonight.')),
  });
  list.push({
    id: 'calendar', name: 'bench calendar', shape: { x: 880, y: 290, w: 70, h: 60 }, at: [915, 560], kind: 'look',
    look: () => approach(at('calendar'), j('A calendar stuck on March 1998. Teo circled the 3rd in red pencil and wrote "first broadcast, 24 years". He never turned the page again.')),
    use: () => approach(at('calendar'), j('I leave it on March. Some pages you do not turn.')),
  });
  return list;
}

export const basement = {
  id: 'basement',
  title: 'Basement',
  floor: [[150, 520], [1260, 520], [1260, 636], [150, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [220, 580, 1], hallway: [220, 580, 1] },
  drawBack: paintBasement,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
