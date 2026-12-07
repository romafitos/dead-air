// The Owl Diner: counter, coffee pot on the hot plate, the pie case, the jukebox that only
// plays one song, and Mags behind the counter. The warm counter lamp is the focal point.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, text, FONT } from '../art/draw.js';
import { drawMags } from '../art/cast.js';
import { flag, give, setFlag, solve, take, remembers } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';
import { slowBoats } from '../audio/radio.js';
import { talkToMags } from '../story/talk.js';


function paintOwlDiner(ctx, t) {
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
  if (flag('jukeFixed')) glow(ctx, 1140, 240, 150, 'rgba(255,190,90,0.5)');
  // the back door to the alley, on the right wall past the jukebox
  fillRound(ctx, 1240, 300, 40, 170, 4, '#1e3a3a');
  fillRound(ctx, 1248, 312, 24, 110, 3, '#ffd890');
  glow(ctx, 1260, 380, 60, 'rgba(255,200,120,0.25)');
  text(ctx, 'ALLEY', 1260, 292, { size: 12, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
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
  // the napkin dispenser on the counter
  fillRound(ctx, 950, 340, 40, 30, 4, '#8c93a8');
  fillPoly(ctx, [[958, 340], [982, 340], [982, 326], [958, 326]], PAL.paper);
  // the cash register, older than the diner itself
  fillRound(ctx, 300, 330, 70, 40, 6, '#5d6478');
  fillRound(ctx, 312, 306, 46, 26, 4, '#2b2b36');
  text(ctx, '$0.00', 335, 324, { size: 13, color: '#3fd0c0', weight: 'bold', font: FONT.mono, align: 'center' });
  fillRound(ctx, 310, 340, 50, 8, 2, '#8c93a8');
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
  list.push({ id: 'back', name: 'alley', shape: { x: 1240, y: 300, w: 40, h: 170 }, at: [1200, 560], kind: 'exit', to: 'alley', dir: 0 });
  list.push({
    id: 'mags', name: 'Mags', shape: { x: 480, y: 150, w: 120, h: 230 }, at: [560, 540], kind: 'talk',
    look: () => approach(at('mags'), j('Mags. Owns the Owl, cooks everything, has opinions about all of it. Forty years on Elm Street.')),
    use: () => approach(at('mags'), run(() => talkToMags())),
    items: {
      record: () => approach(at('mags'), run(() => talkToMags('record'))),
      logpage: () => approach(at('mags'), run(() => talkToMags('logpage'))),
      photo: () => approach(at('mags'), run(() => talkToMags('photo'))),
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
    look: () => approach(at('jukebox'), j(flag('jukeFixed') ? 'The jukebox, playing again at last. Slot C3 glows warm.' : 'The Owl\'s jukebox. Every slot but one is empty. Slot C3: "Slow Boats — side B (missing)".')),
    use: () => approach(at('jukebox'), say('mags', flag('jukeFixed') ? 'Hear that? That is my song, honey. That is OUR song.' : 'It hasn\'t played since the record went missing, honey. Leave it be.')),
    items: {
      record: () => approach(at('jukebox'), j('It belongs on the radio, not in here. Mags should hear it the way Teo meant: at three.')),
      sideb: () => approach(at('jukebox'), j('Side B slides into slot C3 like it never left...'), run(() => (take('sideb'), setFlag('jukeFixed'), solve('jukebox'), slowBoats())), say('mags', 'That sound... that is my voice. Forty years, and it still knows the words.')),
    },
  });
  list.push({
    id: 'menu', name: 'menu board', shape: { x: 560, y: 60, w: 260, h: 150 }, at: [690, 540], kind: 'look',
    look: () => approach(at('menu'), j('"Radio Special: ?" Mags changes it every night to whatever I played last.')),
    use: () => approach(at('menu'), j('It is chalk. I would only smudge it.')),
  });
  list.push({
    id: 'stools', name: 'counter stools', shape: { x: 60, y: 460, w: 900, h: 60 }, at: [480, 560], kind: 'look',
    look: () => approach(at('stools'), j('Six stools, one for each regular. Rudy\'s is the third from the left — he has not sat in it since \'09, and Mags still wipes it first.')),
    use: () => approach(at('stools'), j('I sit for exactly one second. The vinyl is warm from the lamps. Then I remember the clock.')),
  });
  list.push({
    id: 'lamps', name: 'hanging lamps', shape: { x: 400, y: 0, w: 500, h: 110 }, at: [650, 560], kind: 'look',
    look: () => approach(at('lamps'), j('Three hanging lamps over the counter, all burning the same warm red. Mags says a diner is only as good as its light, and the Owl\'s light has never gone out.')),
    use: () => approach(at('lamps'), j('Warm and steady. If the station had light like this, the transmitter would never have died.')),
  });
  list.push({
    id: 'napkins', name: 'napkin dispenser', shape: { x: 950, y: 320, w: 40, h: 50 }, at: [970, 560], kind: 'look',
    look: () => approach(at('napkins'), j('The napkin dispenser. Mags refills it every night, and every night it is empty by three. The town eats with its hands and its heart.')),
    use: () => approach(at('napkins'), j('I take one, for the road. It smells faintly of rhubarb.')),
  });
  list.push({
    id: 'register', name: 'cash register', shape: { x: 300, y: 300, w: 70, h: 70 }, at: [335, 560], kind: 'look',
    look: () => approach(at('register'), j('The cash register, older than the diner itself. It reads $0.00, because Mags has not charged anyone for coffee since 1979.')),
    use: () => approach(at('register'), j('I press a key. It dings, and the drawer stays shut. Mags does not do money at 2:40 AM.')),
  });
  list.push({
    id: 'windows', name: 'diner windows', shape: { x: 60, y: 70, w: 430, h: 190 }, at: [270, 560], kind: 'look',
    look: () => approach(at('windows'), j('The windows to Elm Street. The WKND sign glows back at us from across the road — dark tonight, like a held breath.')),
    use: () => approach(at('windows'), j('I press my forehead to the cold glass for one second. The station is right there. So close.')),
  });
  return list;
}

export const diner = {
  id: 'diner',
  title: 'Owl Diner',
  floor: [[20, 530], [1260, 530], [1260, 636], [20, 636]],
  depth: { far: 510, near: 640 },
  entries: { default: [100, 590, 1], street: [100, 590, 1], alley: [1200, 590, -1] },
  drawBack: paintOwlDiner,
  spots,
  actors,
};

const j = (w) => say('juno', w);
