// Room registry and room changes: the eleven painted rooms of WKND 88.1, Elm Street and Pier 9.

import { S, saveGame } from './state.js';
import { setFloor } from './walk.js';
import { cancelActions } from './actions.js';
import { booth } from '../scenes/booth.js';
import { hallway } from '../scenes/hallway.js';
import { vault } from '../scenes/vault.js';
import { basement } from '../scenes/basement.js';
import { roof } from '../scenes/roof.js';
import { street } from '../scenes/street.js';
import { diner } from '../scenes/diner.js';
import { library } from '../scenes/library.js';
import { office } from '../scenes/office.js';
import { alley } from '../scenes/alley.js';
import { harbour } from '../scenes/harbour.js';

export const ROOMS = { booth, hallway, vault, basement, roof, street, diner, library, office, alley, harbour };

let fade = 0;

export const room = () => ROOMS[S.scene];

/** Enters a room from another: Juno appears at the door she came through. */
export function goTo(id, from = S.scene, autosave = true) {
  const next = ROOMS[id];
  cancelActions();
  S.scene = id;
  const spot = next.entries[from] ?? next.entries.default;
  S.x = spot[0];
  S.y = spot[1];
  S.facing = spot[2] ?? 1;
  S.visits[id] = (S.visits[id] ?? 0) + 1;
  setFloor(next.floor, next.depth);
  next.enter?.();
  fade = 1;
  if (autosave) saveGame();
}

/** Re-applies the current room's floor after a load. */
export function settleRoom() {
  const r = room();
  setFloor(r.floor, r.depth);
}

export function drawFade(ctx, dt) {
  fade = Math.max(0, fade - dt / 380);
  if (fade <= 0) return;
  ctx.fillStyle = `rgba(10, 7, 16, ${fade})`;
  ctx.fillRect(0, 0, 1280, 640);
}
