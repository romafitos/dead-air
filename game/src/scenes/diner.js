// The Owl Diner: counter, coffee pot on the hot plate, the pie case, the jukebox that only
// plays one song, and Mags behind the counter. The warm counter lamp is the focal point.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, text, FONT } from '../art/draw.js';
import { drawMags } from '../art/cast.js';
import { flag, give, setFlag, solve, take, remembers } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';
import { talkToMags } from '../story/talk.js';

const j = (w) => say('juno', w);

function drawBack(ctx, t) {
  // checkerboard-free: teal walls, cream stripe, warm lamps
  ctx.fillStyle = linear(ctx, 0, 0, 0, 470, [[0, '#1f4a4a'], [1, '#2e6060']]);
  ctx.fillRect(0, 0, 1280, 470);
  ctx.fillStyle = PAL.cream;
  ctx.fillRect(0, 300, 1280, 14);
  // windows to Elm Street, the WKND sign visible across
  for (let k = 0; k < 2; k++) {
    fillRound(ctx, 60 + k * 230, 70, 200, 190, 8, '#141a30');
    text(ctx, 'WKND', 160 + k * 230 - (k ? 300 : 0) + (k ? 300 : 0), 150, { size: 26, color: flag('onAir') ? '#ff6a5a' : '#4a3040', weight: 'bold', font: FONT.sans, align: 'center' });
  }
  // menu board
  fillRound(ctx, 560, 60, 260, 150, 6, '#1b1626');
  ['COFFEE ......... 1.00', 'PIE OF THE NIGHT 2.50', 'EGGS ANY WAY ... 3.00', 'RADIO SPECIAL ... ?'].forEach((s, i) => text(ctx, s, 580, 96 + i * 30, { size: 16, color: '#ffe2a8', font: FONT.mono }));
  // hanging lamps
  for (let k = 0; k < 3; k++) {
    line(ctx, 420 + k * 260, 0, 420 + k * 260, 60, '#222', 3);
    fillPoly(ctx, [[395 + k * 260, 80], [445 + k * 260, 80], [432 + k * 260, 60], [408 + k * 260, 60]], '#c8423a');
    glow(ctx, 420 + k * 260, 100, 200, 'rgba(255,200,120,0.3)');
  }
  // the jukebox
  fillRound(ctx, 1060, 150, 160, 320, 70, '#8a3f36');
  fillRound(ctx, 1080, 180, 120, 120, 50, '#ffcf73');
  glow(ctx, 1140, 240, 120, 'rgba(255,190,90,0.4)');
  for (let k = 0; k < 5; k++) fillRound(ctx, 1090, 320 + k * 22, 100, 12, 4, k === 2 ? '#3fd0c0' : '#5a2a2a');
  // the counter
  fillPoly(ctx, [[0, 380], [960, 380], [990, 470], [0, 470]], '#c8423a');
  fillRound(ctx, 0, 368, 980, 18, 4, '#e8d6ae');
  for (let k = 0; k < 6; k++) {
    line(ctx, 80 + k * 150, 470, 80 + k * 150, 530, '#9a9aa8', 6);
    ellipse(ctx, 80 + k * 150, 470, 30, 10, '#c8423a');
  }
  // coffee pot on the hot plate
  fillRound(ctx, 140, 350, 70, 18, 3, '#2a2a33');
  ellipse(ctx, 175, 350, 6, 3, '#ff6040');
  fillPoly(ctx, [[150, 350], [200, 350], [194, 300], [156, 300]], 'rgba(200,230,255,0.4)');
  fillPoly(ctx, [[152, 350], [198, 350], [195, 326], [155, 326]], '#4a2a18');
  fillRound(ctx, 160, 290, 30, 14, 4, '#2a2a33');
  for (let k = 0; k < 3; k++) line(ctx, 168 + k * 8, 284 - ((t / 40 + k * 20) % 30), 170 + k * 8, 276 - ((t / 40 + k * 20) % 30), 'rgba(255,255,255,0.4)', 2);
  // pie case
  fillRound(ctx, 760, 300, 160, 70, 8, 'rgba(220,240,255,0.25)');
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  fillPoly(ctx, [[780, 360], [850, 360], [815, 320]], '#e7b56b');
  fillPoly(ctx, [[790, 356], [840, 356], [815, 326]], '#b8364a');
  // floor
  ctx.fillStyle = linear(ctx, 0, 470, 0, 640, [[0, '#6a5050'], [1, '#2e2226']]);
  ctx.fillRect(0, 470, 1280, 170);
  for (let x = 0; x < 1280; x += 60) line(ctx, x, 470, x - 80, 640, 'rgba(0,0,0,0.15)', 2);
  // door back to the street (left)
  fillRound(ctx, 0, 330, 40, 140, 3, '#141a30');
}

function actors(t) {
  return [{ y: 380, draw: (ctx) => drawMags(ctx, 540, 380, 1, t, false, remembers('mags', 'kind')) }];
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'out', name: 'Elm Street', shape: { x: 0, y: 320, w: 60, h: 300 }, at: [40, 590], kind: 'exit', to: 'street', dir: Math.PI });
  list.push({
    id: 'mags', name: 'Mags', shape: { x: 480, y: 150, w: 120, h: 230 }, at: [560, 540], kind: 'talk',
    look: () => approach(at('mags'), j('Mags. Owns the Owl, cooks everything, has opinions about all of it. Forty years on Elm Street.')),
    use: () => approach(at('mags'), run(() => talkToMags())),
    items: {
      record: () => approach(at('mags'), run(() => talkToMags('record'))),
      logpage: () => approach(at('mags'), run(() => talkToMags('logpage'))),
      mug: () => approach(at('mags'), say('mags', 'Pot\'s right there, honey. Help yourself. Night shift rules.')),
      coffee: () => approach(at('mags'), say('mags', 'I don\'t drink it after midnight. I just make it.')),
    },
  });
  list.push({
    id: 'pot', name: 'coffee pot', shape: { x: 140, y: 280, w: 80, h: 90 }, at: [180, 540], kind: 'use',
    look: () => approach(at('pot'), j('A full pot on the hot plate. It has been brewing since the Carter administration.')),
    use: () => approach(at('pot'), j('I need something to pour it into.')),
    items: {
      mug: () => approach(at('pot'), j('Fill her up.'), run(() => (take('mug'), give('coffee'), solve('coffee'))), say('mags', 'On the house, Juno. Always is.')),
    },
  });
  list.push({
    id: 'pie', name: 'pie case', shape: { x: 760, y: 300, w: 160, h: 70 }, at: [840, 540], kind: 'use',
    look: () => approach(at('pie'), j('Rhubarb pie under glass. Mags guards it the way the gull guards the roof.')),
    use: () => approach(at('pie'), say('mags', flag('pieGiven') ? 'One slice a night, Juno.' : 'Hands off my case. Ask nicely.')),
  });
  list.push({
    id: 'jukebox', name: 'jukebox', shape: { x: 1060, y: 150, w: 160, h: 320 }, at: [1120, 560], kind: 'use',
    look: () => approach(at('jukebox'), j('The Owl\'s jukebox. Every slot but one is empty. Slot C3: "Slow Boats — side B (missing)".')),
    use: () => approach(at('jukebox'), say('mags', 'It hasn\'t played since the record went missing, honey. Leave it be.')),
    items: {
      record: () => approach(at('jukebox'), j('It belongs on the radio, not in here. Mags should hear it the way Teo meant: at three.')),
    },
  });
  list.push({
    id: 'menu', name: 'menu board', shape: { x: 560, y: 60, w: 260, h: 150 }, at: [690, 540], kind: 'look',
    look: () => approach(at('menu'), j('"Radio Special: ?" Mags changes it every night to whatever I played last.')),
    use: () => approach(at('menu'), j('It is chalk. I would only smudge it.')),
  });
  return list;
}

export const diner = {
  id: 'diner',
  title: 'Owl Diner',
  floor: [[20, 530], [1260, 530], [1260, 636], [20, 636]],
  depth: { far: 510, near: 640 },
  entries: { default: [100, 590, 1], street: [100, 590, 1] },
  drawBack,
  spots,
  actors,
};
