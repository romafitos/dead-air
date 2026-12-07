// The five endings: once WKND is back on air, Juno chooses what Elm Street hears at 3:00.
// Each ending plays the neighbours' call-ins from what they remember, then shows its card.
// The song ending changes if the diner jukebox plays again; the honest ending changes if
// Juno read the buyers' letter; the licence ending needs the station licence in hand; the harbour bells ending
// needs the pier bell rung and Teo's tide table, and brings the fleet home out of the fog.
// Every ending then walks Juno down to Pier 9 at dawn for the finale.

import { S, flag, has, remembers, setFlag } from '../core/state.js';
import { enqueue, say, run, wait } from '../core/actions.js';
import { openMenu } from '../ui/dialogue.js';
import { slowBoats } from '../audio/radio.js';
import { callIns } from './talk.js';

export const ENDINGS = {
  song: {
    title: 'The Three O\'Clock Song',
    blurb: 'At 3:00 AM, "Slow Boats" plays across Elm Street for the first time in eleven years. In the Owl Diner, Mags turns off the grill and listens.',
  },
  log: {
    title: 'Teo\'s Log',
    blurb: 'Juno reads an old engineer\'s last entry on air. Half the town learns who M. was. The other half already knew.',
  },
  honest: {
    title: 'The Honest Hour',
    blurb: 'Juno tells the town everything: the sale, the deadline, the dead air. By 3:10 the phone lines are full of people who want to keep it.',
  },
  licence: {
    title: 'The Licence Hour',
    blurb: 'Juno reads the station licence on air, number by number, and tells the buyers\' lawyer — live — that WKND 88.1 is ours by law. The lawyer calls in, and concedes.',
  },
  bells: {
    title: 'Two Bells for Home',
    blurb: 'Juno rings Teo\'s pier bell into the microphone, twice, then plays the song. Out in the fog, six wheelhouse radios hear it, and six boats turn for Pier 9.',
  },
};

/** What happened after, read from what Juno did tonight: one line per ending, plus a line
 * for every neighbour who will remember the night differently because of it. */
export function endingAfter(id) {
  const lines = [];
  if (id === 'song') {
    lines.push('By 3:05 the whole street is humming it. Mags wipes the grill down in time.');
    if (S.flags.jukeFixed) lines.push('In the Owl Diner, the jukebox plays side B on repeat until dawn.');
    if (S.memory.some((m) => m.who === 'rudy' && m.what === 'coffee')) lines.push('Rudy mops the hallway to the rhythm, and does not miss a step.');
    if (S.memory.some((m) => m.who === 'mags' && m.what === 'photo')) lines.push('Mags keeps the photo by the register, where the whole diner can see it.');
  }
  if (id === 'log') {
    lines.push('Half the town learns who M. was. The other half already knew — and tells the first half.');
    if (S.flags.messageHeard) lines.push('Teo\'s tape stays in the archive, labelled in pencil: "Play again when the town forgets."');
    if (S.memory.some((m) => m.who === 'rudy' && m.what === 'tape')) lines.push('Rudy tells the story to anyone who will listen, and to several who will not.');
  }
  if (id === 'honest') {
    lines.push('By 3:10 the phone lines are full. By dawn there is a queue outside the station with placards.');
    if (S.flags.letterTaken) lines.push('The buyers\' letter is pinned to the station door, where the whole town can read the price.');
    if (S.memory.some((m) => m.who === 'dex' && m.what === 'ticket')) lines.push('Dex passes the wreckers on Route 9 and radios ahead: "Turn around. The town is awake."');
    if (S.memory.some((m) => m.who === 'ines' && m.what === 'truth')) lines.push('Mrs. Ines and her sister make tea for the queue, and the queue becomes a party.');
  }
  if (id === 'licence') {
    lines.push('The lawyer withdraws the offer before the kettle boils. The licence stays on the wall.');
    if (S.memory.some((m) => m.who === 'ines' && m.what === 'licence')) lines.push('Mrs. Ines falls asleep to the licence number, like a lullaby, and sleeps through till morning.');
    if (S.memory.some((m) => m.who === 'dex' && m.what === 'licence')) lines.push('Dex radios it down Route 9: the licence is safe, and so is the whole highway.');
  }
  if (id === 'bells') {
    lines.push('By dawn all six boats are tied up at Pier 9, and nobody on Elm Street sells a frequency to anybody.');
    if (remembers('pell', 'band')) lines.push('Pell counts in "Slow Boats" on an upturned crate. The Harbor Four plays again, three of them, badly.');
  }
  return lines;
}

export function openBroadcast() {
  const opts = [];
  if (has('record')) opts.push({ text: 'Play "Slow Boats" for Mags, at three, like Teo did.', pick: () => broadcast('song') });
  if (has('logpage')) opts.push({ text: 'Read Teo\'s last log entry on air.', pick: () => broadcast('log') });
  opts.push({ text: 'Tell Elm Street the truth about the sale.', pick: () => broadcast('honest') });
  if (flag('bellRung') && has('tidetable')) opts.push({ text: 'Ring Teo\'s two bells on air, then the song — bring the fleet home.', pick: () => broadcast('bells') });
  if (has('licence')) opts.push({ text: 'Read the station licence on air — WKND 88.1 is ours, by law.', pick: () => broadcast('licence') });
  openMenu('3:00 AM — what goes out on 88.1?', opts);
}

function broadcast(id) {
  const intro = {
    song: ['juno', 'This is WKND 88.1, and it is three o\'clock. This one is for M., from Teo. Every night at three.'],
    log: ['juno', 'This is WKND 88.1. I want to read you something an engineer wrote here, on his last night.'],
    honest: ['juno', 'This is WKND 88.1. Elm Street, you should know what nearly happened tonight.'],
    licence: ['juno', 'This is WKND 88.1. Before anything else tonight, I am going to read you a document. Licence number WKND-1974-0881, held by this station, in my hand.'],
    bells: ['juno', 'This is WKND 88.1, three o\'clock, and this is for every wheelhouse out in the fog. Two bells, like Teo rang them. Then the song.'],
  }[id];
  if (id === 'song' || id === 'bells') slowBoats();
  if (id === 'bells') enqueue(say('radio', '— dong... dong —', 2000), say('pell', 'Pier 9 calling 88.1 — I have one light, two... four... all six turning in!', 4200));
  enqueue(say(intro[0], intro[1], 4200), wait(400), say('radio', '— the phone lines light up —', 1800));
  if (id === 'song' && S.flags.jukeFixed) enqueue(say('mags', 'And in the Owl Diner, my own jukebox is singing it back. Side B, honey. Side B.', 4200));
  if (id === 'honest' && S.flags.letterTaken) enqueue(say('juno', 'Forty thousand dollars. Demolition at dawn. That is what they offered for forty years of nights.', 4200));
  if (id === 'licence') enqueue(say('radio', '— a lawyer calls in, and asks to be put on air —', 2200), say('juno', 'You heard the number. The licence is valid, the renewal is filed, and the station stays. Goodnight.', 4200));
  for (const [who, words] of callIns()) enqueue(say(who, words, 3800));
  enqueue(run(() => {
    S.ending = id;
    setFlag('ended');
  }));
}
