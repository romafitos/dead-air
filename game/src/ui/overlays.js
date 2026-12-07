// Screens over the game: the title card, the hotspot markers (a soft ring on everything usable,
// names on Tab), and the ending card that reads back what the neighbours remember.

import { S } from '../core/state.js';
import { FONT, fillRound, glow, linear, text, wrapLines } from '../art/draw.js';
import { PAL, VOICE } from '../art/palette.js';
import { ENDINGS, endingAfter } from '../story/endings.js';
import { callIns } from '../story/talk.js';

export function drawHotspotMarkers(ctx, spots, t, showNames) {
  // showNames: false = no names, true = every name, a Set of ids = only those names.
  // A Set lets a screenshot staging show the essential labels only, so the cover stays
  // legible at 300 px. Name pills are clamped inside the canvas so a hotspot at the
  // edge (the office door, the hallway door) never clips or truncates.
  const only = showNames instanceof Set ? showNames : null;
  for (const s of spots) {
    const cx = s.shape.x + s.shape.w / 2;
    const cy = s.shape.y + Math.min(s.shape.h / 2, 60);
    const pulse = 0.55 + 0.45 * Math.sin(t / 420 + cx);
    const color = s.kind === 'exit' ? '63,208,192' : s.kind === 'talk' ? '143,208,255' : '255,200,97';
    ctx.beginPath();
    ctx.arc(cx, cy, 9 + pulse * 3, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${color},${0.35 + pulse * 0.4})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color},0.9)`;
    ctx.fill();
    if (showNames && (!only || only.has(s.id))) {
      ctx.font = `bold 17px ${FONT.sans}`;
      const w = ctx.measureText(s.name).width + 18;
      const lx = Math.max(4, Math.min(1280 - w - 4, cx - w / 2));
      fillRound(ctx, lx, cy + 16, w, 26, 7, 'rgba(14,10,22,0.85)');
      text(ctx, s.name, lx + w / 2, cy + 35, { size: 17, color: `rgb(${color})`, weight: 'bold', font: FONT.sans, align: 'center' });
    }
  }
}

export function drawTitle(ctx, t, canContinue) {
  ctx.fillStyle = 'rgba(12, 8, 20, 0.72)';
  ctx.fillRect(0, 0, 1280, 640);
  glow(ctx, 640, 230, 420, 'rgba(255,80,80,0.25)', 0.7 + 0.3 * Math.sin(t / 900));
  text(ctx, 'DEAD AIR', 640, 230, { size: 120, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center', outline: '#3a1020' });
  text(ctx, 'every word you say on air, the town remembers', 640, 286, { size: 28, color: PAL.sodium, font: FONT.serif, align: 'center' });
  text(ctx, 'WKND 88.1 · Elm Street · 2:40 AM · twenty minutes to save the frequency', 640, 330, { size: 20, color: '#c9bfa8', font: FONT.sans, align: 'center' });
  fillRound(ctx, 520, 380, 240, 56, 12, PAL.wine);
  text(ctx, 'Click to start', 640, 417, { size: 26, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  if (canContinue) text(ctx, 'press L to continue your saved night', 640, 470, { size: 18, color: PAL.teal, font: FONT.sans, align: 'center' });
  text(ctx, 'Left-click: walk · use · talk — right-click: look — Tab: every hotspot — H: hint — N: notebook', 640, 520, { size: 17, color: '#9a8f7a', font: FONT.sans, align: 'center' });
  text(ctx, '10 rooms · 4 neighbours who remember · 25 items · 26 story puzzles · 4 endings', 640, 590, { size: 19, color: '#9a8f7a', font: FONT.sans, align: 'center' });
}

export function drawEnding(ctx, t) {
  const e = ENDINGS[S.ending];
  ctx.fillStyle = linear(ctx, 0, 0, 0, 800, [[0, 'rgba(20,10,24,0.94)'], [1, 'rgba(60,16,30,0.96)']]);
  ctx.fillRect(0, 0, 1280, 800);
  glow(ctx, 640, 120, 380, 'rgba(255,70,70,0.35)');
  text(ctx, 'ON AIR · 3:00 AM', 640, 90, { size: 26, color: PAL.onAir, weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, e.title, 640, 160, { size: 62, color: PAL.cream, weight: 'bold', font: FONT.serif, align: 'center' });
  ctx.font = `24px ${FONT.serif}`;
  wrapLines(ctx, e.blurb, 900).forEach((l, i) => text(ctx, l, 640, 214 + i * 32, { size: 24, color: '#e8d6ae', align: 'center' }));
  text(ctx, 'WHAT ELM STREET REMEMBERED', 640, 330, { size: 18, color: PAL.sodium, weight: 'bold', font: FONT.sans, align: 'center' });
  const calls = callIns();
  if (!calls.length) text(ctx, 'Nobody called in. Maybe next night, talk to the neighbours first.', 640, 370, { size: 21, color: '#c9bfa8', align: 'center' });
  calls.slice(0, 6).forEach(([who, words], i) => {
    ctx.font = `20px ${FONT.serif}`;
    text(ctx, `${who.toUpperCase()}:`, 220, 372 + i * 40, { size: 17, color: VOICE[who], weight: 'bold', font: FONT.sans });
    text(ctx, words.length > 86 ? `${words.slice(0, 84)}…` : words, 330, 372 + i * 40, { size: 20, color: '#f6e6c4' });
  });
  const after = endingAfter(S.ending);
  const ay = 372 + Math.min(calls.length, 6) * 40 + 10;
  after.slice(0, calls.length >= 6 ? 1 : 2).forEach((line, i) => {
    text(ctx, line.length > 86 ? `${line.slice(0, 84)}…` : line, 640, ay + i * 28, { size: 20, color: '#c9bfa8', align: 'center' });
  });
  text(ctx, `${S.solved.length} puzzles · ${S.memory.length} memories · ending ${Object.keys(ENDINGS).indexOf(S.ending) + 1} of 5`, 640, 680, { size: 20, color: '#9a8f7a', font: FONT.sans, align: 'center' });
  text(ctx, 'Click to walk down to Pier 9 for the dawn', 640, 730, { size: 22, color: PAL.teal, weight: 'bold', font: FONT.sans, align: 'center' });
}
