// Teo's archive annex, through the back of the record vault: a card catalogue that files
// "Slow Boats" under M, shelves of master tapes, and a listening booth whose speaker cable
// was cut years ago. One warm lamp keeps the whole room the colour of old paper.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, seeded, text, FONT } from '../art/draw.js';
import { flag, give, has, setFlag, solve, solved } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';
import { openMenu } from '../ui/dialogue.js';


function paintTeoArchive(ctx, t) {
  const r = seeded(23);
  ctx.fillStyle = linear(ctx, 0, 0, 0, 470, [[0, '#3a2e28'], [1, '#54402e']]);
  ctx.fillRect(0, 0, 1280, 470);
  // shelves of tape boxes along the back wall
  for (let bay = 0; bay < 3; bay++) {
    const x = 60 + bay * 300;
    fillRound(ctx, x, 60, 260, 400, 4, '#5a3c2a');
    for (let s = 0; s < 4; s++) {
      ctx.fillStyle = '#7a553a';
      ctx.fillRect(x, 140 + s * 90, 260, 8);
      for (let k = 0; k < 12; k++) {
        ctx.fillStyle = ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae', '#5c7fa8'][(k + bay) % 6];
        ctx.fillRect(x + 10 + k * 20, 148 + s * 90 - 52 - r() * 8, 16, 56);
      }
    }
  }
  // the card catalogue: a chest of tiny drawers, brass pulls catching the lamp
  fillRound(ctx, 960, 120, 260, 340, 6, '#6a4630');
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      fillRound(ctx, 972 + col * 62, 132 + row * 54, 52, 44, 3, row === 2 && col === 1 ? '#8a6242' : '#4a3020');
      fillRound(ctx, 992 + col * 62, 150 + row * 54, 12, 6, 2, PAL.sodium);
    }
  }
  text(ctx, 'A — M', 1090, 108, { size: 15, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the listening booth: a glass box with headphones and one dead speaker
  fillRound(ctx, 300, 180, 300, 280, 10, 'rgba(120,180,200,0.14)');
  ctx.strokeStyle = 'rgba(200,230,240,0.5)';
  ctx.lineWidth = 3;
  ctx.stroke();
  fillRound(ctx, 330, 210, 240, 120, 6, '#1b1626');
  text(ctx, 'LISTENING BOOTH', 450, 246, { size: 15, color: PAL.teal, weight: 'bold', font: FONT.sans, align: 'center' });
  // headphones on their hook
  ctx.beginPath();
  ctx.arc(450, 300, 30, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = '#2a2a33';
  ctx.lineWidth = 7;
  ctx.stroke();
  fillRound(ctx, 414, 292, 14, 28, 6, '#3fd0c0');
  fillRound(ctx, 472, 292, 14, 28, 6, '#3fd0c0');
  // the speaker, wired or cut
  ellipse(ctx, 450, 400, 34, 34, flag('boothWired') ? '#3f5a48' : '#2a2a30');
  ellipse(ctx, 450, 400, 16, 16, flag('boothWired') ? '#55745e' : '#1a1a20');
  if (!flag('boothWired')) line(ctx, 420, 430, 480, 380, '#8c2f2f', 3);
  if (flag('boothWired')) glow(ctx, 450, 400, 70, 'rgba(63,208,192,0.35)');
  // master tapes on the shelf under the booth
  if (!flag('masterTaken')) {
    fillRound(ctx, 360, 430, 180, 30, 4, '#2b2b36');
    for (let k = 0; k < 5; k++) fillRound(ctx, 372 + k * 34, 436, 26, 18, 2, ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae'][k]);
  }
  // the lamp: the room's warm heart
  line(ctx, 640, 0, 640, 60, '#222', 3);
  fillPoly(ctx, [[615, 84], [665, 84], [652, 60], [628, 60]], '#c8423a');
  glow(ctx, 640, 110, 260, 'rgba(255,200,120,0.35)');
  // a side table with Teo's listening log
  fillRound(ctx, 640, 440, 120, 16, 4, '#6a4630');
  line(ctx, 656, 456, 656, 500, '#4a3020', 6);
  line(ctx, 744, 456, 744, 500, '#4a3020', 6);
  fillPoly(ctx, [[660, 420], [740, 416], [744, 440], [662, 442]], PAL.paper);
  for (let k = 0; k < 3; k++) line(ctx, 668, 424 + k * 6, 734, 422 + k * 6, '#7a6a52', 2);
  // the archive door back to the vault (left)
  fillRound(ctx, 0, 160, 60, 320, 4, '#4a3348');
  text(ctx, 'VAULT', 30, 150, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // floor
  ctx.fillStyle = linear(ctx, 0, 470, 0, 640, [[0, '#4b3a30'], [1, '#241a16']]);
  ctx.fillRect(0, 470, 1280, 170);
  for (let x = 0; x < 1280; x += 80) line(ctx, x, 470, x - 60, 640, 'rgba(0,0,0,0.15)', 2);
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'out', name: 'record vault', shape: { x: 0, y: 160, w: 60, h: 320 }, at: [70, 580], kind: 'exit', to: 'vault', dir: Math.PI });
  list.push({
    id: 'catalogue', name: 'card catalogue', shape: { x: 960, y: 100, w: 260, h: 360 }, at: [1090, 560], kind: 'use',
    look: () => approach(at('catalogue'), j(solved('catalogue') ? 'The M drawer, open. "Slow Boats" was never under S.' : 'The catalogue. Forty years of cards, filed by Teo\'s own system — which is to say, not by title.')),
    use: () => {
      if (solved('catalogue')) return approach(at('catalogue'), j('M is for Mags. I already took her copy.'));
      approach(at('catalogue'), j('S... S... nothing. Then M — "Slow Boats, side B. Filed under M, for the woman who sang it." There it is.'), run(() => (give('sideb'), solve('catalogue'))));
    },
  });
  list.push({
    id: 'shelf', name: 'master tapes', shape: { x: 330, y: 420, w: 240, h: 50 }, at: [450, 560], kind: 'use',
    look: () => approach(at('shelf'), j('Teo\'s master tapes. Every night he ever broadcast, on reels he labelled in pencil.')),
    use: () => {
      if (flag('masterTaken')) return approach(at('shelf'), j('The rest are test tones and weather reports. I have the one that matters.'));
      approach(at('shelf'), j('"Teo Marsh — last night, 3 AM. Do not erase." This is his goodbye tape.'), run(() => (setFlag('masterTaken'), give('master'))));
    },
  });
  list.push({
    id: 'booth', name: 'listening booth', shape: { x: 300, y: 180, w: 300, h: 280 }, at: [450, 540], kind: 'use',
    look: () => approach(at('booth'), j(flag('boothWired') ? 'The booth, wired and waiting. One tape and I can hear what Teo left behind.' : 'The listening booth. The speaker cable is cut clean through — gulls, or time.')),
    use: () => {
      if (!flag('boothWired')) return approach(at('booth'), j('Dead. The speaker cable is cut. I need a length of cable to bridge it.'));
      if (!has('master')) return approach(at('booth'), j('Wired and humming. It needs a tape — Teo\'s master is on the shelf.'));
      return approach(at('booth'), j('I thread the master tape, put the headphones on, and press play...'), run(() => (setFlag('messageHeard'), solve('message'))), j('"If you hear this, the station is yours now. The safe takes the year we first went on air. Nineteen seventy-four. Play her song at three, Juno. She is still listening."'));
    },
    items: {
      antcable: () => approach(at('booth'), j('The antenna cable bridges the cut speaker wire. Solder, tape, a little prayer.'), run(() => (setFlag('boothWired'), solve('booth'))), j('The booth hums. It can hear again.')),
      master: () => {
        if (!flag('boothWired')) return approach(at('booth'), j('The speaker cable is cut — the tape would play to nobody. Wire it first.'));
        return approach(at('booth'), j('I thread the master tape, put the headphones on, and press play...'), run(() => (setFlag('messageHeard'), solve('message'))), j('"If you hear this, the station is yours now. The safe takes the year we first went on air. Nineteen seventy-four. Play her song at three, Juno. She is still listening."'));
      },
    },
  });
  list.push({
    id: 'logbook', name: 'listening log', shape: { x: 640, y: 410, w: 120, h: 50 }, at: [700, 560], kind: 'look',
    look: () => approach(at('logbook'), j('Teo\'s listening log. Every night he ever played, in pencil: "1974 — Slow Boats, for M. 1981 — the flood, all night. 1994 — the blackout, requests only."')),
    use: () => approach(at('logbook'), run(() =>
      openMenu('Teo\'s listening log — read an entry', [
        { text: '1974 — the first broadcast.', pick: () => say('juno', '"1974. First night on air. Played Slow Boats for M., across the street, so she would hear it over the grill. She did."').start() },
        { text: '1978 — the storm.', pick: () => say('juno', '"1978. The storm took the mast and the windows blew in. Broadcast from the basement with a broom for an antenna. The windows never opened again."').start() },
        { text: '1981 — the flood.', pick: () => say('juno', '"1981. The river came up Elm Street. Broadcast all night from the roof, requests only. The town listened from their roofs."').start() },
        { text: '1994 — the blackout.', pick: () => say('juno', '"1994. The whole town dark, and one little station lit. Played requests till the lights came back. Nobody asked for anything fast."').start() },
        { text: 'His last night.', pick: () => say('juno', '"Tonight I play it for the last time. After me, somebody has to remember the words. The safe takes the year we first went on air."').start() },
        { text: 'Close the log.', pick: () => {} },
      ]))),
  });
  list.push({
    id: 'boxes', name: 'tape shelves', shape: { x: 60, y: 60, w: 260, h: 400 }, at: [190, 560], kind: 'look',
    look: () => approach(at('boxes'), j('Forty years of WKND on tape. Somewhere in here is the night the town learned to dance.')),
    use: () => approach(at('boxes'), j('No time to browse. Not tonight.')),
  });
  list.push({
    id: 'bay', name: 'B bay tapes', shape: { x: 660, y: 60, w: 260, h: 400 }, at: [790, 560], kind: 'look',
    look: () => approach(at('bay'), j('The B bay: test tones, weather reports, and one reel labelled "Juno — first night, do not erase". That one is mine.')),
    use: () => approach(at('bay'), j('Test tones and weather. The nights that matter are in Teo\'s log, not on these shelves.')),
  });
  list.push({
    id: 'lamp', name: 'archive lamp', shape: { x: 600, y: 0, w: 80, h: 90 }, at: [640, 560], kind: 'look',
    look: () => approach(at('lamp'), j('The only lamp Teo ever trusted with the archive. It burns the colour of old paper.')),
    use: () => approach(at('lamp'), j('It stays on. Some lights you do not touch.')),
  });
  return list;
}

export const library = {
  id: 'library',
  title: 'Archive Annex',
  floor: [[20, 520], [1260, 520], [1260, 636], [20, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [120, 590, 1], vault: [120, 590, 1] },
  drawBack: paintTeoArchive,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
