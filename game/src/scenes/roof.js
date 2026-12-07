// The roof: the WKND mast against the night, the transmitter box (with a gull nesting on it),
// Teo's toolbox, and the whole sleeping town below. The mast light is the focal point.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, litWindow, seeded, text, FONT } from '../art/draw.js';
import { drawGull } from '../art/cast.js';
import { flag, give, setFlag, solve, take, remember } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';


function paintRoofMast(ctx, t) {
  const r = seeded(99);
  ctx.fillStyle = linear(ctx, 0, 0, 0, 460, [[0, '#0c1028'], [0.7, '#2b2448'], [1, '#5a3a5a']]);
  ctx.fillRect(0, 0, 1280, 460);
  for (let i = 0; i < 90; i++) ellipse(ctx, r() * 1280, r() * 300, r() * 1.5 + 0.3, r() * 1.5 + 0.3, 'rgba(255,245,230,0.85)');
  // town skyline below the parapet
  for (let i = 0; i < 16; i++) {
    const x = i * 84;
    const h = 60 + r() * 90;
    fillRound(ctx, x, 460 - h, 80, h, 2, i % 2 ? '#1d1734' : '#231c3c');
    for (let k = 0; k < 4; k++) litWindow(ctx, x + 10 + (k % 2) * 34, 470 - h + 14 + Math.floor(k / 2) * 30, 14, 16, r() > 0.6);
  }
  // the mast: a lattice tower
  const mx = 860;
  fillPoly(ctx, [[mx - 50, 470], [mx - 6, 40], [mx + 6, 40], [mx + 50, 470]], 'rgba(0,0,0,0)');
  line(ctx, mx - 50, 470, mx - 6, 40, '#8c93a8', 6);
  line(ctx, mx + 50, 470, mx + 6, 40, '#8c93a8', 6);
  for (let k = 0; k < 10; k++) {
    const y0 = 470 - k * 43;
    const w0 = 50 - k * 4.4;
    line(ctx, mx - w0, y0, mx + w0 - 4.4, y0 - 43, '#6d7488', 3);
    line(ctx, mx + w0, y0, mx - w0 + 4.4, y0 - 43, '#6d7488', 3);
  }
  const onAir = flag('onAir');
  const blink = onAir || Math.floor(t / 900) % 2 === 0;
  ellipse(ctx, mx, 36, 9, 9, blink ? '#ff4040' : '#5a1a1a');
  if (blink) glow(ctx, mx, 36, onAir ? 160 : 70, 'rgba(255,60,60,0.6)');
  if (onAir) {
    for (let k = 1; k <= 3; k++) {
      const rad = ((t / 12 + k * 80) % 240) + 20;
      ctx.beginPath();
      ctx.arc(mx, 36, rad, Math.PI * 1.1, Math.PI * 1.9);
      ctx.strokeStyle = `rgba(63,208,192,${1 - rad / 260})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  // mast clamp where the feed attaches
  fillRound(ctx, mx - 26, 380, 52, 26, 4, flag('clampTight') ? '#c8ccd8' : '#9a6a4a');
  text(ctx, flag('clampTight') ? 'TIGHT' : 'LOOSE', mx, 398, { size: 12, color: '#1b1630', weight: 'bold', font: FONT.sans, align: 'center' });
  // the roof deck and parapet
  ctx.fillStyle = linear(ctx, 0, 460, 0, 640, [[0, '#4a3a48'], [1, '#231a26']]);
  ctx.fillRect(0, 460, 1280, 180);
  fillRound(ctx, 0, 452, 1280, 18, 2, '#5a4a58');
  // roof door hut
  fillRound(ctx, 40, 300, 170, 200, 4, '#3a2e44');
  fillRound(ctx, 80, 350, 80, 150, 3, flag('roofOpen') ? '#14111e' : '#6a4630');
  glow(ctx, 120, 420, 90, 'rgba(255,210,140,0.25)');
  // transmitter box, with the feed socket
  fillRound(ctx, 560, 400, 170, 120, 6, '#5d6478');
  fillRound(ctx, 576, 416, 60, 30, 3, '#1b1626');
  ellipse(ctx, 700, 470, 14, 14, flag('feedIn') ? '#d27a3c' : '#1b1626');
  text(ctx, 'WKND TX · 88.1', 645, 504, { size: 14, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  if (flag('feedIn')) {
    ctx.beginPath();
    ctx.moveTo(700, 470);
    ctx.bezierCurveTo(760, 520, 800, 430, mx - 20, 400);
    ctx.strokeStyle = '#d27a3c';
    ctx.lineWidth = 5;
    ctx.stroke();
  } else {
    // the old feed, chewed
    line(ctx, 700, 470, 740, 486, '#7a4a2a', 5);
    line(ctx, mx - 20, 402, mx - 60, 430, '#7a4a2a', 5);
  }
  // Teo's toolbox
  fillRound(ctx, 1040, 470, 140, 70, 6, '#b5583a');
  fillRound(ctx, 1080, 456, 60, 16, 6, '#8a3f36');
  if (flag('toolboxOpen') && !flag('wrenchTaken')) fillRound(ctx, 1060, 474, 70, 10, 4, PAL.steelLite);
  // a dead gull feather by the toolbox, white against the deck
  fillPoly(ctx, [[1200, 540], [1230, 516], [1236, 540], [1214, 548]], '#efefef');
  line(ctx, 1214, 548, 1224, 522, '#9ea4b0', 2);
}

function actors(t) {
  if (flag('gullGone')) return [];
  return [{ y: 400, draw: (ctx) => drawGull(ctx, 640, 404, 1.2, t, flag('gullFed')) }];
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'down', name: 'hallway', shape: { x: 70, y: 340, w: 100, h: 160 }, at: [130, 560], kind: 'exit', to: 'hallway', dir: Math.PI / 2 });
  if (!flag('gullGone')) {
    list.push({
      id: 'gull', name: 'gull', shape: { x: 580, y: 330, w: 130, h: 80 }, at: [560, 560], kind: 'talk',
      look: () => approach(at('gull'), j('A herring gull, nesting on the transmitter box. It has eaten half the feed cable already.')),
      use: () => approach(at('gull'), say('gull', 'KYAAA!'), j('It is guarding the box like Rudy guards his cart.')),
      items: {
        pie: () => approach(at('gull'), j('Here. For whoever is hungrier than me.'), run(() => (take('pie'), setFlag('gullFed'), remember('mags', 'pie'))), say('gull', 'Kyow!'), run(() => (setFlag('gullGone'), solve('gull'))), j('It took the pie and flew to the diner sign. Mags was right about who was hungrier.')),
        coffee: () => approach(at('gull'), j('A caffeinated gull is the last thing this roof needs.')),
      },
    });
  }
  list.push({
    id: 'tx', name: 'transmitter box', shape: { x: 560, y: 400, w: 170, h: 120 }, at: [650, 570], kind: 'use',
    look: () => approach(at('tx'), j(flag('feedIn') ? 'The patched feed runs from the box to the mast clamp.' : 'The feed cable socket. The old cable is chewed through — gull work.')),
    use: () => {
      if (!flag('gullGone')) return approach(at('tx'), say('gull', 'KYAAA!'), j('Not while the gull is sitting on it.'));
      approach(at('tx'), j(flag('feedIn') ? 'Feed is in. Check the clamp on the mast.' : 'Empty socket. I need a new feed cable.'));
    },
    items: {
      cable: () => {
        if (!flag('gullGone')) return approach(at('tx'), say('gull', 'KYAAA!'), j('The gull will take my fingers with the cable.'));
        approach(at('tx'), j('One end in the box, the other up to the mast clamp.'), run(() => (take('cable'), setFlag('feedIn'), solve('feed'))), ...finishCheck());
      },
      wire: () => approach(at('tx'), j('Bare copper in the rain? It needs wrapping first. Tape.')),
    },
  });
  list.push({
    id: 'clamp', name: 'mast clamp', shape: { x: 820, y: 360, w: 80, h: 60 }, at: [860, 560], kind: 'use',
    look: () => approach(at('clamp'), j(flag('clampTight') ? 'Tight.' : 'The feed clamp wobbles. Teo\'s log said it: 10mm.')),
    use: () => approach(at('clamp'), j(flag('clampTight') ? 'It is not going anywhere now.' : 'My fingers cannot turn it. A 10mm wrench could.')),
    items: {
      wrench: () => {
        if (!flag('feedIn')) return approach(at('clamp'), j('Nothing to clamp yet — no feed cable on it.'));
        approach(at('clamp'), j('Ten millimetres, a quarter turn, another...'), run(() => (setFlag('clampTight'), solve('clamp'))), ...finishCheck());
      },
    },
  });
  list.push({
    id: 'toolbox', name: 'Teo\'s toolbox', shape: { x: 1040, y: 450, w: 140, h: 90 }, at: [1100, 580], kind: 'use',
    look: () => approach(at('toolbox'), j('Teo\'s red toolbox. Eleven years on the roof and it still has his initials.')),
    use: () => {
      if (flag('wrenchTaken')) return approach(at('toolbox'), j('Screwdrivers, a dead gull feather, a postcard from Mags.'));
      approach(at('toolbox'), j('A 10mm wrench, right on top. Like he left it for me.'), run(() => (setFlag('toolboxOpen'), setFlag('wrenchTaken'), give('wrench'))));
    },
  });
  list.push({
    id: 'mast', name: 'WKND mast', shape: { x: 800, y: 20, w: 120, h: 340 }, at: [880, 560], kind: 'look',
    look: () => approach(at('mast'), j(flag('onAir') ? 'Singing. Eighty-eight point one, all the way to the harbour.' : 'Eighty metres of lattice and one blinking red light. Our whole voice goes up this.')),
    use: () => approach(at('mast'), j('I am not climbing it. The clamp is low enough to reach.')),
  });
  list.push({
    id: 'town', name: 'sleeping town', shape: { x: 220, y: 400, w: 330, h: 60 }, at: [400, 560], kind: 'look',
    look: () => approach(at('town'), j('The whole town below, one lit window at a time. Mrs. Ines on Elm, the bakery van driver on his run, Dex somewhere on Route 9 — all of them listening to nothing right now, because of me.')),
    use: () => approach(at('town'), j('I lean on the parapet for one breath. The town is patient. The town has always been patient. Then I get back to work.')),
  });
  list.push({
    id: 'stars', name: 'night sky', shape: { x: 0, y: 0, w: 500, h: 180 }, at: [250, 560], kind: 'look',
    look: () => approach(at('stars'), j('Ninety stars and one blinking mast light. Teo used to say the mast was the ninety-first star — the one that talked back.')),
    use: () => approach(at('stars'), j('I count to ten, the way Teo taught me, and the sky does not hurry. Neither do I.')),
  });
  list.push({
    id: 'hut', name: 'roof door hut', shape: { x: 40, y: 300, w: 170, h: 200 }, at: [130, 560], kind: 'look',
    look: () => approach(at('hut'), j('The roof door hut, where Teo kept his toolbox and his thermos. The door sticks in the rain, and the rain never asks permission.')),
    use: () => approach(at('hut'), j('It is just a hut. The toolbox is what matters, and it is already out on the deck.')),
  });
  list.push({
    id: 'feather', name: 'gull feather', shape: { x: 1196, y: 510, w: 44, h: 42 }, at: [1218, 560], kind: 'look',
    look: () => approach(at('feather'), j('A gull feather by the toolbox, white against the deck. The gull has been here longer than I have, and it is not leaving first.')),
    use: () => approach(at('feather'), j('I leave it. Some evidence you do not bag.')),
  });
  return list;
}

/** When the feed is in, the clamp is tight and the fuse box is live, the station goes back on air. */
function finishCheck() {
  let line = '';
  return [
    run(() => {
      if (flag('onAir')) return;
      if (flag('feedIn') && flag('clampTight') && flag('fuseIn')) {
        setFlag('onAir');
        line = 'The mast light burns steady red. WKND 88.1 is ON AIR. Back to the booth before three!';
      } else if (!flag('fuseIn')) line = 'Feed and clamp are good, but no current. TX MAIN in the basement is still blown.';
      else if (!flag('clampTight')) line = 'The feed is in. The clamp on the mast is still loose.';
      else line = 'Clamp is tight. Now the feed cable.';
    }),
    { start() {}, update: () => true },
    lazySay(() => line),
  ];
}

/** A spoken line whose words are decided when the step runs, not when the queue is built. */
function lazySay(words) {
  let inner = null;
  return {
    start() {
      inner = say('juno', words());
      inner.start();
    },
    update: (dt) => inner.update(dt),
  };
}

export const roof = {
  id: 'roof',
  title: 'Roof',
  floor: [[200, 520], [1260, 520], [1260, 636], [60, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [160, 580, 1], hallway: [160, 580, 1] },
  drawBack: paintRoofMast,
  spots,
  actors,
};

const j = (w) => say('juno', w);
