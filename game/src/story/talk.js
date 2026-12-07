// Conversations. Every neighbour remembers what Juno did or said: Rudy remembers the coffee,
// Mags remembers whether Juno was kind or in a hurry, Mrs. Ines remembers a promise, and Dex
// remembers being asked for a request. The endings read these memories back on air.

import { S, flag, give, has, remember, remembers, setFlag, solve, take } from '../core/state.js';
import { enqueue, say, run } from '../core/actions.js';
import { openMenu } from '../ui/dialogue.js';

const j = (w) => say('juno', w);
const r = (w) => say('rudy', w);
const m = (w) => say('mags', w);
const i = (w) => say('ines', w);
const d = (w) => say('dex', w);

export function talkToRudy(item) {
  if (!flag('rudyAwake')) {
    if (item === 'coffee') {
      enqueue(
        j('Rudy. Rudy. Owl Diner coffee, still hot.'),
        r('...Is that Mags\'s pot? Thirty years nobody brought me a coffee, kid.'),
        run(() => (take('coffee'), setFlag('rudyAwake'), remember('rudy', 'coffee'), solve('rudy'))),
        r('Transmitter\'s dead? Then TX MAIN blew again. Here — my last 30-amp fuse.'),
        run(() => give('fuse')),
        r('And take my gaffer off the cart if you need it. Teo used to patch the roof feed with it.'),
      );
      return;
    }
    enqueue(r('Mmmh... coffee... five more minutes, Teo...'), j('He is out cold. Something hot and strong might reach him.'));
    return;
  }
  const opts = [
    { text: 'What blows the transmitter, Rudy?', pick: () => enqueue(r('Old fuse box in the basement. TX MAIN goes first. Then the roof feed, if the gulls have been at it.')) },
    { text: 'Who has the roof key?', pick: () => enqueue(r('Teo kept the only one. When he retired he said "M. will keep it safe". Always figured M. was Mags.')) },
    { text: 'Did you know Teo well?', pick: () => enqueue(r('Thirty years. Every night at three he played the same song for her, across the street. Then he stopped. Then he was gone.')) },
  ];
  if (remembers('rudy', 'coffee')) opts.push({ text: 'Thanks for the fuse.', pick: () => enqueue(r('Thank YOU for the coffee. I\'ll remember it, kid. Say my name on air one day.')) });
  opts.push({ text: 'Back to work.', pick: () => enqueue(r('Go get \'em.')) });
  openMenu('Talk to Rudy', opts);
}

function giveRoofKey(reason) {
  const steps = [];
  if (!has('roofkey') && !flag('roofOpen')) {
    steps.push(m(reason));
    steps.push(run(() => (give('roofkey'), solve('mags'))));
    steps.push(m('He made me promise to keep it until somebody needed the roof more than I needed to remember him.'));
  }
  if (!flag('pieGiven')) {
    steps.push(m('And take a slice of pie. For whoever is hungrier than you.'));
    steps.push(run(() => (setFlag('pieGiven'), give('pie'))));
  }
  return steps;
}

export function talkToMags(item) {
  if (item === 'record') {
    remember('mags', 'record');
    enqueue(
      m('Where did you... "Slow Boats". He played that at three every night, so I\'d hear it over the grill.'),
      j('His note says "for M., every night at three". Mags, I need the roof to get us back on air.'),
      ...giveRoofKey('Then you\'ll need this. Teo\'s roof key. The little boat.'),
    );
    return;
  }
  if (item === 'logpage') {
    remember('mags', 'logpage');
    enqueue(
      m('"If I\'m gone, M. has the roof key." ...He wrote that down? The old fool.'),
      ...giveRoofKey('Here. He trusted me with it. I trust you.'),
    );
    return;
  }
  const opts = [];
  if (!remembers('mags', 'kind') && !remembers('mags', 'rushed')) {
    opts.push({
      text: 'You look tired, Mags. Sit with me a minute.',
      pick: () => {
        remember('mags', 'kind');
        enqueue(m('...Nobody\'s asked me to sit in forty years. Alright. One minute.'), m('Here. Rhubarb pie. For whoever is hungrier than you.'), run(() => (setFlag('pieGiven'), give('pie'))));
      },
    });
    opts.push({
      text: 'No time to chat — the station is dead.',
      pick: () => {
        remember('mags', 'rushed');
        enqueue(m('Hmph. Then go fix it, honey. The coffee pot is where it always is.'));
      },
    });
  }
  opts.push({
    text: 'Do you have the roof key?',
    pick: () =>
      enqueue(
        has('roofkey') || flag('roofOpen') ? m('You already have it, honey. Keep it safe.') : m('Teo\'s key? Why would a cook have the radio\'s roof key? ...Show me why you need it.'),
      ),
  });
  opts.push({ text: 'Tell me about Teo.', pick: () => enqueue(m('He sang bass in the Harbor Four. I sang lead. We were going to be famous. We were famous on Elm Street, which was enough.')) });
  if (remembers('rudy', 'coffee')) opts.push({ text: 'I took your coffee to Rudy.', pick: () => enqueue(m('Did you now. Rudy hasn\'t been in here since \'09. Tell him the pot misses him.')) });
  opts.push({ text: 'See you after sign-off.', pick: () => enqueue(m(flag('onAir') ? 'I\'ll be listening, Juno.' : 'Go on. Get us back on the air.')) });
  openMenu('Talk to Mags', opts);
}

export function talkToInes() {
  if (flag('onAir')) {
    enqueue(i(remembers('ines', 'promise') ? 'I heard it come back, dear. You kept your promise.' : 'I hear you again. Thank you for telling me the truth.'));
    return;
  }
  if (flag('inesDone')) {
    enqueue(j('Line 2 is quiet. She is waiting for three o\'clock.'));
    return;
  }
  enqueue(
    i('Juno? My radio is hissing. Is it true they are selling the station? Eighteen years I fall asleep to you.'),
    run(() =>
      openMenu('Answer Mrs. Ines', [
        {
          text: 'We\'ll be back on before three. I promise.',
          pick: () => (remember('ines', 'promise'), setFlag('inesDone'), enqueue(i('Then I\'ll stay up. I\'ll keep the kettle on.'))),
        },
        {
          text: 'The truth? If we\'re silent at three, the buyers win.',
          pick: () => (remember('ines', 'truth'), setFlag('inesDone'), enqueue(i('Then don\'t be silent, dear. I\'ll tell my sister to listen too.'))),
        },
      ]),
    ),
  );
}

export function talkToDex() {
  if (flag('dexDone')) {
    enqueue(j('The payphone is quiet. Somewhere on Route 9, Dex is waiting for his song.'));
    return;
  }
  enqueue(
    d('Juno Vale? It\'s Dex. Long-haul. My radio died on Route 9, so I\'m calling the payphone outside your window. Is this dumb?'),
    j('It\'s 2:40 AM and you called a payphone to report dead air. It\'s beautiful, Dex.'),
    d('Listen. When I came through the harbour, the gulls were tearing up every roof antenna in town. They only stop for Mags\'s pie.'),
    run(() =>
      openMenu('Answer Dex', [
        { text: 'Any request when we\'re back?', pick: () => (remember('dex', 'request'), setFlag('dexDone'), enqueue(d('Something slow. Something with boats in it.'))) },
        { text: 'Thanks, Dex. Keep driving.', pick: () => (setFlag('dexDone'), enqueue(d('Ten-four. Get the lights back on.'))) },
      ]),
    ),
  );
}

/** Lines the neighbours call in with after the broadcast, built from what they remember. */
export function callIns() {
  const lines = [];
  if (remembers('ines', 'promise')) lines.push(['ines', 'You promised, and you kept it. The kettle is still warm, Juno.']);
  if (remembers('ines', 'truth')) lines.push(['ines', 'My sister and I are both listening. Thank you for the truth.']);
  if (remembers('rudy', 'coffee')) lines.push(['rudy', 'Heard my name on the radio. Thirty years. Tell Mags the pot can stop missing me.']);
  if (remembers('mags', 'kind')) lines.push(['mags', 'One minute on a stool. That\'s all it took, honey.']);
  if (remembers('mags', 'rushed')) lines.push(['mags', 'You were rude to me tonight, Juno Vale. You are forgiven. This once.']);
  if (remembers('dex', 'request')) lines.push(['dex', 'Route 9 just came back to life. Something slow, something with boats. You remembered.']);
  return lines;
}

export const NEIGHBOURS = ['Rudy', 'Mags', 'Mrs. Ines', 'Dex'];
export const memoryCount = () => S.memory.length;
