// The record vault: rows of shelves, Teo Marsh's private crate and his old engineer's desk.
// Without a light it is a black room; with the flashlight a beam follows the cursor.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, radial, seeded, text, FONT } from '../art/draw.js';
import { pointer } from '../core/input.js';
import { flag, give, has, setFlag, solve } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';


function shelves(ctx) {
  const r = seeded(31);
  ctx.fillStyle = linear(ctx, 0, 0, 0, 500, [[0, '#2a2236'], [1, '#3a2e44']]);
  ctx.fillRect(0, 0, 1280, 500);
  for (let col = 0; col < 4; col++) {
    const x = 60 + col * 250;
    if (col === 2) continue;
    fillRound(ctx, x, 60, 200, 420, 4, '#5a3c2a');
    for (let s = 0; s < 5; s++) {
      ctx.fillStyle = '#7a553a';
      ctx.fillRect(x, 130 + s * 80, 200, 8);
      for (let k = 0; k < 24; k++) {
        ctx.fillStyle = ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae', '#5c7fa8', '#2b2448'][Math.floor(r() * 7)];
        ctx.fillRect(x + 6 + k * 8, 130 + s * 80 - 56 - r() * 10, 6, 60);
      }
    }
  }
  // Teo's crate and desk in the middle bay
  fillRound(ctx, 560, 300, 180, 140, 6, '#3a2a20');
  fillRound(ctx, 570, 290, 160, 24, 4, '#6a4630');
  text(ctx, 'TEO M. — DO NOT LEND', 650, 360, { size: 15, color: PAL.paper, weight: 'bold', font: FONT.sans, align: 'center' });
  if (!flag('recordTaken')) {
    fillRound(ctx, 600, 240, 64, 64, 3, PAL.wine);
    ellipse(ctx, 640, 270, 22, 22, PAL.ink);
    ellipse(ctx, 640, 270, 7, 7, PAL.sodium);
  }
  // engineer's desk with a hanging log book
  fillRound(ctx, 1040, 330, 200, 24, 4, '#6a4630');
  line(ctx, 1056, 354, 1056, 480, '#4a3020', 8);
  line(ctx, 1224, 354, 1224, 480, '#4a3020', 8);
  fillRound(ctx, 1080, 280, 60, 50, 4, '#2b2b36');
  ellipse(ctx, 1110, 300, 14, 14, '#c8ccd8');
  if (!flag('logTaken')) {
    fillPoly(ctx, [[1160, 300], [1210, 296], [1214, 332], [1162, 334]], PAL.paper);
    for (let k = 0; k < 4; k++) line(ctx, 1168, 306 + k * 7, 1204, 305 + k * 7, '#7a6a52', 2);
  }
  // the narrow archive door in the middle bay, above Teo's crate
  fillRound(ctx, 600, 60, 120, 160, 4, '#3a2e44');
  fillRound(ctx, 612, 72, 96, 148, 3, '#14111e');
  ellipse(ctx, 690, 150, 5, 5, PAL.sodium);
  text(ctx, 'ARCHIVE', 660, 52, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // poster of the Harbor Four, 1974
  fillRound(ctx, 1060, 90, 150, 170, 4, '#1f6f73');
  ellipse(ctx, 1135, 150, 40, 40, '#f0a640');
  text(ctx, 'HARBOR FOUR', 1135, 222, { size: 16, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, 'live on WKND · 1974', 1135, 242, { size: 12, color: PAL.cream, font: FONT.sans, align: 'center' });
  // floor
  ctx.fillStyle = linear(ctx, 0, 480, 0, 640, [[0, '#3a3038'], [1, '#1c1620']]);
  ctx.fillRect(0, 480, 1280, 160);
  // the doorway light from the hallway
  fillPoly(ctx, [[0, 470], [80, 470], [260, 640], [0, 640]], 'rgba(255,220,150,0.18)');
}

function paintRecordVault(ctx, t) {
  shelves(ctx);
  if (has('torch')) {
    // darkness with a beam cut out around the cursor
    ctx.save();
    const bx = Math.max(60, Math.min(1220, pointer.x));
    const by = Math.max(60, Math.min(600, pointer.y));
    ctx.fillStyle = radial(ctx, bx, by, 60, 420, [[0, 'rgba(8,6,12,0)'], [0.5, 'rgba(8,6,12,0.35)'], [1, 'rgba(8,6,12,0.8)']]);
    ctx.fillRect(0, 0, 1280, 640);
    glow(ctx, bx, by, 160, 'rgba(255,245,200,0.25)');
    ctx.restore();
  } else {
    ctx.fillStyle = 'rgba(6,4,10,0.94)';
    ctx.fillRect(0, 0, 1280, 640);
    fillPoly(ctx, [[0, 470], [80, 470], [260, 640], [0, 640]], 'rgba(255,220,150,0.22)');
    text(ctx, 'Too dark to see anything.', 640, 300, { size: 26, color: '#6a5a7a', font: FONT.serif, align: 'center' });
  }
}

function spots() {
  const list = [{ id: 'out', name: 'hallway', shape: { x: 0, y: 380, w: 90, h: 260 }, at: [60, 600], kind: 'exit', to: 'hallway', dir: Math.PI }];
  if (has('torch')) {
    list.push({
      id: 'archive', name: 'archive annex', shape: { x: 600, y: 60, w: 120, h: 160 }, at: [660, 560], kind: 'exit', to: 'library', dir: -Math.PI / 2,
    });
  }
  if (!has('torch')) {
    list.push({
      id: 'dark', name: 'darkness', shape: { x: 200, y: 40, w: 1060, h: 560 }, at: [200, 600], kind: 'look',
      look: () => approach(list[1], j('I can hear the shelves creak, and that is all. I need a light.')),
      use: () => approach(list[1], j('I am not groping around a room full of 1960s pressings in the dark.')),
    });
    return list;
  }
  if (!flag('recordTaken')) {
    list.push({
      id: 'record', name: 'Teo\'s crate', shape: { x: 560, y: 230, w: 180, h: 210 }, at: [650, 560], kind: 'use',
      look: () => approach(list.at(-1), j('Teo Marsh\'s crate. On top: "Slow Boats", the Harbor Four, 1974.')),
      use: () => approach(spotOf(list, 'record'), j('"Slow Boats"... there is a note inside: "for M., every night at three."'), run(() => (setFlag('recordTaken'), give('record'), solve('record')))),
    });
  } else {
    list.push({
      id: 'crate', name: 'Teo\'s crate', shape: { x: 560, y: 290, w: 180, h: 150 }, at: [650, 560], kind: 'look',
      look: () => approach(spotOf(list, 'crate'), j('The rest of Teo\'s crate is sea shanties and test tones.')),
      use: () => approach(spotOf(list, 'crate'), j('I have the one that matters.')),
    });
  }
  if (!flag('logTaken')) {
    list.push({
      id: 'log', name: 'engineer\'s log', shape: { x: 1150, y: 286, w: 76, h: 56 }, at: [1150, 560], kind: 'use',
      look: () => approach(spotOf(list, 'log'), j('Teo\'s engineering log, still hanging where he left it.')),
      use: () => approach(spotOf(list, 'log'), j('Last entry, his handwriting: "Feed clamp loose again. 10mm. If I\'m gone, M. has the roof key." M... Mags?'), run(() => (setFlag('logTaken'), give('logpage'), solve('log')))),
    });
  }
  list.push({
    id: 'poster', name: 'Harbor Four poster', shape: { x: 1060, y: 90, w: 150, h: 170 }, at: [1130, 560], kind: 'look',
    look: () => approach(spotOf(list, 'poster'), j('The Harbor Four, live on WKND, 1974. That is Teo on bass. And that... is a young Mags singing.')),
    use: () => approach(spotOf(list, 'poster'), j('It is stapled to the wall. Through the drummer.')),
  });
  list.push({
    id: 'shelves', name: 'shelves', shape: { x: 60, y: 60, w: 450, h: 420 }, at: [300, 560], kind: 'look',
    look: () => approach(spotOf(list, 'shelves'), j('Forty thousand records. Alphabetised by Teo, then un-alphabetised by every intern since.')),
    use: () => approach(spotOf(list, 'shelves'), j('No time to browse. Not tonight.')),
  });
  list.push({
    id: 'benchradio', name: 'bench radio', shape: { x: 1070, y: 270, w: 80, h: 60 }, at: [1110, 560], kind: 'use',
    look: () => approach(spotOf(list, 'benchradio'), j('Teo\'s old bench radio. It only picks up one station, and tonight that station is us — or nobody.')),
    use: () => approach(spotOf(list, 'benchradio'), j(flag('onAir') ? 'There we are. Eighty-eight point one, coming out of Teo\'s own radio.' : 'Static. The bench radio is loyal to a dead station.')),
  });
  return list;
}

const spotOf = (list, id) => list.find((s) => s.id === id);

export const vault = {
  id: 'vault',
  title: 'Record Vault',
  floor: [[20, 520], [1260, 520], [1260, 636], [20, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [120, 590, 1], hallway: [120, 590, 1], library: [660, 560, 1] },
  drawBack: paintRecordVault,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
