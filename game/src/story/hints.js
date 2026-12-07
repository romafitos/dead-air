// Hints: the H key or the "? Hint" button names the next thing worth doing, from the story's
// own logic. The first press is a nudge; pressing again for the same step is plain.

import { S, flag, has, solved } from '../core/state.js';

const STEPS = [
  { done: () => has('coin') || solved('coin'), nudge: 'Studio B: eleven years of night hosts sat on that couch. Things fall down the back.', plain: 'Use the couch in Studio B to find a quarter.' },
  { done: () => flag('batteryBought'), nudge: 'SNAX & VOLTS sells more than crisps.', plain: 'Use the quarter on the vending machine in the hallway.' },
  { done: () => flag('flashTaken'), nudge: 'Rudy\'s locker latch has been broken for years.', plain: 'Open Rudy\'s locker in the hallway for a flashlight.' },
  { done: () => has('torch') || flag('fuseIn'), nudge: 'A flashlight with no battery, a battery with no flashlight.', plain: 'Click the battery, then click the flashlight in your inventory.' },
  { done: () => flag('mugTaken'), nudge: 'Somebody needs waking up. Start with your own mug.', plain: 'Take your mug from the desk in Studio B.' },
  { done: () => has('coffee') || flag('rudyAwake'), nudge: 'The Owl Diner never closes before sign-off, and its pot is always on.', plain: 'Use the mug on the coffee pot in the Owl Diner.' },
  { done: () => flag('rudyAwake'), nudge: 'Rudy mumbles about coffee in his sleep.', plain: 'Give the hot coffee to Rudy.' },
  { done: () => flag('fuseIn'), nudge: 'Rudy said TX MAIN blew. The fuse box is down in the dark.', plain: 'Take the flashlight to the basement and use the fuse on the fuse box.' },
  { done: () => flag('vaultOpen'), nudge: 'Teo\'s secrets are behind a steel door your keys still fit.', plain: 'Use the station keys on the record vault door.' },
  { done: () => has('record') || has('logpage') || flag('roofOpen'), nudge: 'In the vault, Teo\'s crate and his log both remember someone called M.', plain: 'With the flashlight, take the record from Teo\'s crate or the page from his log.' },
  { done: () => has('roofkey') || flag('roofOpen'), nudge: 'Who sang lead in the Harbor Four? Show her what Teo left.', plain: 'Show the record or the log page to Mags.' },
  { done: () => flag('roofOpen'), nudge: 'A little boat-shaped key, a locked roof door.', plain: 'Use the roof key on the roof stairs in the hallway.' },
  { done: () => flag('gullGone'), nudge: 'Dex on the payphone knows what gulls stop for.', plain: 'Give Mags\'s pie to the gull on the roof.' },
  { done: () => has('cable') || flag('feedIn'), nudge: 'Bare copper in the basement; gaffer on Rudy\'s cart.', plain: 'Take the copper wire and the gaffer tape, then combine them.' },
  { done: () => flag('feedIn'), nudge: 'The old feed is chewed through.', plain: 'Use the patched cable on the transmitter box.' },
  { done: () => flag('clampTight'), nudge: 'Teo\'s log: "Feed clamp loose again. 10mm."', plain: 'Take the wrench from Teo\'s toolbox and use it on the mast clamp.' },
  { done: () => flag('ended'), nudge: 'You\'re on air. The microphone is waiting.', plain: 'Go back to Studio B and use the microphone.' },
];

let lastStep = -1;
let presses = 0;

export function nextHint() {
  const i = STEPS.findIndex((s) => !s.done());
  if (i < 0) return 'Nothing left to do but listen.';
  if (i !== lastStep) {
    lastStep = i;
    presses = 0;
  }
  presses++;
  return presses > 1 ? STEPS[i].plain : STEPS[i].nudge;
}

export const hintSteps = () => STEPS.length;
export const progress = () => STEPS.filter((s) => s.done()).length;
export { S };
