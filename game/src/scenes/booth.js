// Studio B, the booth: Juno's microphone, the mixing desk, the couch, line 2 and the window
// over Elm Street. The cover scene. The red ON AIR sign is the focal point, dark until the end.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, litWindow, radial, seeded, text, FONT } from '../art/draw.js';
import { S, flag, give, has, setFlag, solve } from '../core/state.js';
import { approach, say } from '../core/actions.js';
import { talkToInes } from '../story/talk.js';
import { openBroadcast } from '../story/endings.js';


function paintStudioB(ctx, t) {
  // wall: deep plum with acoustic foam tiles
  ctx.fillStyle = linear(ctx, 0, 0, 0, 500, [[0, '#2a2142'], [1, '#3d2c55']]);
  ctx.fillRect(0, 0, 1280, 500);
  const r = seeded(7);
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      fillRound(ctx, 40 + x * 66, 60 + y * 66, 58, 58, 6, y % 2 === x % 2 ? '#352850' : '#30244a');
    }
  }
  // the big window onto the sleeping town
  fillRound(ctx, 300, 70, 520, 280, 10, '#14102a');
  ctx.save();
  ctx.beginPath();
  ctx.rect(310, 80, 500, 260);
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 80, 0, 340, [[0, '#0f1530'], [1, '#3a2a50']]);
  ctx.fillRect(310, 80, 500, 260);
  for (let i = 0; i < 40; i++) ellipse(ctx, 310 + r() * 500, 80 + r() * 120, r() * 1.4 + 0.4, r() * 1.4 + 0.4, 'rgba(255,240,220,0.8)');
  ellipse(ctx, 730, 130, 26, 26, '#f6e6c4');
  ellipse(ctx, 740, 124, 24, 24, '#1a1838');
  const roofs = [[310, 260, 90], [395, 230, 70], [460, 250, 110], [565, 215, 80], [640, 245, 100], [735, 225, 80]];
  roofs.forEach(([x, y, w], i) => {
    fillPoly(ctx, [[x, 340], [x, y], [x + w / 2, y - 26], [x + w, y], [x + w, 340]], i % 2 ? '#211a38' : '#261e40');
    for (let k = 0; k < 3; k++) litWindow(ctx, x + 12 + k * (w / 3.4), y + 22, 14, 18, r() > 0.55);
  });
  // the Owl Diner neon across the street keeps blinking
  const neon = Math.floor(t / 600) % 5 !== 0;
  text(ctx, 'OWL DINER', 598, 302, { size: 22, color: neon ? '#ff8a6a' : '#5a3040', weight: 'bold', font: FONT.sans });
  if (neon) glow(ctx, 660, 296, 70, 'rgba(255,120,90,0.35)');
  ctx.restore();
  ctx.strokeStyle = '#5a4470';
  ctx.lineWidth = 8;
  ctx.strokeRect(306, 76, 508, 268);
  line(ctx, 560, 76, 560, 344, '#5a4470', 6);
  // heavy curtains at the window's edges, never opened since 1978
  for (let k = 0; k < 4; k++) {
    fillRound(ctx, 306 + k * 10, 76, 12, 268, 4, k % 2 ? '#5a2430' : '#6b2f45');
    fillRound(ctx, 780 - k * 10, 76, 12, 268, 4, k % 2 ? '#5a2430' : '#6b2f45');
  }

  // ON AIR sign above the window — the focal point
  const onAir = flag('onAir');
  fillRound(ctx, 480, 18, 160, 44, 8, onAir ? '#ff4040' : '#4a1c26');
  if (onAir) glow(ctx, 560, 40, 220, 'rgba(255,70,70,0.55)');
  text(ctx, 'ON AIR', 560, 50, { size: 28, color: onAir ? '#fff2f0' : '#7a3a44', weight: 'bold', font: FONT.sans, align: 'center' });

  // record shelf on the right wall
  fillRound(ctx, 900, 90, 300, 250, 6, PAL.wood);
  for (let s = 0; s < 3; s++) {
    ctx.fillStyle = PAL.woodLite;
    ctx.fillRect(900, 160 + s * 80, 300, 8);
    for (let k = 0; k < 18; k++) {
      const h = 50 + ((k * 7 + s * 3) % 15);
      ctx.fillStyle = ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae', '#5c7fa8'][(k + s) % 6];
      ctx.fillRect(912 + k * 15.5, 160 + s * 80 - h, 12, h);
    }
  }
  // the door to the hallway
  fillRound(ctx, 1210, 150, 70, 350, 4, '#4a3348');
  ellipse(ctx, 1226, 330, 6, 6, PAL.sodium);
  // the manager's office door on the left wall, locked since the buyers came
  fillRound(ctx, 0, 160, 60, 200, 4, flag('officeOpen') ? '#14111e' : '#3a2e44');
  ellipse(ctx, 44, 270, 5, 5, flag('officeOpen') ? '#3fd0c0' : PAL.sodium);
  text(ctx, 'OFFICE', 30, 150, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // floor
  ctx.fillStyle = linear(ctx, 0, 500, 0, 640, [[0, '#4b3442'], [1, '#2a1d2a']]);
  ctx.fillRect(0, 500, 1280, 140);
  ctx.fillStyle = 'rgba(255,200,120,0.05)';
  for (let x = 0; x < 1280; x += 80) ctx.fillRect(x, 500, 2, 140);
  // desk lamp pool on the console
  glow(ctx, 520, 430, 260, 'rgba(255,190,90,0.38)');

  // couch on the left
  fillRound(ctx, 40, 400, 230, 110, 18, '#7a3a3a');
  fillRound(ctx, 30, 430, 250, 70, 16, '#8f4646');
  fillRound(ctx, 60, 440, 90, 40, 10, '#a35252');
  fillRound(ctx, 160, 440, 90, 40, 10, '#a35252');
  if (!flag('coinTaken')) {
    ellipse(ctx, 152, 482, 7, 3, '#e6e6ee');
    glow(ctx, 152, 480, 16, 'rgba(255,255,255,0.5)', 0.4 + 0.3 * Math.sin(t / 300));
  }

  // the console desk with mixer faders and the microphone
  fillPoly(ctx, [[360, 420], [780, 420], [820, 520], [320, 520]], '#3a3040');
  fillRound(ctx, 360, 408, 420, 20, 6, '#55495e');
  for (let k = 0; k < 12; k++) {
    fillRound(ctx, 384 + k * 32, 440, 8, 52, 3, '#1b1626');
    fillRound(ctx, 380 + k * 32, 452 + ((k * 13) % 30), 16, 9, 2, k % 4 === 0 ? PAL.teal : PAL.cream);
  }
  // VU meters: flat while dead, dancing when on air
  for (let k = 0; k < 2; k++) {
    fillRound(ctx, 470 + k * 110, 372, 90, 34, 5, '#e8d6ae');
    const level = onAir ? 0.5 + 0.4 * Math.sin(t / (140 + k * 40)) : -0.6;
    line(ctx, 515 + k * 110, 404, 515 + k * 110 + Math.sin(level) * 34, 404 - Math.cos(level) * 26, '#c8423a', 2);
  }
  // microphone on its boom arm
  line(ctx, 690, 410, 650, 300, '#2a2a33', 6);
  line(ctx, 650, 300, 590, 330, '#2a2a33', 6);
  fillRound(ctx, 566, 316, 34, 56, 16, '#3a3a46');
  for (let k = 0; k < 4; k++) line(ctx, 570, 328 + k * 10, 596, 328 + k * 10, '#55556a', 2);
  // Teo's spare headphones, hanging on the boom arm
  ctx.beginPath();
  ctx.arc(648, 392, 16, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = '#2a2a33';
  ctx.lineWidth = 4;
  ctx.stroke();
  fillRound(ctx, 628, 384, 8, 16, 4, '#3fd0c0');
  fillRound(ctx, 660, 384, 8, 16, 4, '#3fd0c0');
  if (!flag('mugTaken')) {
    fillRound(ctx, 410, 394, 26, 22, 4, PAL.cream);
    fillRound(ctx, 413, 400, 20, 6, 2, PAL.teal);
  }
  // the studio phone with line 2 blinking
  fillRound(ctx, 720, 384, 58, 30, 6, '#2b2b36');
  fillRound(ctx, 716, 372, 66, 14, 7, '#3b3b48');
  const ring = !flag('inesDone') && Math.floor(t / 400) % 2 === 0;
  ellipse(ctx, 768, 398, 5, 5, ring ? '#ffd040' : '#5a5030');
  if (ring) glow(ctx, 768, 398, 26, 'rgba(255,210,60,0.6)');
}

function spots() {
  const list = [
    {
      id: 'mic', name: 'microphone', shape: { x: 560, y: 300, w: 60, h: 80 }, at: [600, 545], kind: 'use',
      look: () => approach(this0(), j(flag('onAir') ? 'Warm, live, waiting. The whole town is listening.' : 'My mic. Lit faders, dead signal. Talking into it now is talking to the curtains.')),
      use: () => (flag('onAir') ? approach(this0(), j('Okay, Elm Street. Here we go.'), { update: () => (openBroadcast(), true) }) : approach(this0(), j('Testing... nothing. The transmitter is out, not the mic. Basement power, roof feed — one of them.'))),
    },
    {
      id: 'couch', name: 'couch', shape: { x: 30, y: 400, w: 250, h: 110 }, at: [190, 560], kind: 'use',
      look: () => approach(list[1], j('The couch where eleven years of night hosts napped between records.')),
      use: () => {
        if (flag('coinTaken')) return approach(list[1], j('Only crumbs and a guitar pick left in there.'));
        approach(list[1], j('Down the back of the cushions... a 1979 quarter!'), { update: () => (setFlag('coinTaken'), give('coin'), solve('coin'), true) });
      },
    },
    {
      id: 'phone', name: 'line 2', shape: { x: 712, y: 368, w: 72, h: 50 }, at: [740, 545], kind: 'talk',
      look: () => approach(list[2], j(flag('inesDone') ? 'Line 2 is quiet now. Mrs. Ines will be listening.' : 'Line 2 is blinking. At 2:40 AM that can only be Mrs. Ines.')),
      use: () => approach(list[2], { update: () => (talkToInes(), true) }),
    },
    {
      id: 'window', name: 'window over Elm Street', shape: { x: 310, y: 80, w: 500, h: 260 }, at: [470, 520], kind: 'look',
      look: () => approach(list[3], j('Elm Street asleep. Only the Owl Diner is open — Mags never closes before the station signs off.')),
      use: () => approach(list[3], j('The windows in here never opened. Something about "sound insulation" and "the 1978 incident".')),
    },
    {
      id: 'shelf', name: 'record shelf', shape: { x: 900, y: 90, w: 300, h: 250 }, at: [1040, 540], kind: 'look',
      look: () => approach(list[4], j('Our everyday records. The rare stuff — the old pressings — lives in the vault.')),
      use: () => approach(list[4], j('Nothing here I haven\'t played a hundred times. Teo\'s collection is in the vault down the hall.')),
    },
    {
      id: 'onair', name: 'ON AIR sign', shape: { x: 480, y: 18, w: 160, h: 44 }, at: [560, 520], kind: 'look',
      look: () => approach(list[5], j(flag('onAir') ? 'Red and burning. Best colour in the world.' : 'Dark. If it is still dark at 3:00, the licence lapses and the buyers get the frequency.')),
      use: () => approach(list[5], j('It lights itself when the transmitter does. I tried hitting it once. It did not help.')),
    },
    { id: 'door', name: 'hallway', shape: { x: 1206, y: 150, w: 74, h: 350 }, at: [1220, 560], kind: 'exit', to: 'hallway', dir: 0 },
  ];
  if (!flag('mugTaken')) {
    list.push({
      id: 'mug', name: 'mug', shape: { x: 404, y: 388, w: 38, h: 32 }, at: [440, 540], kind: 'use',
      look: () => approach(list[7], j('My mug. Empty, like my last three coffees.')),
      use: () => approach(list[7], j('Mine. I\'ll fill it later.'), { update: () => (setFlag('mugTaken'), give('mug'), true) }),
    });
  }
  list.push({
    id: 'faders', name: 'mixer faders', shape: { x: 380, y: 430, w: 400, h: 80 }, at: [580, 545], kind: 'use',
    look: () => approach(spotOf(list, 'faders'), j('Twelve faders, all pulled down. The desk is waiting for a voice to give it something to mix.')),
    use: () => approach(spotOf(list, 'faders'), j('I slide one up, one down. The meters stay flat — the desk is fine, the signal is not. The problem is further up the chain.')),
  });
  list.push({
    id: 'phones', name: 'spare headphones', shape: { x: 620, y: 380, w: 60, h: 40 }, at: [650, 545], kind: 'use',
    look: () => approach(spotOf(list, 'phones'), j('My spare headphones, hanging on the mic stand. Teo\'s pair, actually — I never gave them back.')),
    use: () => approach(spotOf(list, 'phones'), j('I put them on. The booth sounds like the inside of a seashell, and the dead air sounds like the sea.')),
  });
  list.push({
    id: 'curtains', name: 'curtains', shape: { x: 300, y: 70, w: 40, h: 280 }, at: [330, 545], kind: 'look',
    look: () => approach(spotOf(list, 'curtains'), j('Heavy curtains, never opened since 1978. "Sound insulation", Teo said. The town knows better.')),
    use: () => approach(spotOf(list, 'curtains'), j('I do not touch them. Some curtains have seen things.')),
  });
  list.push({
    id: 'lamp', name: 'desk lamp', shape: { x: 480, y: 400, w: 80, h: 30 }, at: [520, 545], kind: 'look',
    look: () => approach(spotOf(list, 'lamp'), j('The desk lamp. It has lit eleven years of night shifts and never once asked for a night off.')),
    use: () => approach(spotOf(list, 'lamp'), j('Warm and steady. The only light in the building that never flickers.')),
  });
  list.push({
    id: 'office', name: 'manager\'s office', shape: { x: 0, y: 160, w: 60, h: 200 }, at: [90, 560], kind: flag('officeOpen') ? 'exit' : 'use', to: flag('officeOpen') ? 'office' : undefined, dir: Math.PI,
    locked: () => !flag('officeOpen'),
    look: () => approach(spotOf(list, 'office'), j(flag('officeOpen') ? 'The manager\'s office, open from the back. His desk is still a crime scene.' : 'The manager\'s office. He locked it the day the buyers came, and took the key with him.')),
    use: () => approach(spotOf(list, 'office'), j('Locked. The manager\'s key went with him — but Teo kept a spare for the back door, somewhere out in the alley.')),
    items: {
      keys: () => approach(spotOf(list, 'office'), j('Studio keys, hallway keys, vault keys. None of them fit the manager\'s lock.')),
      servicekey: () => approach(spotOf(list, 'office'), j('This is the service key — it fits the back door in the alley, not this one.')),
    },
  });
  const spotOf = (l, id) => l.find((s) => s.id === id);
  const this0 = () => list[0];
  return list;
}

export const booth = {
  id: 'booth',
  title: 'Studio B',
  floor: [[20, 520], [1270, 520], [1270, 636], [20, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [560, 580, 1], hallway: [1180, 580, -1], office: [100, 580, 1] },
  drawBack: paintStudioB,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
