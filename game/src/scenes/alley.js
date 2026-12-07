// The alley behind the Owl Diner: brick walls, the diner's back door, the station's service
// door, a dumpster, a drainpipe and a thin tabby cat who knows where the spare key sleeps.
// Rain-wet cobbles catch the diner's neon, so the whole room glows orange at the edges.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, seeded, text, FONT } from '../art/draw.js';
import { drawCat } from '../art/cast.js';
import { flag, give, setFlag, solve } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';


function paintBackAlley(ctx, t) {
  const r = seeded(41);
  // the night sky, a thin slice between the two buildings — it runs the full height
  // behind the walls, so the middle of the alley is night-purple, not a black void
  ctx.fillStyle = linear(ctx, 0, 0, 0, 500, [[0, '#0c1028'], [1, '#332a52']]);
  ctx.fillRect(0, 0, 1280, 500);
  for (let i = 0; i < 26; i++) ellipse(ctx, 500 + r() * 280, r() * 120, r() + 0.3, r() + 0.3, 'rgba(255,240,220,0.8)');
  // left wall: the diner's brick back
  ctx.fillStyle = '#3a2e34';
  ctx.fillRect(0, 0, 300, 500);
  for (let y = 0; y < 500; y += 30) {
    for (let x = (y / 30) % 2 ? -40 : 0; x < 300; x += 80) fillRound(ctx, x + 2, y + 2, 76, 26, 3, (x + y) % 3 ? '#463640' : '#4e3e46');
  }
  // right wall: the station's brick back
  ctx.fillStyle = '#2e2a3c';
  ctx.fillRect(980, 0, 300, 500);
  for (let y = 0; y < 500; y += 30) {
    for (let x = (y / 30) % 2 ? 940 : 980; x < 1280; x += 80) fillRound(ctx, x + 2, y + 2, 76, 26, 3, (x + y) % 3 ? '#38344a' : '#403a52');
  }
  // the diner's kitchen window, warm and steamy
  fillRound(ctx, 60, 120, 170, 130, 6, '#ffd890');
  glow(ctx, 145, 185, 150, 'rgba(255,200,120,0.35)');
  ctx.fillStyle = 'rgba(20,14,30,0.5)';
  ctx.fillRect(140, 120, 4, 130);
  ctx.fillRect(60, 180, 170, 4);
  text(ctx, 'KITCHEN', 145, 280, { size: 14, color: '#8a7a64', weight: 'bold', font: FONT.sans, align: 'center' });
  // the diner's back door, propped half open
  fillRound(ctx, 60, 300, 110, 200, 4, '#1e3a3a');
  fillRound(ctx, 72, 312, 86, 130, 3, '#ffd890');
  glow(ctx, 115, 380, 110, 'rgba(255,200,120,0.3)');
  fillRound(ctx, 150, 420, 10, 8, 2, PAL.sodium);
  text(ctx, 'OWL · BACK', 115, 292, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the doormat: WELCOME, worn down to WELCO
  fillRound(ctx, 70, 500, 90, 18, 3, '#5a3a3a');
  text(ctx, 'WELCO', 115, 513, { size: 11, color: '#c8b48a', weight: 'bold', font: FONT.sans, align: 'center' });
  // the passage back to Elm Street, sodium light spilling in from the lamp
  fillRound(ctx, 300, 360, 120, 140, 6, '#14101c');
  glow(ctx, 360, 420, 120, 'rgba(255,200,120,0.3)');
  text(ctx, 'ELM ST', 360, 352, { size: 13, color: '#8a7a64', weight: 'bold', font: FONT.sans, align: 'center' });
  // the station service door, steel grey, on the right wall
  fillRound(ctx, 1110, 280, 120, 220, 4, flag('officeOpen') ? '#14111e' : '#5d6478');
  fillRound(ctx, 1122, 292, 96, 196, 3, flag('officeOpen') ? '#0e0c16' : '#6d7488');
  ellipse(ctx, 1200, 400, 6, 6, PAL.sodium);
  text(ctx, 'SERVICE', 1170, 272, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // a fire escape zig-zags above the service door
  line(ctx, 1000, 120, 1280, 60, '#4a4458', 6);
  for (let k = 0; k < 5; k++) line(ctx, 1020 + k * 56, 116 - k * 12, 1020 + k * 56, 140 - k * 12, '#4a4458', 4);
  // the drainpipe, where something glints
  line(ctx, 940, 0, 940, 500, '#6b5a4a', 10);
  line(ctx, 940, 500, 900, 500, '#6b5a4a', 10);
  if (flag('catFed') && !flag('keyFound')) ellipse(ctx, 922, 496, 5, 5, PAL.sodium);
  if (flag('catFed') && !flag('keyFound')) glow(ctx, 922, 496, 24, 'rgba(255,210,120,0.6)');
  // a chalk owl on the diner's back wall, drawn by some kid with a steady hand
  ctx.beginPath();
  ctx.ellipse(225, 420, 30, 26, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,230,210,0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(ctx, 214, 414, 6, 6, 'rgba(240,230,210,0.55)');
  ellipse(ctx, 236, 414, 6, 6, 'rgba(240,230,210,0.55)');
  fillPoly(ctx, [[222, 430], [228, 430], [225, 438]], 'rgba(240,230,210,0.55)');
  // the dumpster, green and dented
  fillRound(ctx, 420, 330, 260, 170, 8, '#3f5a48');
  fillRound(ctx, 420, 330, 260, 30, 8, '#55745e');
  fillRound(ctx, 440, 380, 60, 40, 4, '#2a3a30');
  fillRound(ctx, 560, 380, 60, 40, 4, '#2a3a30');
  text(ctx, 'OWL DINER', 550, 352, { size: 15, color: '#c8d8c8', weight: 'bold', font: FONT.sans, align: 'center' });
  if (!flag('dumpsterDone')) {
    fillPoly(ctx, [[470, 330], [500, 300], [540, 330]], '#8c93a8');
    fillRound(ctx, 620, 318, 40, 14, 4, '#d27a3c');
  }
  // crates the cat sits on
  fillRound(ctx, 760, 420, 90, 80, 4, '#6a4630');
  fillRound(ctx, 770, 400, 70, 22, 3, '#7a553a');
  line(ctx, 760, 460, 850, 460, '#4a3020', 3);
  // wet cobbles with the neon reflected in them
  ctx.fillStyle = linear(ctx, 0, 500, 0, 640, [[0, '#3a3040'], [1, '#14101c']]);
  ctx.fillRect(0, 500, 1280, 140);
  ctx.fillStyle = 'rgba(255,140,100,0.14)';
  ctx.fillRect(60, 540, 220, 8);
  ctx.fillRect(100, 570, 140, 5);
  ctx.fillStyle = 'rgba(255,200,120,0.12)';
  ctx.fillRect(700, 550, 300, 6);
  for (let k = 0; k < 10; k++) ellipse(ctx, 340 + r() * 600, 530 + r() * 90, 14 + r() * 20, 4, 'rgba(200,220,255,0.08)');
}

function actors(t) {
  const fed = flag('catFed');
  return [{ y: 420, draw: (ctx) => drawCat(ctx, fed ? 905 : 805, fed ? 505 : 400, 1, t, fed) }];
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'diner', name: 'Owl Diner', shape: { x: 60, y: 300, w: 110, h: 200 }, at: [130, 560], kind: 'exit', to: 'diner', dir: Math.PI });
  list.push({ id: 'gate', name: 'Elm Street', shape: { x: 300, y: 380, w: 120, h: 120 }, at: [360, 560], kind: 'exit', to: 'street', dir: Math.PI });
  list.push({
    id: 'cat', name: 'alley cat', shape: { x: 760, y: 360, w: 110, h: 90 }, at: [800, 560], kind: 'talk',
    look: () => approach(at('cat'), j(flag('catFed') ? 'The cat, fed and smug, washing its face by the drainpipe.' : 'A tabby, thin as a fader. It watches me the way Mags watches a new cook.'), run(() => setFlag('catSeen'))),
    use: () => approach(at('cat'), j(flag('catFed') ? 'It purrs. The whole alley purrs.' : 'It backs away. It is not mine to pet — not yet. Something from Mags\'s kitchen might change its mind.')),
    items: {
      sardines: () => approach(at('cat'), j('Sardines, from Mags. For whoever is hungrier than me.'), run(() => setFlag('catFed')), say('cat', 'Mrrp!'), j('It eats, then bats at the drainpipe. Something glints inside — a key on a string. Teo\'s spare service key.'), run(() => (setFlag('keyFound'), give('servicekey'), solve('cat')))),
    },
  });
  list.push({
    id: 'dumpster', name: 'dumpster', shape: { x: 420, y: 300, w: 260, h: 200 }, at: [550, 560], kind: 'use',
    look: () => approach(at('dumpster'), j(flag('dumpsterDone') ? 'The Owl\'s dumpster. Picked clean now.' : 'The Owl\'s dumpster. Teo never threw anything away — and Mags throws away less.')),
    use: () => {
      if (flag('dumpsterDone')) return approach(at('dumpster'), j('Coffee grounds and yesterday\'s pie crust. Nothing else.'));
      approach(at('dumpster'), j('Under the pie crust and a broken jukebox needle... the old rooftop antenna cable, coiled and dry.'), run(() => (setFlag('dumpsterDone'), give('antcable'), solve('dumpster'))));
    },
  });
  list.push({
    id: 'service', name: 'service door', shape: { x: 1110, y: 280, w: 120, h: 220 }, at: [1150, 560], kind: flag('officeOpen') ? 'exit' : 'use', to: flag('officeOpen') ? 'office' : undefined, dir: -Math.PI / 2,
    locked: () => !flag('officeOpen'),
    look: () => approach(at('service'), j(flag('officeOpen') ? 'The station\'s back door, open now. It leads to the manager\'s office.' : 'The station\'s service door. Steel, locked, and older than the station\'s licence.')),
    use: () => approach(at('service'), j('Locked. The manager\'s key went with him — but Teo kept a spare somewhere out here.')),
    items: {
      servicekey: () => approach(at('service'), j('Teo\'s spare, on a string. It turns like it was oiled yesterday.'), run(() => (setFlag('officeOpen'), solve('service'))), j('The manager\'s office, from the back. He left in a hurry — his desk is still a crime scene.')),
    },
  });
  list.push({
    id: 'pipe', name: 'drainpipe', shape: { x: 920, y: 380, w: 40, h: 120 }, at: [940, 560], kind: 'look',
    look: () => approach(at('pipe'), j(flag('catFed') ? 'The drainpipe. The cat found Teo\'s key in here — a spare on a string, where only a cat would look.' : 'A drainpipe. Something glints at the bottom, but it is too far up for my fingers.')),
    use: () => approach(at('pipe'), j(flag('catFed') ? 'Already got the key. The cat is still proud of itself.' : 'I can\'t reach in there. Something with paws could.')),
  });
  list.push({
    id: 'kitchen', name: 'kitchen window', shape: { x: 60, y: 120, w: 170, h: 130 }, at: [180, 560], kind: 'look',
    look: () => approach(at('kitchen'), j('Mags\'s kitchen. The grill is still on, the pie is still warm, and she is still awake.')),
    use: () => approach(at('kitchen'), j('Locked from the inside. Mags does not open the kitchen window for raccoons or radio hosts.')),
  });
  list.push({
    id: 'escape', name: 'fire escape', shape: { x: 1000, y: 40, w: 280, h: 110 }, at: [1100, 560], kind: 'look',
    look: () => approach(at('escape'), j('The fire escape zig-zags up the station\'s back wall. Teo used to sit up there with his bass, playing to the alley cats.')),
    use: () => approach(at('escape'), j('It is rusted solid at the second landing. The roof is reached from inside, the way Teo meant it.')),
  });
  list.push({
    id: 'puddles', name: 'wet cobbles', shape: { x: 300, y: 540, w: 400, h: 90 }, at: [500, 580], kind: 'look',
    look: () => approach(at('puddles'), j('Rain-wet cobbles, catching the diner neon in orange. Elm Street at night is mostly reflections.')),
    use: () => approach(at('puddles'), j('I step around them. My boots are already wet enough.')),
  });
  list.push({
    id: 'chalk', name: 'chalk owl', shape: { x: 180, y: 380, w: 90, h: 90 }, at: [225, 560], kind: 'look',
    look: () => approach(at('chalk'), j('A chalk owl on the diner\'s back wall, drawn by some kid with a steady hand. Somebody\'s kid loves this place too.')),
    use: () => approach(at('chalk'), j('I do not touch it. Some drawings are load-bearing.')),
  });
  list.push({
    id: 'mat', name: 'doormat', shape: { x: 70, y: 500, w: 90, h: 18 }, at: [115, 560], kind: 'look',
    look: () => approach(at('mat'), j('The doormat says WELCOME in letters worn down to WELCO. The diner has welcomed so many people that the welcome wore out.')),
    use: () => approach(at('mat'), j('I wipe my boots, out of respect. The mat has earned it.')),
  });
  return list;
}

export const alley = {
  id: 'alley',
  title: 'Alley Behind the Diner',
  floor: [[60, 520], [1220, 520], [1220, 636], [60, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [640, 590], diner: [170, 590, 1], street: [360, 590, 1], office: [1150, 590, -1] },
  drawBack: paintBackAlley,
  spots,
  actors,
};

const j = (w) => say('juno', w);
