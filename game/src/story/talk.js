// Conversations. Every neighbour remembers what Juno did or said: Rudy remembers the coffee
// and Teo's tape, Mags remembers whether Juno was kind or in a hurry, the photo she was shown
// and her song playing again, Mrs. Ines remembers a promise, and Dex remembers being asked for
// a request and being told the licence is safe. The endings read these memories back on air.

import { pellCallIns } from './pelltalk.js';
import { S, flag, give, has, remember, remembers, setFlag, solve, solved, take } from '../core/state.js';
import { enqueue, say, run } from '../core/actions.js';
import { phoneRing } from '../audio/radio.js';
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
  if (flag('messageHeard') && !remembers('rudy', 'tape')) {
    opts.push({
      text: 'I heard Teo\'s voice on a tape. He left us the safe combination.',
      pick: () => {
        remember('rudy', 'tape');
        enqueue(r('...He recorded that the night he left. Said the station would need a voice that remembered. He meant you, kid.'));
      },
    });
  }
  if (flag('officeOpen')) opts.push({ text: 'The manager\'s office is open. He left in a hurry.', pick: () => enqueue(r('He left the day the buyers came. Took his keys, left his coffee. I have been mopping around his chair ever since.')) });
  if (flag('letterTaken')) opts.push({ text: 'The buyers offered $40,000. Demolition at dawn.', pick: () => enqueue(r('Forty thousand. For forty years of nights. I have mopped this floor for thirty of them. Tell the town, kid.')) });
  if (flag('jukeFixed')) opts.push({ text: 'The diner jukebox plays again. Side B.', pick: () => enqueue(r('Side B... I used to hear it through the wall, every night at three. Teo played it for her. He never stopped.')) });
  if (flag('catFed')) opts.push({ text: 'The alley cat showed me Teo\'s spare key.', pick: () => enqueue(r('That cat has lived here longer than I have. Teo fed him sardines every night. The key was his idea, not mine.')) });
  opts.push({ text: 'What was the 1978 incident?', pick: () => enqueue(r('1978. A storm took the mast, the windows blew in, and Teo broadcast from the basement with a broom for an antenna. The windows never opened again. "Sound insulation", he said. We all knew better.')) });
  opts.push({ text: 'Were you here for the flood in \'81?', pick: () => enqueue(r('I mopped the hallway while Teo broadcast from the roof. The water came up to the second step, and the town listened from their roofs. Best night this station ever had, and nobody got paid.')) });
  if (remembers('rudy', 'coffee')) opts.push({ text: 'Thanks for the fuse.', pick: () => enqueue(r('Thank YOU for the coffee. I\'ll remember it, kid. Say my name on air one day.')) });
  opts.push({ text: 'Stay awake, Rudy.', pick: () => enqueue(r('Awake is all I have ever been, kid. Go on. The station needs you vertical.')) });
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
  if (item === 'photo') {
    remember('mags', 'photo');
    enqueue(
      m('...Harbor Four, 1974. That is me singing, and that is Teo pretending he could play bass.'),
      m('He kept this in the manager\'s drawer? The old fool kept it where he could see it every day.'),
      run(() => solve('photo')),
      m('Thank you for bringing him back to me, Juno. Even for a minute.'),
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
  if (flag('catSeen') && !has('sardines') && !solved('cat')) {
    opts.push({
      text: 'There\'s a thin tabby in the alley. It looks hungry.',
      pick: () => enqueue(m('That cat? Teo fed him every night. Here — sardines. Feed him and he will show you things.'), run(() => give('sardines'))),
    });
  }
  if (flag('catFed')) opts.push({ text: 'Who drew the chalk owl on your back wall?', pick: () => enqueue(m('Some kid with a steady hand, years ago. I never washed it off. Some drawings are load-bearing, honey.')) });
  if (flag('jukeFixed') && !remembers('mags', 'jukebox')) {
    opts.push({
      text: 'The jukebox plays again. Slot C3, side B.',
      pick: () => {
        remember('mags', 'jukebox');
        enqueue(m('...That is my voice. Forty years, and it still knows the words. Play it at three, Juno. Play it for the whole street.'));
      },
    });
  }
  if (flag('letterTaken')) opts.push({ text: 'The buyers want $40,000 and demolition at dawn.', pick: () => enqueue(m('Forty thousand. For forty years of nights. Tell the town, Juno. Tell them at three.')) });
  if (flag('messageHeard') && !remembers('mags', 'tape')) {
    opts.push({
      text: 'I heard Teo\'s voice on a tape. He left us the safe combination.',
      pick: () => {
        remember('mags', 'tape');
        enqueue(m('...He recorded that? The night he left? He said the station would need a voice that remembered. He meant you, honey.'));
      },
    });
  }
  if (has('licence')) opts.push({ text: 'The station licence is in my hand.', pick: () => enqueue(m('Then they cannot take it. Not tonight, not ever. Read it loud at three, Juno.')) });
  opts.push({ text: 'Keep the pot warm, Mags.', pick: () => enqueue(m('The pot is always warm, honey. It has been warm since 1979, and it is not stopping tonight.')) });
  opts.push({ text: 'See you after sign-off.', pick: () => enqueue(m(flag('onAir') ? 'I\'ll be listening, Juno.' : 'Go on. Get us back on the air.')) });
  openMenu('Talk to Mags', opts);
}

export function talkToInes() {
  if (flag('onAir')) {
    enqueue(i(remembers('ines', 'promise') ? 'I heard it come back, dear. You kept your promise.' : 'I hear you again. Thank you for telling me the truth.'));
    if (has('licence')) enqueue(i('And the licence is safe in your pocket? Then they cannot take it, dear. Not tonight.'));
    return;
  }
  if (flag('inesDone')) {
    enqueue(j('Line 2 is quiet. She is waiting for three o\'clock.'));
    return;
  }
  phoneRing();
  enqueue(
    i('Juno? My radio is hissing. Is it true they are selling the station? Eighteen years I fall asleep to you.'),
    run(() => {
      const inesOpts = [
        {
          text: 'We\'ll be back on before three. I promise.',
          pick: () => (remember('ines', 'promise'), setFlag('inesDone'), enqueue(i('Then I\'ll stay up. I\'ll keep the kettle on.'))),
        },
        {
          text: 'The truth? If we\'re silent at three, the buyers win.',
          pick: () => (remember('ines', 'truth'), setFlag('inesDone'), enqueue(i('Then don\'t be silent, dear. I\'ll tell my sister to listen too.'))),
        },
        {
          text: 'Say nothing. Just listen with her a moment.',
          pick: () => (remember('ines', 'quiet'), setFlag('inesDone'), enqueue(i('...The hiss is company enough, dear. I will stay up.'))),
        },
      ];
      if (flag('safeOpen')) {
        inesOpts.push({
          text: 'The licence is safe. I\'m going to read it on air.',
          pick: () => (remember('ines', 'licence'), setFlag('inesDone'), enqueue(i('Then read it loud, dear. The whole street will hear.'))),
        });
      }
      openMenu('Answer Mrs. Ines', inesOpts);
    }),
  );
}

export function talkToDex() {
  if (flag('dexDone')) {
    if (flag('onAir') && !flag('dexCalledBack')) {
      enqueue(
        d('Juno? Dex again — truck stop, mile 40. Your signal just came back like somebody flipped a switch.'),
        j('That was me, Dex. That was us.'),
        d('Then keep it on, Juno. Route 9 is listening, and Route 9 does not forget.'),
        run(() => setFlag('dexCalledBack')),
      );
      return;
    }
    enqueue(j('The payphone is quiet. Somewhere on Route 9, Dex is waiting for his song.'));
    return;
  }
  phoneRing();
  const dexOpts = [{ text: 'Any request when we\'re back?', pick: () => (remember('dex', 'request'), setFlag('dexDone'), enqueue(d('Something slow. Something with boats in it.'))) }];
  dexOpts.push({ text: 'What\'s Route 9 like tonight?', pick: () => enqueue(d('Fog on the harbour road, gulls on every antenna, and one radio station missing. Fix that, Juno, and the whole highway hears you.')) });
  if (has('ticket') && !remembers('dex', 'ticket')) {
    dexOpts.unshift({
      text: 'The manager took the 2:30 bus out of town. Tonight.',
      pick: () => (remember('dex', 'ticket'), setFlag('dexDone'), enqueue(d('2:30 to the city? That is the demolition crew\'s bus, Juno. He will be back at dawn with the wreckers.'))),
    });
  }
  if (has('licence')) {
    dexOpts.unshift({
      text: 'The station licence is safe. They can\'t take it tonight.',
      pick: () => (remember('dex', 'licence'), setFlag('dexDone'), enqueue(d('Then I\'ll be listening at three, Juno. All of Route 9 will be.'))),
    });
  } else {
    dexOpts.push({ text: 'Thanks, Dex. Keep driving.', pick: () => (setFlag('dexDone'), enqueue(d('Ten-four. Get the lights back on.'))) });
  }
  enqueue(
    d('Juno Vale? It\'s Dex. Long-haul. My radio died on Route 9, so I\'m calling the payphone outside your window. Is this dumb?'),
    j('It\'s 2:40 AM and you called a payphone to report dead air. It\'s beautiful, Dex.'),
    d('Listen. When I came through the harbour, the gulls were tearing up every roof antenna in town. They only stop for Mags\'s pie.'),
    run(() => openMenu('Answer Dex', dexOpts)),
  );
}

/** Lines the neighbours call in with after the broadcast, built from what they remember. */
export function callIns() {
  const lines = [];
  if (remembers('ines', 'promise')) lines.push(['ines', 'You promised, and you kept it. The kettle is still warm, Juno.']);
  if (remembers('ines', 'truth')) lines.push(['ines', 'My sister and I are both listening. Thank you for the truth.']);
  if (remembers('ines', 'quiet')) lines.push(['ines', 'You listened with me, dear. The hiss was company enough.']);
  if (remembers('ines', 'licence')) lines.push(['ines', 'You read it loud, dear. The whole street heard. The licence is safe.']);
  if (remembers('rudy', 'coffee')) lines.push(['rudy', 'Heard my name on the radio. Thirty years. Tell Mags the pot can stop missing me.']);
  if (remembers('rudy', 'tape')) lines.push(['rudy', 'Teo\'s voice, on a tape. He said the station would need someone who remembered. He was right.']);
  if (remembers('mags', 'kind')) lines.push(['mags', 'One minute on a stool. That\'s all it took, honey.']);
  if (remembers('mags', 'rushed')) lines.push(['mags', 'You were rude to me tonight, Juno Vale. You are forgiven. This once.']);
  if (remembers('mags', 'photo')) lines.push(['mags', 'You brought him back to me for a minute. The Harbor Four, 1974. Thank you, Juno.']);
  if (remembers('mags', 'jukebox')) lines.push(['mags', 'My voice, coming out of my own jukebox. Forty years, and it still knows the words.']);
  if (remembers('mags', 'tape')) lines.push(['mags', 'He recorded that tape for you, Juno. He always knew who would come after him.']);
  if (remembers('dex', 'request')) lines.push(['dex', 'Route 9 just came back to life. Something slow, something with boats. You remembered.']);
  if (remembers('dex', 'licence')) lines.push(['dex', 'All of Route 9 is listening at three. The licence is safe, and so are we.']);
  if (remembers('dex', 'ticket')) lines.push(['dex', 'That 2:30 bus? I passed it on Route 9. The wreckers were already on it. You beat them, Juno.']);
  lines.push(...pellCallIns());
  return lines;
}

export const NEIGHBOURS = ['Rudy', 'Mags', 'Mrs. Ines', 'Dex', 'Pell'];
export const memoryCount = () => S.memory.length;
