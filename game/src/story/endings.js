// The three endings: once WKND is back on air, Juno chooses what Elm Street hears at 3:00.
// Each ending plays the neighbours' call-ins from what they remember, then shows its card.

import { S, has, setFlag } from '../core/state.js';
import { enqueue, say, run, wait } from '../core/actions.js';
import { openMenu } from '../ui/dialogue.js';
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
};

export function openBroadcast() {
  const opts = [];
  if (has('record')) opts.push({ text: 'Play "Slow Boats" for Mags, at three, like Teo did.', pick: () => broadcast('song') });
  if (has('logpage')) opts.push({ text: 'Read Teo\'s last log entry on air.', pick: () => broadcast('log') });
  opts.push({ text: 'Tell Elm Street the truth about the sale.', pick: () => broadcast('honest') });
  openMenu('3:00 AM — what goes out on 88.1?', opts);
}

function broadcast(id) {
  const intro = {
    song: ['juno', 'This is WKND 88.1, and it is three o\'clock. This one is for M., from Teo. Every night at three.'],
    log: ['juno', 'This is WKND 88.1. I want to read you something an engineer wrote here, on his last night.'],
    honest: ['juno', 'This is WKND 88.1. Elm Street, you should know what nearly happened tonight.'],
  }[id];
  enqueue(say(intro[0], intro[1], 4200), wait(400), say('radio', '— the phone lines light up —', 1800));
  for (const [who, words] of callIns()) enqueue(say(who, words, 3800));
  enqueue(run(() => {
    S.ending = id;
    setFlag('ended');
  }));
}
