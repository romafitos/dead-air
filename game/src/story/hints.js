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
  { done: () => (S.visits.library ?? 0) > 0, nudge: 'The vault has a back door nobody mentioned — Teo\'s archive, behind the crate.', plain: 'Use the narrow archive door above Teo\'s crate in the record vault.' },
  { done: () => solved('catalogue'), nudge: 'The catalogue files "Slow Boats" under M, not S. Ask yourself who M is.', plain: 'Use the card catalogue in the archive to find "Slow Boats" side B.' },
  { done: () => has('master') || solved('message'), nudge: 'The archive shelves hold Teo\'s master tapes, labelled in pencil.', plain: 'Take the master tape from the shelf under the listening booth.' },
  { done: () => (S.visits.alley ?? 0) > 0, nudge: 'The diner has a back door, and the alley behind it smells of rain and rhubarb.', plain: 'Use the back door on the right wall of the Owl Diner.' },
  { done: () => solved('cat'), nudge: 'Something thin and striped watches the alley from a crate.', plain: 'Look at the alley cat, then ask Mags about it.' },
  { done: () => solved('dumpster'), nudge: 'Teo never threw anything away. Check what the diner did.', plain: 'Search the dumpster in the alley for the old antenna cable.' },
  { done: () => flag('officeOpen'), nudge: 'The station has a back door too, and the cat knows where its key sleeps.', plain: 'Feed the cat Mags\'s sardines, take the service key, and use it on the station service door in the alley.' },
  { done: () => solved('letter'), nudge: 'The manager left in a hurry. His desk did not.', plain: 'Read the buyers\' letter on the manager\'s desk in the office.' },
  { done: () => solved('ticket'), nudge: 'The manager\'s coat is still on its hook in the office.', plain: 'Search the coat on the stand in the manager\'s office.' },
  { done: () => solved('booth'), nudge: 'The archive listening booth has a cut speaker cable.', plain: 'Use the spare antenna cable on the listening booth speaker.' },
  { done: () => solved('message'), nudge: 'A master tape, a wired booth — Teo left a message for whoever came after.', plain: 'Use the master tape on the listening booth.' },
  { done: () => solved('safe'), nudge: 'The safe wants four digits: the year WKND first went on air.', plain: 'Use the office safe after hearing Teo\'s tape — the combination is 1974.' },
  { done: () => solved('photo'), nudge: 'A photo in the desk drawer. Two people, one song.', plain: 'Show the photo from the office drawer to Mags.' },
  { done: () => solved('jukebox'), nudge: 'Slot C3 has waited since 1979. Side B is back in town.', plain: 'Use "Slow Boats" side B on the diner jukebox.' },
  { done: () => has('roofkey') || flag('roofOpen'), nudge: 'Who sang lead in the Harbor Four? Show her what Teo left.', plain: 'Show the record or the log page to Mags.' },
  { done: () => flag('roofOpen'), nudge: 'A little boat-shaped key, a locked roof door.', plain: 'Use the roof key on the roof stairs in the hallway.' },
  { done: () => flag('gullGone'), nudge: 'Dex on the payphone knows what gulls stop for.', plain: 'Give Mags\'s pie to the gull on the roof.' },
  { done: () => has('cable') || flag('feedIn'), nudge: 'Bare copper in the basement; gaffer on Rudy\'s cart.', plain: 'Take the copper wire and the gaffer tape, then combine them.' },
  { done: () => flag('feedIn'), nudge: 'The old feed is chewed through.', plain: 'Use the patched cable on the transmitter box.' },
  { done: () => flag('clampTight'), nudge: 'Teo\'s log: "Feed clamp loose again. 10mm."', plain: 'Take the wrench from Teo\'s toolbox and use it on the mast clamp.' },
  { done: () => (S.visits.harbour ?? 0) > 0, nudge: 'The bakery van says HARBOR. Elm Street runs downhill to the sea.', plain: 'Take the PIER 9 sign at the bottom left of Elm Street down to the harbour.' },
  { done: () => flag('dinghyIn'), nudge: 'Teo\'s dinghy is drifting just out of reach. The net shed has a long arm.', plain: 'Take the boathook from the net shed and use it on the dinghy MARGUERITE.' },
  { done: () => flag('seatOpen'), nudge: 'A padlock shaped like a little boat. You have carried that shape all night.', plain: 'Use the roof key on the dinghy\'s seat locker.' },
  { done: () => flag('bellRung'), nudge: 'A bell with no clapper, a clapper with no bell.', plain: 'Use the bell clapper on the pier bell.' },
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
