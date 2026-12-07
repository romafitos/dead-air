// The hallway: the spine of the station. Vending machine, Rudy's locker and cleaning cart, Rudy
// himself asleep on a folding chair, the vault door, stairs down and up, and the street door.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, text, FONT } from '../art/draw.js';
import { drawRudy } from '../art/cast.js';
import { S, flag, give, has, setFlag, solve, take, remember } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';
import { talkToRudy } from '../story/talk.js';


function paintHallway(ctx, t) {
  ctx.fillStyle = linear(ctx, 0, 0, 0, 470, [[0, '#3b3350'], [1, '#544563']]);
  ctx.fillRect(0, 0, 1280, 470);
  // wainscot and the framed gold records
  ctx.fillStyle = '#2e2440';
  ctx.fillRect(0, 380, 1280, 90);
  ctx.fillStyle = PAL.amber;
  ctx.fillRect(0, 376, 1280, 4);
  for (let k = 0; k < 4; k++) {
    const x = 140 + k * 300;
    fillRound(ctx, x, 120, 70, 90, 4, '#1e1830');
    ellipse(ctx, x + 35, 160, 26, 26, '#d4a648');
    ellipse(ctx, x + 35, 160, 6, 6, '#1e1830');
  }
  // ceiling lights, one flickering
  for (let k = 0; k < 4; k++) {
    const on = k !== 2 || Math.floor(t / 130) % 9 !== 0;
    fillRound(ctx, 200 + k * 290, 0, 90, 12, 4, on ? '#fff2cf' : '#6a6060');
    if (on) glow(ctx, 245 + k * 290, 20, 200, 'rgba(255,220,150,0.25)');
  }
  // the station clock, stopped at 2:40 — the minute the signal died
  ellipse(ctx, 640, 60, 34, 34, PAL.cream);
  ellipse(ctx, 640, 60, 30, 30, '#1b1626');
  for (let k = 0; k < 12; k++) ellipse(ctx, 640 + Math.cos(k * 0.524) * 26, 60 + Math.sin(k * 0.524) * 26, 2, 2, PAL.cream);
  line(ctx, 640, 60, 640 + Math.cos(-1.9) * 20, 60 + Math.sin(-1.9) * 20, PAL.cream, 3);
  line(ctx, 640, 60, 640 + Math.cos(-0.5) * 26, 60 + Math.sin(-0.5) * 26, '#ff6040', 3);
  ellipse(ctx, 640, 60, 3, 3, PAL.sodium);
  // door back to the booth (left)
  fillRound(ctx, 0, 160, 70, 320, 4, '#4a3348');
  text(ctx, 'STUDIO B', 35, 150, { size: 14, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // vending machine
  fillRound(ctx, 100, 210, 120, 270, 8, '#9c2f3a');
  fillRound(ctx, 112, 226, 70, 170, 4, '#1c1a2a');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) fillRound(ctx, 118 + c * 21, 234 + r * 40, 16, 26, 3, ['#f0a640', '#3fd0c0', '#e8d6ae', '#5c7fa8'][(r + c) % 4]);
  fillRound(ctx, 188, 250, 24, 50, 3, '#d8d8e0');
  fillRound(ctx, 194, 260, 12, 4, 1, '#333');
  glow(ctx, 160, 300, 120, 'rgba(255,90,90,0.18)');
  text(ctx, 'SNAX & VOLTS', 160, 206, { size: 13, color: '#ffd8a0', weight: 'bold', font: FONT.sans, align: 'center' });
  // Rudy's locker
  fillRound(ctx, 260, 220, 80, 260, 4, flag('lockerOpen') ? '#2a2a36' : '#6b7894');
  if (!flag('lockerOpen')) for (let k = 0; k < 4; k++) fillRound(ctx, 275, 240 + k * 10, 50, 4, 2, '#4a5670');
  else if (!flag('flashTaken')) fillRound(ctx, 280, 400, 40, 14, 4, PAL.steelLite);
  text(ctx, 'R.', 300, 330, { size: 18, color: flag('lockerOpen') ? '#55556a' : '#2a3448', weight: 'bold', font: FONT.sans, align: 'center' });
  // vault door: steel, round wheel
  fillRound(ctx, 520, 170, 170, 310, 10, '#5d6478');
  fillRound(ctx, 532, 182, 146, 286, 8, flag('vaultOpen') ? '#14111e' : '#6d7488');
  if (!flag('vaultOpen')) {
    ctx.beginPath();
    ctx.arc(605, 320, 36, 0, Math.PI * 2);
    ctx.strokeStyle = '#c8ccd8';
    ctx.lineWidth = 6;
    ctx.stroke();
    for (let a = 0; a < 6; a++) line(ctx, 605, 320, 605 + Math.cos(a) * 36, 320 + Math.sin(a) * 36, '#c8ccd8', 4);
  }
  text(ctx, 'RECORD VAULT', 605, 160, { size: 15, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // stairs: down to the basement, up to the roof
  fillPoly(ctx, [[760, 480], [760, 300], [880, 300], [880, 480]], '#1a1426');
  for (let k = 0; k < 6; k++) fillRound(ctx, 760, 300 + k * 30, 120 - k * 6, 10, 2, '#2c2238');
  text(ctx, 'BASEMENT ▼', 820, 290, { size: 14, color: '#9fe8e0', weight: 'bold', font: FONT.sans, align: 'center' });
  fillPoly(ctx, [[920, 480], [920, 190], [1040, 190], [1040, 480]], '#2a2038');
  for (let k = 0; k < 8; k++) fillRound(ctx, 920 + k * 6, 450 - k * 34, 120 - k * 6, 10, 2, '#3c3050');
  fillRound(ctx, 990, 196, 44, 70, 3, flag('roofOpen') ? '#14111e' : '#6a4630');
  text(ctx, 'ROOF ▲', 980, 180, { size: 14, color: '#9fe8e0', weight: 'bold', font: FONT.sans, align: 'center' });
  // street door with its push bar
  fillRound(ctx, 1150, 170, 110, 310, 4, '#3a4a5a');
  fillRound(ctx, 1162, 182, 86, 120, 3, '#9fd4e8');
  glow(ctx, 1205, 240, 90, 'rgba(255,200,120,0.25)');
  fillRound(ctx, 1160, 340, 90, 12, 4, '#c8ccd8');
  text(ctx, 'EXIT', 1205, 160, { size: 15, color: '#ff7a6a', weight: 'bold', font: FONT.sans, align: 'center' });
  // the mat by the street door, worn down to WKND
  fillRound(ctx, 1150, 480, 110, 16, 3, '#5a3a3a');
  text(ctx, 'WKND', 1205, 492, { size: 11, color: '#c8b48a', weight: 'bold', font: FONT.sans, align: 'center' });
  // floor tiles
  ctx.fillStyle = linear(ctx, 0, 470, 0, 640, [[0, '#5a4a52'], [1, '#2e2430']]);
  ctx.fillRect(0, 470, 1280, 170);
  for (let x = 0; x < 1280; x += 64) line(ctx, x, 470, x - 120, 640, 'rgba(0,0,0,0.18)', 2);
  // Rudy's cart with the tape roll
  fillRound(ctx, 360, 470, 110, 60, 6, '#3a6f8a');
  ellipse(ctx, 375, 534, 8, 8, '#222');
  ellipse(ctx, 455, 534, 8, 8, '#222');
  fillRound(ctx, 372, 438, 34, 36, 4, '#e8e8e0');
  // the notice board above the cart
  fillRound(ctx, 350, 210, 100, 90, 4, '#6a4630');
  fillRound(ctx, 358, 218, 84, 74, 2, '#c8b48a');
  fillPoly(ctx, [[366, 228], [396, 226], [398, 248], [368, 250]], PAL.paper);
  fillPoly(ctx, [[404, 254], [434, 252], [436, 274], [406, 276]], '#e8d6ae');
  fillPoly(ctx, [[366, 258], [396, 256], [398, 278], [368, 280]], '#f0a640');
  if (!flag('tapeTaken')) {
    ellipse(ctx, 440, 462, 15, 10, '#232028');
    ellipse(ctx, 440, 460, 6, 4, PAL.paper);
  }
  // folding chair
  line(ctx, 470, 560, 500, 470, '#888', 4);
  line(ctx, 520, 560, 490, 470, '#888', 4);
}

function actors(t) {
  const awake = flag('rudyAwake');
  return [{ y: 560, draw: (ctx) => drawRudy(ctx, 495, 568, 1, t, awake, false) }];
}

function spots() {
  const list = [];
  const spot = (o) => (list.push(o), o);
  spot({ id: 'booth', name: 'Studio B', shape: { x: 0, y: 160, w: 70, h: 320 }, at: [60, 580], kind: 'exit', to: 'booth', dir: Math.PI });
  spot({
    id: 'vending', name: 'vending machine', shape: { x: 100, y: 210, w: 120, h: 270 }, at: [170, 560], kind: 'use',
    look: () => approach(list[1], j('SNAX & VOLTS: crisps, gum and batteries. Station engineers stocked it themselves.')),
    use: () => approach(list[1], j(flag('batteryBought') ? 'The B4 coil is empty now. That was the last 9-volt.' : 'Batteries in B4, twenty-five cents. I have no coins on me.')),
    items: {
      coin: () => {
        if (flag('batteryBought')) return approach(list[1], j('Already bought the only battery.'));
        approach(list[1], j('Quarter in, B4... clunk.'), run(() => (take('coin'), give('battery'), setFlag('batteryBought'), solve('vending'))), j('A 9-volt battery. Old-school.'));
      },
    },
  });
  spot({
    id: 'locker', name: 'Rudy\'s locker', shape: { x: 260, y: 220, w: 80, h: 260 }, at: [300, 560], kind: 'use',
    look: () => approach(list[2], j(flag('lockerOpen') ? 'Rudy\'s locker, open. Smells of lemon floor polish.' : 'Rudy\'s locker. The latch has been broken since 2019.')),
    use: () => {
      if (flag('flashTaken')) return approach(list[2], j('Polish, a spare cap, and a photo of Rudy holding a very large fish.'));
      approach(list[2], j('The latch lifts. A flashlight! No battery in it, of course.'), run(() => (setFlag('lockerOpen'), setFlag('flashTaken'), give('flashlight'))));
    },
  });
  spot({
    id: 'rudy', name: 'Rudy', shape: { x: 450, y: 300, w: 100, h: 270 }, at: [580, 575], kind: 'talk',
    look: () => approach(list[3], j(flag('rudyAwake') ? 'Rudy, upright and caffeinated. Thirty years of nights in this building.' : 'Rudy, asleep on his chair. He sleeps like a man who has mopped every floor twice.')),
    use: () => approach(list[3], run(() => talkToRudy())),
    items: {
      coffee: () => approach(list[3], run(() => talkToRudy('coffee'))),
      mug: () => approach(list[3], j('An EMPTY mug is not a gift, it is an insult. Fill it first.')),
      pie: () => approach(list[3], say('rudy', 'Rhubarb? Mags made that for someone hungrier than me, kid. Keep it.')),
    },
  });
  if (!flag('tapeTaken')) {
    spot({
      id: 'cart', name: 'cleaning cart', shape: { x: 360, y: 430, w: 110, h: 100 }, at: [420, 590], kind: 'use',
      look: () => approach(list[4], j('Rudy\'s cart. Mop bucket, polish, and a roll of gaffer tape.')),
      use: () => {
        if (!flag('rudyAwake')) return approach(list[4], j('Rudy guards that cart even asleep. His hand twitched when I got close.'));
        approach(list[4], say('rudy', 'Take the gaffer, Juno. Bring back what is left.'), run(() => (setFlag('tapeTaken'), give('tape'))));
      },
    });
  }
  spot({
    id: 'board', name: 'notice board', shape: { x: 350, y: 210, w: 100, h: 90 }, at: [400, 560], kind: 'look',
    look: () => approach(spotNamed(list, 'board'), j('The station notice board. "Do not feed the gull." "The roof key is with M." "Who took my gaffer? — R."')),
    use: () => approach(spotNamed(list, 'board'), j('Three notes, all in different hands, all about the same three things. This station runs on sticky notes.')),
  });
  spot({
    id: 'vault', name: 'record vault', shape: { x: 520, y: 170, w: 170, h: 310 }, at: [605, 520], kind: flag('vaultOpen') ? 'exit' : 'use', to: flag('vaultOpen') ? 'vault' : undefined, dir: -Math.PI / 2,
    locked: () => !flag('vaultOpen'),
    look: () => approach(spotNamed(list, 'vault'), j('The vault: every record WKND ever owned, including Teo Marsh\'s private collection.')),
    use: () => approach(spotNamed(list, 'vault'), j('Locked. My station keys should open it.')),
    items: {
      keys: () => approach(spotNamed(list, 'vault'), j('Third key, a hard turn...'), run(() => (setFlag('vaultOpen'), solve('vault'))), j('Open. It is pitch black in there.')),
    },
  });
  spot({
    id: 'down', name: 'basement stairs', shape: { x: 760, y: 280, w: 120, h: 200 }, at: [820, 520], kind: 'exit', to: 'basement', dir: Math.PI / 2,
    gate: () => (has('torch') ? null : 'Black as a closed piano down there. I need a light first.'),
  });
  spot({
    id: 'up', name: 'roof stairs', shape: { x: 920, y: 170, w: 120, h: 310 }, at: [980, 520], kind: flag('roofOpen') ? 'exit' : 'use', to: flag('roofOpen') ? 'roof' : undefined, dir: -Math.PI / 2,
    locked: () => !flag('roofOpen'),
    look: () => approach(spotNamed(list, 'up'), j('The roof door. The transmitter mast is up there.')),
    use: () => approach(spotNamed(list, 'up'), j('Locked. The roof key went missing when Teo retired. None of mine fit.')),
    items: {
      keys: () => approach(spotNamed(list, 'up'), j('Studio, hallway, vault... no roof key on this ring.')),
      roofkey: () => approach(spotNamed(list, 'up'), j('The little boat key turns like it was oiled yesterday.'), run(() => (setFlag('roofOpen'), solve('roofdoor'), remember('mags', 'roofkey')))),
    },
  });
  spot({
    id: 'records', name: 'gold records', shape: { x: 140, y: 110, w: 1100, h: 100 }, at: [640, 540], kind: 'look',
    look: () => approach(spotNamed(list, 'records'), j('Four gold records on the wall. Each one is a night this station saved itself.')),
    use: () => approach(spotNamed(list, 'records'), j('The 1974 Harbor Four, live. The 1981 flood broadcast, when the town listened from their roofs. The 1994 blackout show. And last year\'s — mine, the night the storm took the mast and I talked for six hours straight.')),
  });
  spot({
    id: 'lights', name: 'ceiling lights', shape: { x: 180, y: 0, w: 920, h: 30 }, at: [640, 540], kind: 'look',
    look: () => approach(spotNamed(list, 'lights'), j('Four ceiling lights, one of them flickering. Rudy has been meaning to fix it since 2019. It flickers in time with the station\'s heartbeat, or so he claims.')),
    use: () => approach(spotNamed(list, 'lights'), j('I cannot reach them. Rudy can, and he will not, and that is the whole story.')),
  });
  spot({
    id: 'clock', name: 'station clock', shape: { x: 600, y: 20, w: 80, h: 80 }, at: [640, 540], kind: 'look',
    look: () => approach(spotNamed(list, 'clock'), j('The station clock, stopped at 2:40 — the minute the signal died. It has not moved since, and nobody has wound it. We all know what time it is.')),
    use: () => approach(spotNamed(list, 'clock'), j('I tap the glass. 2:40. It will stay 2:40 until we are back on air, and then it will be three.')),
  });
  spot({ id: 'street', name: 'Elm Street', shape: { x: 1150, y: 170, w: 110, h: 310 }, at: [1205, 580], kind: 'exit', to: 'street', dir: 0 });
  spot({
    id: 'mat', name: 'doormat', shape: { x: 1150, y: 480, w: 110, h: 16 }, at: [1205, 560], kind: 'look',
    look: () => approach(spotNamed(list, 'mat'), j('The mat by the street door says WKND in letters worn down to almost nothing. Eleven years of night hosts, wiping their boots on the same four letters.')),
    use: () => approach(spotNamed(list, 'mat'), j('I wipe my boots. The mat has earned it.')),
  });
  return list;
}

function spotNamed(list, id) {
  return list.find((s) => s.id === id);
}

export const hallway = {
  id: 'hallway',
  title: 'Hallway',
  floor: [[10, 500], [1270, 500], [1270, 636], [10, 636]],
  depth: { far: 480, near: 640 },
  entries: { default: [640, 590], booth: [90, 590, 1], vault: [605, 540, 1], basement: [820, 540, 1], roof: [980, 540, -1], street: [1180, 590, -1] },
  drawBack: paintHallway,
  spots,
  actors,
};

const j = (w) => say('juno', w);
