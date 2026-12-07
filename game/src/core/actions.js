// The action queue: a click becomes "walk there, face it, then answer", one step after another,
// so a script reads top to bottom. Clicking somewhere else cancels the queue at once.

import { S } from './state.js';
import { stepWalk, setTarget, isWalking } from './walk.js';
import { showLine, lineActive } from '../ui/dialogue.js';

let queue = [];
let current = null;

export function enqueue(...steps) {
  queue.push(...steps);
}

export function cancelActions() {
  queue = [];
  current = null;
}

export const busy = () => current !== null || queue.length > 0;

export function updateActions(dt) {
  if (!current && queue.length) {
    current = queue.shift();
    current.start?.();
  }
  if (!current) return;
  if (current.update(dt)) current = null;
}

export function walkTo(x, y) {
  return {
    start: () => setTarget(x, y),
    update: (dt) => {
      stepWalk(dt);
      return !isWalking();
    },
  };
}

export function face(x) {
  return { update: () => ((S.facing = x < S.x ? -1 : 1), true) };
}

export function say(who, words, ms) {
  const hold = ms ?? Math.min(4200, 1100 + words.length * 38);
  return {
    start: () => showLine(who, words, hold),
    update: () => !lineActive(),
  };
}

export function wait(ms) {
  let left = ms;
  return { update: (dt) => (left -= dt) <= 0 };
}

export function run(fn) {
  return { update: () => (fn(), true) };
}

/** Everything a hotspot answer is built from: walk to its spot, face it, then run its lines. */
export function approach(spot, ...then) {
  const steps = [];
  if (spot.at) steps.push(walkTo(spot.at[0], spot.at[1]));
  if (spot.shape) steps.push(face(spot.shape.x + spot.shape.w / 2));
  enqueue(...steps, ...then);
}
