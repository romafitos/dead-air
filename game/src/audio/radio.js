// Sound, synthesised at run time with WebAudio (no audio files): a radio hiss while the station
// is dead, a soft click on every action, a rising chord when WKND comes back on air.

let ac = null;
let hiss = null;
let muted = false;

function ensure() {
  if (ac || muted) return ac;
  try {
    ac = new AudioContext();
  } catch {
    ac = null;
  }
  return ac;
}

function noiseBuffer(ctx) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let s = 12345;
  for (let i = 0; i < data.length; i++) {
    s = (s * 1103515245 + 12345) >>> 0;
    data[i] = (s / 4294967296) * 2 - 1;
  }
  return buf;
}

export function startHiss() {
  const ctx = ensure();
  if (!ctx || hiss) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2400;
  const gain = ctx.createGain();
  gain.gain.value = 0.025;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start();
  hiss = { src, gain };
}

export function stopHiss() {
  if (!hiss) return;
  hiss.gain.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2);
  hiss.src.stop(ac.currentTime + 1.3);
  hiss = null;
}

export function blip(freq = 660, ms = 60) {
  const ctx = ensure();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'triangle';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.06, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + ms / 1000);
}

export function onAirChord() {
  [261.6, 329.6, 392, 523.2].forEach((f, i) => setTimeout(() => blip(f, 900), i * 140));
}

/** The first bars of "Slow Boats", the Harbor Four's song: a slow, boat-rocking phrase in
 * C major, played on triangle waves so it sounds like a small radio, not a concert hall. */
export function slowBoats() {
  const notes = [261.6, 329.6, 392, 329.6, 261.6, 220, 261.6, 329.6, 392, 523.2, 392, 329.6];
  notes.forEach((f, i) => setTimeout(() => blip(f, 520), i * 340));
}

/** A telephone ring: two short bursts, the way the studio phone and the payphone sound. */
export function phoneRing() {
  [0, 1, 4, 5].forEach((k) => setTimeout(() => blip(1240, 120), k * 160));
}

export function toggleMute() {
  muted = !muted;
  if (muted) stopHiss();
  return muted;
}
