// Turning clicks into answers: which hotspot is under the cursor, what verb it offers, and what
// happens on a left click (walk / use / talk / leave), a right click (look), or a held item.

import { S, give, take, solve } from './state.js';
import { approach, cancelActions, enqueue, say, walkTo, run } from './actions.js';
import { goTo, room } from './rooms.js';
import { ITEMS, findCombo } from '../art/items.js';
import { menuOpen, clickMenu, skipLine, lineActive } from '../ui/dialogue.js';
import { hudHit, scrollInv } from '../ui/hud.js';

const REFUSALS = [
  'That does not go there.',
  'I would rather not.',
  'Nice idea. Wrong night.',
  'Teo would laugh at me for trying that.',
];

let refusal = 0;

export function spotAt(x, y) {
  if (y >= 640) return null;
  // The smallest hotspot under the cursor wins, so a microphone in front of a window is reachable.
  let best = null;
  for (const spot of room().spots()) {
    const s = spot.shape;
    if (x < s.x || x > s.x + s.w || y < s.y || y > s.y + s.h) continue;
    if (!best || s.w * s.h < best.shape.w * best.shape.h) best = spot;
  }
  return best;
}

const VERB = { use: 'Use', talk: 'Talk to', look: 'Look at', exit: 'Go to' };

/** What the cursor shows over (x, y): its icon kind, its label and, for exits, its arrow angle. */
export function cursorFor(x, y) {
  if (menuOpen()) return { kind: 'use', label: '' };
  const hud = hudHit(x, y);
  if (hud) {
    if (hud.type === 'slot') {
      if (S.held && S.held !== hud.item) return { kind: 'item', label: `Use ${ITEMS[S.held].name} with ${ITEMS[hud.item].name}` };
      return { kind: 'use', label: S.held === hud.item ? `Put back ${ITEMS[hud.item].name}` : `Hold ${ITEMS[hud.item].name}` };
    }
    if (hud.type === 'button') return { kind: 'use', label: '' };
    if (hud.type === 'scroll') return { kind: 'use', label: hud.dir < 0 ? 'Earlier items' : 'More items' };
    return { kind: S.held ? 'item' : 'walk', label: '' };
  }
  const spot = spotAt(x, y);
  if (!spot) return { kind: S.held ? 'item' : 'walk', label: '' };
  if (S.held) return { kind: 'item', label: `Use ${ITEMS[S.held].name} on ${spot.name}` };
  if (spot.locked?.()) return { kind: 'locked', label: `Locked — ${spot.name}` };
  return { kind: spot.kind, label: `${VERB[spot.kind]} ${spot.name}`, dir: spot.dir ?? 0 };
}

export function handleClick(x, y, look, onButton) {
  if (menuOpen()) return clickMenu(x, y);
  if (lineActive() && skipLine()) {
    if (y >= 640) return;
  }
  const hud = hudHit(x, y);
  if (hud) return clickHud(hud, look, onButton);
  const spot = spotAt(x, y);
  cancelActions();
  if (!spot) {
    if (S.held && look) S.held = null;
    return enqueue(walkTo(x, y));
  }
  if (look) {
    if (spot.look) return spot.look();
    return approach(spot, say('juno', spot.kind === 'exit' ? `The way to the ${spot.name}.` : `The ${spot.name}.`));
  }
  if (S.held) return useHeldOn(spot);
  if (spot.kind === 'exit' && spot.to) {
    const blocked = spot.gate?.();
    if (blocked) return approach(spot, say('juno', blocked));
    return approach(spot, run(() => goTo(spot.to)));
  }
  if (spot.use) return spot.use();
  if (spot.look) return spot.look();
}

function useHeldOn(spot) {
  const id = S.held;
  S.held = null;
  const fn = spot.items?.[id];
  if (fn) return fn();
  approach(spot, say('juno', REFUSALS[refusal++ % REFUSALS.length]));
}

function clickHud(hud, look, onButton) {
  if (hud.type === 'button') return onButton(hud.id);
  if (hud.type === 'scroll') return scrollInv(hud.dir);
  if (hud.type !== 'slot') {
    S.held = null;
    return;
  }
  const id = hud.item;
  if (look) {
    S.held = null;
    return enqueue(say('juno', ITEMS[id].look));
  }
  if (S.held && S.held !== id) {
    const combo = findCombo(S.held, id);
    S.held = null;
    if (!combo) return enqueue(say('juno', 'Those two do not belong together.'));
    take(combo.a);
    take(combo.b);
    give(combo.makes);
    solve(combo.puzzle);
    return enqueue(say('juno', combo.say));
  }
  S.held = S.held === id ? null : id;
}
