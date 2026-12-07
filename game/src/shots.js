// Screenshot set-ups: ?shot=1..4 puts the night in a chosen moment, so every screenshot is a
// real render of the game's own code in four different moods. Shot 1 is the cover: Juno big in
// frame, the ON AIR sign, a dialogue line and two objects in the strip. Shot 2 catches her
// mid-stride, arriving in the hallway. Shot 4 is the finale: dawn on Pier 9.

import { S, give, remember, resetState, setFlag } from './core/state.js';
import { goTo } from './core/rooms.js';
import { setWalkPose } from './core/walk.js';
import { showLine, openMenu } from './ui/dialogue.js';
import { toggleNotebook } from './ui/notebook.js';

export const SHOTS = {
  1: {
    t: 2400,
    pointer: [748, 392],
    // Cover label set only: the booth has 12 hotspots and naming them all piles the
    // pills over Juno and the mixer ("spare headphones" over "line 2", the office name
    // clipped at the edge). The rings still show for every hotspot; only these seven
    // names print, so the cover reads clean at 300 px. The ON AIR sign name is left
    // out too — the dialogue box covers it anyway.
    labels: ['mic', 'phone', 'window', 'shelf', 'couch', 'door', 'office'],
    setup() {
      goTo('booth', 'default', false);
      S.x = 640;
      S.y = 618;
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
      S.x = 420;
      S.y = 595;
      S.facing = 1;
      setWalkPose(true, 1.2);
      ['torch', 'record', 'fuse', 'logpage'].forEach(give);
      ['vaultOpen', 'rudyAwake', 'batteryBought', 'lockerOpen', 'flashTaken', 'mugTaken', 'coinTaken'].forEach((f) => setFlag(f));
      remember('rudy', 'coffee');
      S.solved = ['coin', 'vending', 'light', 'coffee', 'rudy', 'vault', 'record', 'log'];
      S.clock = 168;
      showLine('juno', 'Back from the diner. Rudy, I need your fuse — and your gaffer.', 99999);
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
    // The finale: dawn on Pier 9 after the Two Bells ending, the fleet home, Pell, Mags and
    // Rudy on the pier because each of them remembers what Juno did tonight.
    t: 14300,
    pointer: [1010, 420],
    labels: ['pell', 'mags', 'rudy'],
    setup() {
      ['onAir', 'bellRung', 'seatOpen', 'dinghyIn', 'hookTaken', 'rudyAwake', 'jukeFixed', 'ended', 'dawn'].forEach((f) => setFlag(f));
      ['record', 'tidetable', 'licence', 'photo'].forEach(give);
      remember('mags', 'photo');
      remember('rudy', 'coffee');
      remember('pell', 'band');
      remember('pell', 'mags');
      S.ending = 'bells';
      goTo('harbour', 'street', false);
      S.x = 470;
      S.y = 600;
      S.facing = 1;
      S.solved = Array.from({ length: 31 }, (_, i) => `p${i}`);
      S.clock = 180;
      showLine('pell', 'Two bells and the song, at three, like Teo. All six home, Juno. All six.', 99999);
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
