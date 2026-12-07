// Screenshot set-ups: ?shot=1..4 puts the night in a chosen moment, so every screenshot is a
// real render of the game's own code in four different moods.

import { S, give, remember, resetState, setFlag } from './core/state.js';
import { goTo } from './core/rooms.js';
import { showLine, openMenu } from './ui/dialogue.js';
import { toggleNotebook } from './ui/notebook.js';

export const SHOTS = {
  1: {
    t: 2400,
    pointer: [748, 392],
    labels: true,
    setup() {
      goTo('booth', 'default', false);
      S.x = 640;
      S.y = 590;
      S.facing = 1;
      ['mug', 'coin', 'flashlight'].forEach(give);
      setFlag('mugTaken');
      setFlag('coinTaken');
      setFlag('lockerOpen');
      setFlag('flashTaken');
      S.solved = ['coin'];
      S.clock = 161;
      showLine('juno', 'Dead air at 2:40. If we are silent at three, the buyers get our frequency.', 99999);
    },
  },
  2: {
    t: 5200,
    pointer: [430, 470],
    labels: true,
    setup() {
      goTo('hallway', 'default', false);
      S.x = 610;
      S.y = 590;
      S.facing = -1;
      ['torch', 'record', 'fuse', 'logpage'].forEach(give);
      ['vaultOpen', 'rudyAwake', 'batteryBought', 'lockerOpen', 'flashTaken', 'mugTaken', 'coinTaken'].forEach((f) => setFlag(f));
      remember('rudy', 'coffee');
      S.solved = ['coin', 'vending', 'light', 'coffee', 'rudy', 'vault', 'record', 'log'];
      S.clock = 168;
      showLine('rudy', 'Thirty years nobody brought me a coffee, kid. Here — my last 30-amp fuse.', 99999);
    },
  },
  3: {
    t: 8100,
    pointer: [700, 560],
    labels: false,
    setup() {
      goTo('diner', 'default', false);
      S.x = 440;
      S.y = 575;
      S.facing = 1;
      ['torch', 'record', 'logpage', 'tape'].forEach(give);
      ['vaultOpen', 'rudyAwake', 'fuseIn', 'tapeTaken'].forEach((f) => setFlag(f));
      remember('rudy', 'coffee');
      S.solved = ['coin', 'vending', 'light', 'coffee', 'rudy', 'vault', 'record', 'log', 'fuse'];
      S.clock = 170;
      openMenu('Talk to Mags', [
        { text: 'You look tired, Mags. Sit with me a minute.', pick() {} },
        { text: 'Do you have the roof key?', pick() {} },
        { text: 'Tell me about Teo.', pick() {} },
        { text: 'I took your coffee to Rudy.', pick() {} },
      ]);
      showLine('mags', 'Rudy hasn\'t been in here since \'09. Tell him the pot misses him.', 99999);
    },
  },
  4: {
    t: 11700,
    pointer: [870, 380],
    labels: false,
    setup() {
      goTo('roof', 'default', false);
      S.x = 780;
      S.y = 585;
      S.facing = 1;
      ['record', 'logpage', 'roofkey', 'wrench'].forEach(give);
      ['vaultOpen', 'rudyAwake', 'fuseIn', 'roofOpen', 'gullFed', 'gullGone', 'feedIn', 'clampTight', 'onAir', 'toolboxOpen', 'wrenchTaken'].forEach((f) => setFlag(f));
      remember('rudy', 'coffee');
      remember('mags', 'kind');
      S.solved = ['coin', 'vending', 'light', 'coffee', 'rudy', 'vault', 'record', 'log', 'fuse', 'cable', 'mags', 'roofdoor', 'gull', 'feed', 'clamp'];
      S.clock = 179;
      showLine('juno', 'Eighty-eight point one, all the way to the harbour. We are ON AIR. One minute to spare.', 99999);
    },
  },
};

export function applyShot(n) {
  const shot = SHOTS[n] ?? (n === 5 ? { ...SHOTS[2], setup: () => (SHOTS[2].setup(), toggleNotebook()) } : null);
  if (!shot) return null;
  resetState();
  shot.setup();
  return shot;
}
