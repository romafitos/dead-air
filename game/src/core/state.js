// The one mutable record of a DEAD AIR night: where Juno stands, what she carries, which
// puzzles are solved, and what the neighbours remember her doing. Save and load copy it whole.

const SAVE_KEY = 'deadair.save.v1';
const START_CLOCK = 2 * 60 + 40; // 2:40 AM, the moment the signal dies

export const S = fresh();

function fresh() {
  return {
    scene: 'booth',
    x: 520,
    y: 560,
    facing: 1,
    inv: ['keys'],
    held: null,
    flags: {},
    solved: [],
    memory: [],
    clock: START_CLOCK,
    ending: null,
    visits: {},
  };
}

export function resetState() {
  Object.assign(S, fresh());
}

export const has = (id) => S.inv.includes(id);

export function give(id) {
  if (!has(id)) S.inv.push(id);
}

export function take(id) {
  S.inv = S.inv.filter((i) => i !== id);
  if (S.held === id) S.held = null;
}

export const flag = (k) => Boolean(S.flags[k]);

export function setFlag(k, v = true) {
  S.flags[k] = v;
}

/** Marks a story puzzle solved once; the town clock moves a minute closer to sign-off with each one. */
export function solve(id) {
  if (S.solved.includes(id)) return false;
  S.solved.push(id);
  S.clock += 1;
  return true;
}

export const solved = (id) => S.solved.includes(id);

/** Something a neighbour will bring up later: who remembers, and what. */
export function remember(who, what) {
  if (!S.memory.some((m) => m.who === who && m.what === what)) S.memory.push({ who, what });
}

export const remembers = (who, what) => S.memory.some((m) => m.who === who && m.what === what);

export function clockText() {
  const h = Math.floor(S.clock / 60);
  const m = S.clock % 60;
  return `${h}:${String(m).padStart(2, '0')} AM`;
}

export function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(S));
    return true;
  } catch {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    resetState();
    Object.assign(S, data);
    return true;
  } catch {
    return false;
  }
}

export function hasSave() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}
