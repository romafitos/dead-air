// Pier 9, the harbour at the bottom of Elm Street: Pell's harbourmaster hut, the net shed, the pier
// bell with no clapper, Teo's dinghy MARGUERITE on its painter, and six fishing boats lost in the
// fog who steer home on WKND's three o'clock. At dawn the same pier is the finale: the fleet comes
// in, and the neighbours who remember the night walk down to meet it. The bell is the focal point.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, seeded, text, FONT } from '../art/draw.js';
import { drawPell, drawDinghy, drawFleetBoat, drawHarbourBell } from '../art/harbourfolk.js';
import { drawMags, drawRudy } from '../art/cast.js';
import { S, flag, give, has, remembers, setFlag, solve, take } from '../core/state.js';
import { approach, enqueue, say, run } from '../core/actions.js';
import { talkToPell, pellAtDawn, magsAtDawn, rudyAtDawn } from '../story/pelltalk.js';

const FLEET = [[150, 372, 0.55], [330, 352, 0.42], [560, 384, 0.6], [760, 360, 0.45], [960, 390, 0.65], [1130, 366, 0.5]];

/** How many of the six boats show a light: none in the fog, one once the bell rings, all at dawn. */
function boatsLit() {
  if (flag('dawn')) return 6;
  if (flag('onAir') && flag('bellRung')) return 4;
  return flag('bellRung') ? 1 : 0;
}

function paintSkyAndSea(ctx, t, dawn) {
  ctx.fillStyle = dawn
    ? linear(ctx, 0, 0, 0, 400, [[0, '#3a3a6a'], [0.55, '#e88a7a'], [1, '#ffd2a0']])
    : linear(ctx, 0, 0, 0, 400, [[0, '#0b1424'], [0.6, '#1e2c44'], [1, '#43506a']]);
  ctx.fillRect(0, 0, 1280, 400);
  if (dawn) {
    ellipse(ctx, 900, 330, 70, 70, '#ffe7b0');
    glow(ctx, 900, 330, 260, 'rgba(255,220,150,0.5)');
  } else {
    const r = seeded(9);
    for (let i = 0; i < 30; i++) ellipse(ctx, r() * 1280, r() * 120, r() + 0.3, r() + 0.3, 'rgba(255,240,220,0.5)');
  }
  // the sea, and the fog lying on it in long bands
  ctx.fillStyle = dawn ? linear(ctx, 0, 330, 0, 640, [[0, '#d88a80'], [1, '#3a3a5a']]) : linear(ctx, 0, 330, 0, 640, [[0, '#26324a'], [1, '#0c121e']]);
  ctx.fillRect(0, 330, 1280, 310);
  for (let k = 0; k < 5; k++) {
    const y = 340 + k * 26;
    const x = ((t / (60 + k * 20)) % 1280) - 640;
    fillRound(ctx, x, y, 1400, 14, 7, dawn ? 'rgba(255,230,210,0.12)' : 'rgba(200,210,230,0.14)');
  }
}

function paintLighthouse(ctx, t, dawn) {
  fillPoly(ctx, [[1110, 330], [1150, 330], [1142, 170], [1118, 170]], dawn ? '#f0e0d0' : '#c8c0b8');
  for (let k = 0; k < 3; k++) fillPoly(ctx, [[1112 + k * 1, 300 - k * 50], [1148 - k * 1, 300 - k * 50], [1146 - k, 284 - k * 50], [1114 + k, 284 - k * 50]], '#b5483a');
  fillRound(ctx, 1114, 150, 32, 22, 4, '#2a2a3a');
  const beam = Math.floor(t / 900) % 3 === 0;
  if (beam || dawn) glow(ctx, 1130, 160, dawn ? 40 : 120, 'rgba(255,240,180,0.6)');
  if (beam && !dawn) fillPoly(ctx, [[1130, 160], [820, 120], [820, 200]], 'rgba(255,240,180,0.08)');
}

function paintHut(ctx, dawn) {
  fillRound(ctx, 40, 250, 230, 250, 4, '#3a4a5a');
  fillPoly(ctx, [[24, 254], [155, 186], [286, 254]], '#2a3440');
  fillRound(ctx, 70, 300, 80, 70, 4, dawn ? '#9ab0c8' : '#ffcf73');
  if (!dawn) glow(ctx, 110, 335, 90, 'rgba(255,200,110,0.35)');
  fillRound(ctx, 180, 340, 60, 160, 3, '#22303c');
  fillRound(ctx, 52, 214 + 50, 206, 26, 4, '#1b2430');
  text(ctx, 'PIER 9 · HARBOURMASTER', 155, 283, { size: 14, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // a radio on the sill, tuned to 88.1, dark or singing
  fillRound(ctx, 84, 352, 52, 16, 3, '#6a4630');
  ellipse(ctx, 124, 360, 4, 4, flag('onAir') ? PAL.onAir : '#3a2a2a');
}

function paintShedAndStairs(ctx) {
  fillRound(ctx, 290, 330, 130, 170, 4, '#5a4636');
  fillPoly(ctx, [[280, 334], [355, 296], [430, 334]], '#3a2c22');
  for (let k = 0; k < 4; k++) line(ctx, 300, 360 + k * 30, 410, 372 + k * 26, 'rgba(200,190,150,0.35)', 2);
  if (!flag('hookTaken')) {
    line(ctx, 426, 500, 452, 300, '#a8865a', 5);
    line(ctx, 452, 300, 462, 290, PAL.steelLite, 4);
    line(ctx, 452, 300, 466, 306, PAL.steelLite, 4);
  }
  // the steps up to Elm Street
  for (let k = 0; k < 6; k++) fillRound(ctx, 480 + k * 6, 470 - k * 20, 90 - k * 12, 20, 2, k % 2 ? '#4a4458' : '#3e3a4c');
  text(ctx, 'ELM ST ↑', 520, 340, { size: 15, color: PAL.sodium, weight: 'bold', font: FONT.sans, align: 'center' });
}

function paintPier(ctx) {
  ctx.fillStyle = '#4a3828';
  ctx.fillRect(0, 500, 920, 140);
  for (let x = 0; x < 920; x += 46) line(ctx, x, 500, x - 20, 640, 'rgba(20,14,10,0.5)', 2);
  fillRound(ctx, 0, 494, 920, 10, 3, '#6a5038');
  for (let x = 40; x < 920; x += 160) fillRound(ctx, x, 620, 22, 30, 3, '#2a2018');
  // a mooring bollard and the dinghy's painter running from it
  fillRound(ctx, 880, 470, 30, 34, 8, '#2a2a33');
}

function paintPier9(ctx, t) {
  const dawn = flag('dawn');
  paintSkyAndSea(ctx, t, dawn);
  paintLighthouse(ctx, t, dawn);
  const lit = boatsLit();
  FLEET.forEach(([x, y, s], i) => {
    const home = dawn ? 40 + i * 6 : 0;
    drawFleetBoat(ctx, x, y + home, s * (dawn ? 1.25 : 1), t, i < lit, i);
  });
  paintHut(ctx, dawn);
  paintShedAndStairs(ctx);
  paintPier(ctx);
  line(ctx, 895, 486, 980 + (flag('dinghyIn') ? 0 : 14), 520, '#c8b48a', 2);
  drawDinghy(ctx, 1040, 548, t, flag('dinghyIn'), flag('seatOpen'));
  drawHarbourBell(ctx, 760, 500, t, flag('bellRung'), flag('bellRung') && Math.floor(t / 4000) % 3 === 0);
  if (dawn) text(ctx, 'DAWN · PIER 9 · ALL SIX HOME', 640, 186, { size: 18, color: '#5a2a3a', weight: 'bold', font: FONT.sans, align: 'center' });
}

function actors(t) {
  const list = [{ y: 560, draw: (ctx) => drawPell(ctx, flag('dawn') ? 640 : 220, 560, 1, t, false, flag('dawn') || remembers('pell', 'band')) }];
  if (flag('dawn')) {
    if (remembers('mags', 'photo') || remembers('mags', 'kind')) list.push({ y: 575, draw: (ctx) => drawMags(ctx, 340, 575, 0.95, t, false, true) });
    if (flag('rudyAwake')) list.push({ y: 590, draw: (ctx) => drawRudy(ctx, 830, 590, 0.95, t, true, false) });
  }
  return list;
}

function nightSpots(list, at) {
  list.push({
    id: 'pell', name: 'Pell', shape: { x: 170, y: 320, w: 100, h: 240 }, at: [300, 570], kind: 'talk',
    look: () => approach(at('pell'), j('Pell, harbourmaster on nights. Yellow oilskin, a drumstick behind one ear. He has not taken his eyes off the fog.')),
    use: () => approach(at('pell'), run(() => talkToPell())),
    items: {
      photo: () => approach(at('pell'), run(() => talkToPell('photo'))),
      record: () => approach(at('pell'), run(() => talkToPell('record'))),
      tidetable: () => approach(at('pell'), run(() => talkToPell('tidetable'))),
      clapper: () => approach(at('pell'), run(() => talkToPell('clapper'))),
    },
  });
  list.push({
    id: 'shed', name: 'net shed', shape: { x: 290, y: 290, w: 180, h: 210 }, at: [380, 540], kind: 'use',
    look: () => approach(at('shed'), j(flag('hookTaken') ? 'Nets, floats, and a gap where the boathook leaned.' : 'The net shed. A long boathook leans against it, brass hook up.')),
    use: () => approach(at('shed'), ...(flag('hookTaken')
      ? [j('Nets and floats. Nothing else I can carry.')]
      : [j('One boathook, borrowed from the harbour. Pell will not mind. Probably.'), run(() => (give('boathook'), setFlag('hookTaken'), solve('hook')))])),
  });
  list.push({
    id: 'dinghy', name: 'dinghy MARGUERITE', shape: { x: 950, y: 500, w: 190, h: 70 }, at: [880, 560], kind: 'use',
    look: () => approach(at('dinghy'), j(flag('seatOpen') ? 'MARGUERITE, open and empty now. Teo named her after somebody. Marguerite. M.' : 'Teo\'s dinghy, MARGUERITE. A locker under the seat with a padlock shaped like a little boat.')),
    use: () => approach(at('dinghy'), j(flag('dinghyIn') ? 'The seat locker has a little boat-shaped padlock. I have seen that shape tonight.' : 'She is drifting at the end of her rope, just out of reach.')),
    items: {
      boathook: () => approach(at('dinghy'), ...(flag('dinghyIn')
        ? [j('She is already alongside.')]
        : [j('Hook the gunwale... and pull. Come here, MARGUERITE.'), run(() => (setFlag('dinghyIn'), take('boathook'), solve('dinghy'))), j('Alongside. The seat locker has a padlock shaped like a little boat.')])),
      roofkey: () => approach(at('dinghy'), ...(!flag('dinghyIn')
        ? [j('The little boat key would fit — if I could reach her.')]
        : flag('seatOpen')
          ? [j('Already open.')]
          : [j('Teo used one key shape for everything he loved. Click.'), run(() => (setFlag('seatOpen'), give('clapper'), give('tidetable'), solve('seatbox'))), j('The bell clapper, wrapped in an oilcloth, and Teo\'s tide table. \"3:00 AM — two bells, then the song.\"')])),
    },
  });
  list.push({
    id: 'bell', name: 'pier bell', shape: { x: 720, y: 340, w: 80, h: 160 }, at: [760, 560], kind: 'use',
    look: () => approach(at('bell'), j(flag('bellRung') ? 'The pier bell, whole again. Its note hangs over the water.' : 'The pier bell. Someone took the clapper out, carefully, and wrapped the hook in cloth.')),
    use: () => approach(at('bell'), j(flag('bellRung') ? 'I ring it once more, softly. Out in the fog, a light blinks back.' : 'No clapper. It just hangs there, holding its note in.')),
    items: {
      clapper: () => approach(at('bell'), j('Clapper on the hook. Two bells, like Teo wrote.'), run(() => (take('clapper'), setFlag('bellRung'), solve('bell'))), say('radio', '— dong... dong —', 1600), say('pell', flag('onAir') ? 'And the radio is singing too! They will hear us in every wheelhouse.' : 'One light! One boat heard it. The rest need it on the radio, Juno — 88.1, at three.')),
    },
  });
  list.push({
    id: 'fleet', name: 'boats in the fog', shape: { x: 100, y: 270, w: 1100, h: 70 }, at: [640, 560], kind: 'look',
    look: () => approach(at('fleet'), j(boatsLit() ? `${boatsLit()} of six masthead lights, blinking back through the fog.` : 'Six boats out there, Pell says. I cannot see one light.')),
    use: () => approach(at('fleet'), j('I wave. The fog does not wave back.')),
  });
  list.push({
    id: 'lighthouse', name: 'lighthouse', shape: { x: 1100, y: 140, w: 60, h: 190 }, at: [860, 560], kind: 'look',
    look: () => approach(at('lighthouse'), j('The lighthouse turns once every three seconds. In fog this thick it is a rumour, not a light.')),
    use: () => approach(at('lighthouse'), j('Far across the water. The pier stops here, and so do I.')),
  });
  list.push({
    id: 'window', name: 'hut radio', shape: { x: 70, y: 300, w: 80, h: 70 }, at: [200, 560], kind: 'look',
    look: () => approach(at('window'), j(flag('onAir') ? 'Pell\'s radio, glowing red. That is my voice in there.' : 'Pell\'s radio on the sill, tuned to 88.1, playing my dead air to an empty harbour.')),
    use: () => approach(at('window'), j('It is his radio. The fix is up at the station, not in here.')),
  });
}

function dawnSpots(list, at) {
  list.push({ id: 'pell', name: 'Pell', shape: { x: 590, y: 350, w: 100, h: 210 }, at: [540, 580], kind: 'talk', look: () => approach(at('pell'), j('Pell, watching his boats come in, both hands in the air.')), use: () => approach(at('pell'), run(() => pellAtDawn())) });
  if (remembers('mags', 'photo') || remembers('mags', 'kind')) list.push({ id: 'mags', name: 'Mags', shape: { x: 290, y: 380, w: 100, h: 195 }, at: [440, 590], kind: 'talk', look: () => approach(at('mags'), j('Mags, on the pier in her apron, at dawn. I have never seen her outside the diner.')), use: () => approach(at('mags'), run(() => magsAtDawn())) });
  if (flag('rudyAwake')) list.push({ id: 'rudy', name: 'Rudy', shape: { x: 780, y: 380, w: 100, h: 210 }, at: [740, 600], kind: 'talk', look: () => approach(at('rudy'), j('Rudy, awake, with a mop over his shoulder like a fishing rod.')), use: () => approach(at('rudy'), run(() => rudyAtDawn())) });
  list.push({
    id: 'fleet', name: 'the fleet, home', shape: { x: 100, y: 300, w: 1100, h: 90 }, at: [640, 580], kind: 'use',
    look: () => approach(at('fleet'), j('All six, home on the morning tide. Every masthead light still burning.')),
    use: () => approach(at('fleet'), j('Okay. That is the night. Let\'s do it again some time.'), run(() => setFlag('again'))),
  });
  list.push({ id: 'up', name: 'Elm Street', shape: { x: 480, y: 360, w: 90, h: 130 }, at: [520, 540], kind: 'exit', to: 'street', dir: -Math.PI / 2 });
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  if (flag('dawn')) dawnSpots(list, at);
  else {
    list.push({ id: 'up', name: 'Elm Street', shape: { x: 480, y: 360, w: 90, h: 130 }, at: [520, 540], kind: 'exit', to: 'street', dir: -Math.PI / 2 });
    nightSpots(list, at);
  }
  return list;
}

/** The first walk down the steps: Pell says hello. At dawn he says something else. */
function arrive() {
  if (flag('dawn')) enqueue(run(() => pellAtDawn()));
  else if (!flag('pellMet') && !has('tidetable')) enqueue(say('pell', 'Juno? From the radio? Then you know why my harbour is this quiet.', 3200));
  S.facing = 1;
}

export const harbour = {
  id: 'harbour',
  title: 'Pier 9',
  floor: [[30, 520], [900, 520], [900, 636], [30, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [560, 560, 1], street: [560, 560, 1] },
  drawBack: paintPier9,
  spots,
  actors,
  enter: arrive,
};

const j = (w) => say('juno', w);
