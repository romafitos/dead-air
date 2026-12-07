// Pell, night harbourmaster of Pier 9 and once the Harbor Four's drummer. He remembers what
// Juno tells him about Mags and Teo, and at dawn he talks about the night from what he saw.

import { S, flag, remember, remembers, setFlag, solve } from '../core/state.js';
import { enqueue, say, run } from '../core/actions.js';
import { openMenu } from '../ui/dialogue.js';

const j = (w) => say('juno', w);
const p = (w) => say('pell', w);
const m = (w) => say('mags', w);
const r = (w) => say('rudy', w);

/** Talking to Pell at night: what he asks of Juno, and what he remembers she told him. */
export function talkToPell(item) {
  if (item === 'photo' || item === 'record') {
    remember('pell', 'band');
    enqueue(
      p(item === 'photo' ? 'The Harbor Four. That is me at the back, hitting things. Mags sang, Teo played bass badly and loudly.' : '"Slow Boats." I counted it in, 1974. One, two — and then Mags.'),
      p('Teo wrote it for the fleet, you know. For bringing them home. Two bells, then the song.'),
      run(() => solve('pell')),
    );
    return;
  }
  if (item === 'tidetable') {
    remember('pell', 'tide');
    enqueue(
      p('Teo\'s tide table. "3:00 AM — two bells, then the song." He rang the pier bell into the mic every night.'),
      j('Then that is what goes out at three.'),
    );
    return;
  }
  if (item === 'clapper') {
    enqueue(p('The clapper! Put it on the bell, girl, not in my hand.'));
    return;
  }
  const first = !flag('pellMet');
  setFlag('pellMet');
  if (first) enqueue(p('Six boats out in that fog, Juno. They steer home on your three o\'clock. Teo used to ring the pier bell into the microphone.'));
  const opts = [];
  opts.push({ text: 'Who rings the bell for them tonight?', pick: () => enqueue(p('Nobody. The clapper is gone. Teo locked it in his dinghy so no fool would ring us home by mistake.')) });
  opts.push({ text: 'Where is the key to Teo\'s dinghy?', pick: () => enqueue(p('Every lock Teo owned took the same key. Shaped like a little boat. Ask whoever he trusted most.')) });
  if (remembers('mags', 'photo') || remembers('mags', 'jukebox')) {
    opts.push({ text: 'Mags is singing again, Pell. In the diner.', pick: () => (remember('pell', 'mags'), enqueue(p('...Is she. Then I will have my breakfast at the Owl. First time since 1979.'))) });
  }
  if (remembers('rudy', 'coffee')) opts.push({ text: 'Rudy is awake up at the station.', pick: () => (remember('pell', 'rudy'), enqueue(p('Rudy Okafor, awake before three? Tell him the harbour still owes him a pint.'))) });
  opts.push({ text: 'I have to get back to the station.', pick: () => enqueue(p(flag('bellRung') ? 'Go. And put that bell on the air.' : 'Go. The fog will wait. The buyers will not.')) });
  openMenu('Talk to Pell', opts);
}

/** What Pell says at dawn, from what he saw and what Juno told him. */
export function pellAtDawn() {
  const lines = [p(S.ending === 'bells' ? 'Two bells and the song, at three, like Teo. All six home, Juno. All six.' : 'They found their way in on your voice. Took them till dawn, but they found it.')];
  if (remembers('pell', 'band')) lines.push(p('The Harbor Four, together on one pier. All we are missing is a bass played badly.'));
  if (remembers('pell', 'mags')) lines.push(p('Breakfast at the Owl, then. You told me she was singing again. You were right.'));
  if (remembers('pell', 'rudy')) lines.push(r('Pell! I hear the harbour owes me a pint.'));
  enqueue(...lines);
}

export function magsAtDawn() {
  enqueue(m(remembers('pell', 'mags') ? 'Pell Mendes, at my counter for breakfast. You did that, Juno. Don\'t argue.' : 'I closed the diner to watch the boats. First time in forty years. Don\'t tell anyone.'));
}

export function rudyAtDawn() {
  enqueue(r(remembers('rudy', 'tape') ? 'Teo\'s voice on a tape, the fleet home on a bell. He would have liked tonight.' : 'Three o\'clock and I was awake for it. Thirty years. Coffee helps.'));
}

/** Pell's call-ins for the ending card, built from what he remembers. */
export function pellCallIns() {
  const lines = [];
  if (flag('bellRung') && flag('onAir')) lines.push(['pell', 'Pier 9 here. Two bells on the radio and the first boat is turning in. Thank you, Juno.']);
  if (remembers('pell', 'band')) lines.push(['pell', 'The Harbor Four is listening. All of us that are left.']);
  return lines;
}

