// DEAD AIR — boot and frame loop. Draws the room, its people and Juno in depth order, the
// hotspot markers, the dialogue line, the HUD and the cursor; routes clicks and keys.
// Import order is deliberate: the dossier walks imports depth-first, so the rooms, the story
// and the art come first and the check screens last, in case the text cap trims the tail.

import { goTo, room, settleRoom, drawFade } from './core/rooms.js';
import { cursorFor, handleClick } from './core/interact.js';
import { drawEnding, drawHotspotMarkers, drawTitle } from './ui/overlays.js';
import { nextHint } from './story/hints.js';
import { drawJuno } from './art/juno.js';
import { S, flag, hasSave, loadGame, resetState, saveGame, setFlag } from './core/state.js';
import { bindInput, onClick, onKey, pointer } from './core/input.js';
import { updateActions, busy } from './core/actions.js';
import { isWalking, walkPhase, depthScale } from './core/walk.js';
import { drawHud } from './ui/hud.js';
import { drawCursor } from './ui/cursor.js';
import { drawLine, drawMenu, keyMenu, lineActive, menuOpen, updateDialogue, showLine } from './ui/dialogue.js';
import { blip, onAirChord, slowBoats, startHiss, stopHiss, toggleMute } from './audio/radio.js';
import { applyShot } from './shots.js';
import { closeNotebook, drawNotebook, notebookOpen, toggleNotebook } from './ui/notebook.js';

const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.has('shot') ? applyShot(Number(params.get('shot'))) : null;

let mode = shot ? 'play' : 'title';
let showNames = shot ? (Array.isArray(shot.labels) ? new Set(shot.labels) : shot.labels) : false;
let toast = '';
let toastLeft = 0;
let wasOnAir = false;
let last = performance.now();

if (shot) {
  document.body.classList.add('shot');
  [pointer.x, pointer.y] = shot.pointer;
  pointer.inside = true;
} else {
  goTo('booth', 'default', false);
}

function say(text) {
  toast = text;
  toastLeft = 2200;
}

function onButton(id) {
  blip(520);
  if (id === 'hint') showLine('juno', nextHint(), 4800);
  if (id === 'save') say(saveGame() ? 'Night saved.' : 'Could not save.');
  if (id === 'load') {
    if (loadGame()) {
      settleRoom();
      say('Night loaded.');
    } else say('No saved night yet.');
  }
}

bindInput(canvas);

onClick((x, y, look) => {
  if (shot) return;
  startHiss();
  if (mode === 'title') {
    mode = 'play';
    showLine('juno', 'Dead air at 2:40. If we are silent at three, the buyers get our frequency.', 4200);
    return;
  }
  if (mode === 'ending') {
    // the finale: every ending walks Juno down to Pier 9, where the fleet comes home at dawn
    setFlag('dawn');
    goTo('harbour', 'street', false);
    mode = 'play';
    return;
  }
  blip(look ? 440 : 660);
  if (notebookOpen()) return closeNotebook();
  handleClick(x, y, look, onButton);
});

onKey((key, ev, down) => {
  if (shot) return;
  if (key === 'Tab') showNames = down;
  if (!down) return;
  if (keyMenu(key)) return;
  if (key === 'h' || key === 'H') onButton('hint');
  if (key === 's' || key === 'S') onButton('save');
  if (key === 'l' || key === 'L') {
    if (mode === 'title') mode = 'play';
    onButton('load');
  }
  if (key === 'm' || key === 'M') say(toggleMute() ? 'Sound off.' : 'Sound on.');
  if ((key === 'n' || key === 'N') && mode === 'play') toggleNotebook();
  if (key === 'Escape') S.held = null;
});

function frame(now) {
  const dt = shot ? 16 : Math.min(50, now - last);
  last = now;
  const t = shot ? shot.t : now;
  if (!shot) {
    updateActions(dt);
    updateDialogue(dt);
  }
  if (flag('onAir') && !wasOnAir) {
    wasOnAir = true;
    if (!shot) {
      stopHiss();
      onAirChord();
    }
  }
  if (flag('ended') && !flag('dawn') && mode === 'play' && !busy() && !lineActive()) mode = 'ending';
  if (flag('again') && mode === 'play' && !busy() && !lineActive()) {
    resetState();
    goTo('booth', 'default', false);
    mode = 'title';
  }
  toastLeft -= dt;

  const r = room();
  ctx.clearRect(0, 0, 1280, 800);
  r.drawBack(ctx, t);
  const people = r.actors(t).slice();
  const s = depthScale(S.y);
  people.push({ y: S.y, draw: (c) => drawJuno(c, S.x, S.y, s, S.facing, walkPhase(), isWalking(), lineActive() && !menuOpen()) });
  people.sort((a, b) => a.y - b.y).forEach((p) => p.draw(ctx));
  r.drawFront?.(ctx, t);
  if (mode !== 'title') drawHotspotMarkers(ctx, r.spots(), t, showNames);
  drawFade(ctx, shot ? 1e6 : dt);
  drawLine(ctx, t);
  drawMenu(ctx, pointer.x, pointer.y);
  drawHud(ctx, t, r.title, pointer.x, pointer.y, toastLeft > 0 ? toast : '');
  if (mode === 'play') drawNotebook(ctx);
  if (mode === 'title') drawTitle(ctx, t, hasSave());
  if (mode === 'ending') drawEnding(ctx, t);
  if (pointer.inside) {
    const c = mode === 'play' && !notebookOpen() ? cursorFor(pointer.x, pointer.y) : { kind: 'use', label: '' };
    drawCursor(ctx, pointer.x, pointer.y, c.kind, c.label, S.held, c.dir);
  }
  if (!shot) requestAnimationFrame(frame);
}

if (shot) {
  frame(performance.now());
  document.body.dataset.ready = '1';
} else requestAnimationFrame(frame);
