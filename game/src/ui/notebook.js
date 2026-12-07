// Juno's notebook (N key or the Notes button): the night so far on one page. Left, the jobs
// still standing between WKND and 3:00; right, what each neighbour will remember about tonight.

import { S, flag, has, remembers } from '../core/state.js';
import { FONT, fillRound, line, text, wrapLines } from '../art/draw.js';
import { PAL } from '../art/palette.js';

// Darker versions of each speaker's voice colour, readable on the notebook's cream paper.
const INK = { rudy: '#2f5f8a', mags: '#a8422e', ines: '#6a3f8f', dex: '#3d6e2c' };

let open = false;

export const notebookOpen = () => open;
export function toggleNotebook() {
  open = !open;
  return open;
}
export function closeNotebook() {
  open = false;
}

const JOBS = [
  { text: 'Find out why the transmitter died', done: () => flag('fuseIn') || flag('rudyAwake') },
  { text: 'Get light into the dark rooms', done: () => has('torch') || flag('fuseIn') },
  { text: 'Wake Rudy (he only answers to coffee)', done: () => flag('rudyAwake') },
  { text: 'Replace the blown TX MAIN fuse', done: () => flag('fuseIn') },
  { text: 'Open Teo\'s record vault', done: () => flag('vaultOpen') },
  { text: 'Find who "M." is, and Teo\'s roof key', done: () => has('roofkey') || flag('roofOpen') },
  { text: 'Get up on the roof', done: () => flag('roofOpen') },
  { text: 'Move the gull off the transmitter', done: () => flag('gullGone') },
  { text: 'Patch a new feed cable in', done: () => flag('feedIn') },
  { text: 'Tighten the 10mm mast clamp', done: () => flag('clampTight') },
  { text: 'Be ON AIR before 3:00 and choose what goes out', done: () => flag('ended') },
];

const PEOPLE = [
  {
    who: 'rudy',
    name: 'Rudy, janitor',
    notes: [
      ['coffee', 'I brought him Mags\'s coffee. First in thirty years.'],
    ],
    empty: 'Asleep on his chair by the vault.',
  },
  {
    who: 'mags',
    name: 'Mags, Owl Diner',
    notes: [
      ['kind', 'I sat with her a minute. She gave me pie.'],
      ['rushed', 'I told her I had no time. She noticed.'],
      ['record', 'I showed her Teo\'s "Slow Boats".'],
      ['logpage', 'I showed her Teo\'s last log entry.'],
      ['roofkey', 'I used Teo\'s roof key, the one she kept.'],
      ['pie', 'Her pie went to the gull. She said it would.'],
    ],
    empty: 'Across the street. Never closes before sign-off.',
  },
  {
    who: 'ines',
    name: 'Mrs. Ines, line 2',
    notes: [
      ['promise', 'I promised we would be back before three.'],
      ['truth', 'I told her the truth about the sale.'],
    ],
    empty: 'Line 2 keeps blinking.',
  },
  {
    who: 'dex',
    name: 'Dex, Route 9',
    notes: [['request', 'He asked for something slow, with boats in it.']],
    empty: 'Somebody keeps ringing the payphone outside.',
  },
];

export function drawNotebook(ctx) {
  if (!open) return;
  ctx.fillStyle = 'rgba(8,6,14,0.7)';
  ctx.fillRect(0, 0, 1280, 640);
  fillRound(ctx, 120, 40, 1040, 570, 18, '#f3e6c6');
  line(ctx, 640, 64, 640, 586, 'rgba(120,90,60,0.35)', 2);
  for (let y = 120; y < 590; y += 32) {
    line(ctx, 150, y, 620, y, 'rgba(90,130,170,0.18)', 1);
    line(ctx, 660, y, 1130, y, 'rgba(90,130,170,0.18)', 1);
  }
  text(ctx, 'TONIGHT — before 3:00', 160, 96, { size: 24, color: PAL.wine, weight: 'bold', font: FONT.sans });
  JOBS.forEach((job, i) => {
    const y = 140 + i * 38;
    const done = job.done();
    ctx.beginPath();
    ctx.rect(162, y - 16, 18, 18);
    ctx.strokeStyle = '#5a4030';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (done) line(ctx, 164, y - 7, 171, y, PAL.wine, 3), line(ctx, 171, y, 184, y - 20, PAL.wine, 3);
    text(ctx, job.text, 194, y, { size: 19, color: done ? '#9a8a74' : '#2e2420', font: FONT.serif });
    if (done) {
      ctx.font = `19px ${FONT.serif}`;
      line(ctx, 194, y - 6, 194 + ctx.measureText(job.text).width, y - 6, 'rgba(120,40,40,0.6)', 2);
    }
  });
  text(ctx, 'WHO WILL REMEMBER WHAT', 680, 96, { size: 24, color: PAL.wine, weight: 'bold', font: FONT.sans });
  let y = 136;
  for (const p of PEOPLE) {
    text(ctx, p.name, 680, y, { size: 20, color: INK[p.who], weight: 'bold', font: FONT.sans });
    y += 28;
    const known = p.notes.filter(([what]) => remembers(p.who, what));
    const lines = known.length ? known.map(([, words]) => `• ${words}`) : [p.empty];
    ctx.font = `18px ${FONT.serif}`;
    for (const l of lines) {
      for (const w of wrapLines(ctx, l, 440)) {
        text(ctx, w, 696, y, { size: 18, color: known.length ? '#2e2420' : '#8a7a64', font: FONT.serif });
        y += 25;
      }
    }
    y += 10;
  }
  text(ctx, `${S.solved.length} of 15 puzzles · ${S.memory.length} memories · press N to close`, 640, 598, { size: 15, color: '#7a6a54', font: FONT.sans, align: 'center' });
}
