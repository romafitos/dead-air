// The station manager's office, reached from the booth or the alley service door: a desk
// still holding the buyers' letter, a wall safe that takes the year WKND first went on air,
// a filing cabinet full of stamped paper, and a window over Elm Street. He left in a hurry.

import { PAL } from '../art/palette.js';
import { ellipse, fillPoly, fillRound, glow, line, linear, text, FONT } from '../art/draw.js';
import { flag, give, setFlag, solve } from '../core/state.js';
import { approach, say, run } from '../core/actions.js';


function paintManagerOffice(ctx, t) {
  ctx.fillStyle = linear(ctx, 0, 0, 0, 470, [[0, '#2e2a40'], [1, '#463a52']]);
  ctx.fillRect(0, 0, 1280, 470);
  // the window over Elm Street, the diner neon glowing back
  fillRound(ctx, 1120, 90, 140, 170, 6, '#141a30');
  text(ctx, 'OWL', 1190, 170, { size: 26, color: flag('onAir') ? '#ff8a6a' : '#5a3040', weight: 'bold', font: FONT.sans, align: 'center' });
  glow(ctx, 1190, 180, 90, 'rgba(255,130,90,0.25)');
  // the licence-renewal notice pinned by the window
  fillRound(ctx, 980, 90, 120, 150, 3, PAL.paper);
  text(ctx, 'LICENCE', 1040, 130, { size: 14, color: '#8a2f2f', weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, 'RENEWAL', 1040, 148, { size: 14, color: '#8a2f2f', weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, 'DUE 3:00 AM', 1040, 180, { size: 13, color: '#2e2420', weight: 'bold', font: FONT.sans, align: 'center' });
  text(ctx, 'TONIGHT', 1040, 200, { size: 13, color: '#2e2420', weight: 'bold', font: FONT.sans, align: 'center' });
  // a shelf of station manuals on the back wall
  fillRound(ctx, 320, 180, 140, 140, 4, '#5a3c2a');
  for (let s = 0; s < 2; s++) {
    ctx.fillStyle = '#7a553a';
    ctx.fillRect(320, 240 + s * 60, 140, 8);
    for (let k = 0; k < 7; k++) {
      ctx.fillStyle = ['#c8423a', '#3fd0c0', '#f0a640', '#6b2f45', '#e8d6ae', '#5c7fa8', '#2b2448'][k];
      ctx.fillRect(328 + k * 18, 248 + s * 60 - 44 - (k % 3) * 4, 14, 48);
    }
  }
  text(ctx, 'MANUALS', 390, 170, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the wall safe, dial and all
  fillRound(ctx, 700, 120, 170, 170, 8, '#5d6478');
  fillRound(ctx, 714, 134, 142, 142, 6, flag('safeOpen') ? '#14111e' : '#3a3f4e');
  if (!flag('safeOpen')) {
    ctx.beginPath();
    ctx.arc(785, 205, 34, 0, Math.PI * 2);
    ctx.strokeStyle = '#c8ccd8';
    ctx.lineWidth = 6;
    ctx.stroke();
    line(ctx, 785, 205, 785 + Math.cos(-0.6) * 30, 205 + Math.sin(-0.6) * 30, '#c8ccd8', 4);
    for (let k = 0; k < 10; k++) ellipse(ctx, 785 + Math.cos(k * 0.628) * 26, 205 + Math.sin(k * 0.628) * 26, 2, 2, '#8c93a8');
  } else {
    glow(ctx, 785, 205, 90, 'rgba(255,210,120,0.4)');
    fillRound(ctx, 740, 180, 90, 50, 3, PAL.paper);
    text(ctx, 'LICENCE', 785, 212, { size: 13, color: '#2e2420', weight: 'bold', font: FONT.sans, align: 'center' });
  }
  text(ctx, 'SAFE', 785, 110, { size: 14, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the filing cabinet, drawers stamped with the buyers' logo
  fillRound(ctx, 120, 180, 170, 300, 6, '#4a5d5a');
  for (let k = 0; k < 4; k++) {
    fillRound(ctx, 132, 196 + k * 70, 146, 58, 4, '#3a4a48');
    fillRound(ctx, 190, 220 + k * 70, 30, 8, 3, PAL.steelLite);
    text(ctx, 'SOLD?', 205, 246 + k * 70, { size: 12, color: '#c8423a', weight: 'bold', font: FONT.sans, align: 'center' });
  }
  // the desk: the buyers' letter, the drawer with the photo, the office radio
  fillRound(ctx, 380, 380, 420, 24, 4, '#6a4630');
  line(ctx, 400, 404, 400, 500, '#4a3020', 8);
  line(ctx, 780, 404, 780, 500, '#4a3020', 8);
  // the manager's phone, voicemail light blinking
  fillRound(ctx, 396, 348, 66, 26, 6, '#2b2b36');
  fillRound(ctx, 392, 338, 74, 12, 7, '#3b3b48');
  ellipse(ctx, 452, 360, 4, 4, flag('voicemailHeard') ? '#5a5030' : '#ff6040');
  if (!flag('voicemailHeard')) glow(ctx, 452, 360, 22, 'rgba(255,90,60,0.5)');
  if (!flag('letterTaken')) {
    fillPoly(ctx, [[470, 340], [560, 336], [564, 380], [472, 382]], PAL.paper);
    for (let k = 0; k < 3; k++) line(ctx, 480, 350 + k * 9, 552, 348 + k * 9, '#7a6a52', 2);
    text(ctx, 'OFFER', 516, 396, { size: 11, color: '#8a2f2f', weight: 'bold', font: FONT.sans, align: 'center' });
  }
  fillRound(ctx, 620, 350, 90, 34, 4, '#4a3020');
  ellipse(ctx, 665, 367, 6, 6, PAL.sodium);
  if (!flag('photoTaken')) {
    fillPoly(ctx, [[640, 356], [690, 356], [690, 378], [640, 378]], '#e8d6ae');
    ellipse(ctx, 665, 367, 8, 8, '#3fd0c0');
  }
  // the office radio, silent until the station lives again
  fillRound(ctx, 700, 300, 90, 46, 6, '#2b2b36');
  fillRound(ctx, 712, 312, 40, 22, 3, flag('onAir') ? '#3fd0c0' : '#1b1626');
  ellipse(ctx, 770, 323, 8, 8, flag('onAir') ? '#ff4040' : '#5a5030');
  if (flag('onAir')) glow(ctx, 732, 323, 50, 'rgba(63,208,192,0.4)');
  // the booth door (left) and the service door (right)
  fillRound(ctx, 0, 300, 60, 200, 4, '#4a3348');
  text(ctx, 'BOOTH', 30, 290, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  fillRound(ctx, 1220, 300, 60, 200, 4, flag('officeOpen') ? '#14111e' : '#5d6478');
  text(ctx, 'ALLEY', 1250, 290, { size: 13, color: PAL.cream, weight: 'bold', font: FONT.sans, align: 'center' });
  // the key hooks on the back wall: BOOTH, VAULT, ROOF — all empty
  fillRound(ctx, 520, 180, 120, 90, 4, '#4a3020');
  ['BOOTH', 'VAULT', 'ROOF'].forEach((label, k) => {
    ellipse(ctx, 550 + k * 40, 210, 4, 4, PAL.sodium);
    text(ctx, label, 550 + k * 40, 250, { size: 10, color: '#8a7a64', weight: 'bold', font: FONT.sans, align: 'center' });
  });
  // coat stand with the manager's coat, still hanging where he left it
  line(ctx, 90, 500, 90, 300, '#4a3020', 6);
  line(ctx, 60, 330, 120, 330, '#4a3020', 5);
  fillRound(ctx, 60, 290, 60, 24, 6, '#6a4630');
  fillPoly(ctx, [[66, 340], [114, 340], [120, 460], [60, 460]], '#3a3f4e');
  fillPoly(ctx, [[66, 340], [90, 340], [90, 460], [60, 460]], '#2e3340');
  if (!flag('ticketTaken')) fillRound(ctx, 96, 400, 16, 10, 2, PAL.paper);
  // floor
  ctx.fillStyle = linear(ctx, 0, 470, 0, 640, [[0, '#4a3a42'], [1, '#241a20']]);
  ctx.fillRect(0, 470, 1280, 170);
  for (let x = 0; x < 1280; x += 90) line(ctx, x, 470, x - 50, 640, 'rgba(0,0,0,0.15)', 2);
}

function spots() {
  const list = [];
  const at = (id) => list.find((s) => s.id === id);
  list.push({ id: 'booth', name: 'Studio B', shape: { x: 0, y: 300, w: 60, h: 200 }, at: [80, 560], kind: 'exit', to: 'booth', dir: Math.PI });
  list.push({ id: 'alley', name: 'alley', shape: { x: 1220, y: 300, w: 60, h: 200 }, at: [1200, 560], kind: 'exit', to: 'alley', dir: 0 });
  list.push({
    id: 'desk', name: 'manager\'s desk', shape: { x: 380, y: 330, w: 420, h: 170 }, at: [590, 560], kind: 'use',
    look: () => approach(at('desk'), j(flag('letterTaken') ? 'The manager\'s desk. Coffee rings, a dead pen, and a drawer that still has a photo in it.' : 'The manager\'s desk. On top, a letter on heavy paper — the buyers\' offer.')),
    use: () => {
      if (flag('letterTaken')) return approach(at('desk'), j('The letter is in my pocket. The desk has nothing else to say.'));
      approach(at('desk'), j('"$40,000 for the frequency, demolition at dawn, and a signature line already filled in — except for mine."'), run(() => (setFlag('letterTaken'), give('letter'), solve('letter'))), j('They plan to knock the station down at dawn. Not if Elm Street hears about it first.'));
    },
  });
  list.push({
    id: 'drawer', name: 'desk drawer', shape: { x: 620, y: 350, w: 90, h: 34 }, at: [665, 560], kind: 'use',
    look: () => approach(at('drawer'), j(flag('photoTaken') ? 'The drawer, empty now. It held one photo for eleven years.' : 'The desk drawer is stuck half open. Something is inside.')),
    use: () => {
      if (flag('photoTaken')) return approach(at('drawer'), j('Paperclips and a rubber band. That is all the manager left.'));
      approach(at('drawer'), j('A photograph: Teo on bass, Mags singing lead, Harbor Four, 1974. The corners are worn soft from being held.'), run(() => (setFlag('photoTaken'), give('photo'))));
    },
  });
  list.push({
    id: 'safe', name: 'wall safe', shape: { x: 700, y: 120, w: 170, h: 170 }, at: [785, 560], kind: 'use',
    look: () => approach(at('safe'), j(flag('safeOpen') ? 'The safe, open. The licence was inside all along.' : 'The wall safe. Four digits, and Teo\'s handwriting on the dial: "the year we first went on air".')),
    use: () => {
      if (flag('safeOpen')) return approach(at('safe'), j('Empty. The licence is with me now.'));
      if (!flag('messageHeard')) return approach(at('safe'), j('A four-digit combination. The year WKND first went on air — Teo would know. Somebody left his voice on a tape somewhere.'));
      approach(at('safe'), j('Nineteen seventy-four. The year of the first broadcast.'), run(() => (setFlag('safeOpen'), give('licence'), solve('safe'))), j('The station licence, in my hand. WKND 88.1 is ours — by law, not just by habit.'));
    },
  });
  list.push({
    id: 'coat', name: 'manager\'s coat', shape: { x: 60, y: 330, w: 60, h: 130 }, at: [110, 560], kind: 'use',
    look: () => approach(at('coat'), j(flag('ticketTaken') ? 'The manager\'s coat, empty now. It still smells of his cigarettes.' : 'The manager\'s coat, still on its hook. Something white sticks out of the pocket.')),
    use: () => {
      if (flag('ticketTaken')) return approach(at('coat'), j('Pockets, lining, nothing. He took everything else.'));
      approach(at('coat'), j('A bus ticket, 2:30 to the city, for tonight. He left on the last bus out — and he will be back at dawn with the demolition crew.'), run(() => (setFlag('ticketTaken'), give('ticket'), solve('ticket'))));
    },
  });
  list.push({
    id: 'cabinet', name: 'filing cabinet', shape: { x: 120, y: 180, w: 170, h: 300 }, at: [205, 560], kind: 'look',
    look: () => approach(at('cabinet'), j('Four drawers of buyers\' files, every one stamped with the same logo. They have been circling this station for years.')),
    use: () => approach(at('cabinet'), j('Locked. The manager took those keys too. The letter on his desk says enough.')),
  });
  list.push({
    id: 'notice', name: 'licence notice', shape: { x: 980, y: 90, w: 120, h: 150 }, at: [1040, 560], kind: 'look',
    look: () => approach(at('notice'), j('"Licence renewal due 3:00 AM tonight." If we are silent at three, the licence lapses — and the buyers\' letter becomes a deed.')),
    use: () => approach(at('notice'), j('It is pinned through the paper. I will not be the one to take it down.')),
  });
  list.push({
    id: 'radio', name: 'office radio', shape: { x: 700, y: 300, w: 90, h: 46 }, at: [745, 560], kind: 'use',
    look: () => approach(at('radio'), j(flag('onAir') ? 'The office radio, playing our own broadcast back to us.' : 'The office radio. Silent, like everything else tonight.')),
    use: () => approach(at('radio'), j(flag('onAir') ? 'That is us. Eighty-eight point one, alive again.' : 'Static. The station is dead, so the radio is too.')),
  });
  list.push({
    id: 'phone', name: 'manager\'s phone', shape: { x: 380, y: 330, w: 90, h: 50 }, at: [430, 560], kind: 'use',
    look: () => approach(at('phone'), j(flag('voicemailHeard') ? 'The manager\'s phone. The voicemail light is dark now.' : 'The manager\'s phone. The voicemail light is blinking — one message, left tonight.')),
    use: () => {
      if (flag('voicemailHeard')) return approach(at('phone'), j('I have heard it twice. It does not get friendlier.'));
      approach(at('phone'), j('I press play. A lawyer\'s voice, very polite: "...the demolition crew arrives at dawn, and the frequency reverts at three. Please confirm."'), run(() => setFlag('voicemailHeard')), j('Confirm. He wants me to confirm my own station\'s funeral.'));
    },
  });
  list.push({
    id: 'window', name: 'office window', shape: { x: 1120, y: 90, w: 140, h: 170 }, at: [1190, 560], kind: 'look',
    look: () => approach(at('window'), j('Elm Street from the manager\'s window. The diner neon, the streetlamp, the whole town asleep — and the station dark, from this side too.')),
    use: () => approach(at('window'), j('It does not open. The manager liked to watch the street, not join it.')),
  });
  list.push({
    id: 'manuals', name: 'station manuals', shape: { x: 320, y: 180, w: 140, h: 140 }, at: [390, 560], kind: 'look',
    look: () => approach(at('manuals'), j('Station manuals, forty years deep. "Transmitter, care and feeding of." "How to talk to a town at 3 AM." "What to do when the buyers come." That last one is new.')),
    use: () => approach(at('manuals'), j('I already know what to do when the buyers come. I am doing it.')),
  });
  list.push({
    id: 'hooks', name: 'key hooks', shape: { x: 520, y: 180, w: 120, h: 90 }, at: [580, 560], kind: 'look',
    look: () => approach(at('hooks'), j('The key hooks on the back wall: BOOTH, VAULT, ROOF — all empty. The manager took his keys, and Teo\'s spare is the only one left in the building.')),
    use: () => approach(at('hooks'), j('Empty hooks. The keys that matter are in my pocket, or with Mags, or with a cat.')),
  });
  return list;
}

export const office = {
  id: 'office',
  title: 'Manager\'s Office',
  floor: [[20, 520], [1260, 520], [1260, 636], [20, 636]],
  depth: { far: 500, near: 640 },
  entries: { default: [200, 590, 1], booth: [90, 590, 1], alley: [1160, 590, -1] },
  drawBack: paintManagerOffice,
  spots,
  actors: () => [],
};

const j = (w) => say('juno', w);
