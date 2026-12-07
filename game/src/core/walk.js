// Walking: each room declares a floor polygon; Juno walks in a straight line to the nearest
// floor point under the click, slower and smaller as she goes further back into the room.

import { S } from './state.js';

let floor = [[0, 520], [1280, 520], [1280, 640], [0, 640]];
let target = null;
let phase = 0;
let pose = false;
let horizon = 420;
let nearY = 640;

export function setFloor(pts, depth = {}) {
  floor = pts;
  horizon = depth.far ?? Math.min(...pts.map((p) => p[1]));
  nearY = depth.near ?? Math.max(...pts.map((p) => p[1]));
  target = null;
}

export function insideFloor(x, y) {
  let inside = false;
  for (let i = 0, j = floor.length - 1; i < floor.length; j = i++) {
    const [xi, yi] = floor[i];
    const [xj, yj] = floor[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** The floor point closest to (x, y): a click on a wall walks to the foot of that wall. */
export function nearestFloorPoint(x, y) {
  if (insideFloor(x, y)) return [x, y];
  let best = [floor[0][0], floor[0][1]];
  let bestD = Infinity;
  for (let i = 0; i < floor.length; i++) {
    const [ax, ay] = floor[i];
    const [bx, by] = floor[(i + 1) % floor.length];
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const px = ax + dx * t;
    const py = ay + dy * t;
    const d = (px - x) ** 2 + (py - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = [px, py];
    }
  }
  // Nudge inward so the next step starts inside the polygon.
  const cx = floor.reduce((a, p) => a + p[0], 0) / floor.length;
  const cy = floor.reduce((a, p) => a + p[1], 0) / floor.length;
  return [best[0] + (cx - best[0]) * 0.01, best[1] + (cy - best[1]) * 0.01];
}

/** How big Juno is drawn at depth y: 1.0 at the front of the room, about 0.72 at its back. */
export function depthScale(y) {
  const t = Math.max(0, Math.min(1, (y - horizon) / Math.max(1, nearY - horizon)));
  return 0.72 + 0.28 * t;
}

export function setTarget(x, y) {
  target = nearestFloorPoint(x, y);
}

export const isWalking = () => target !== null || pose;
export const walkPhase = () => phase;

/** Freezes Juno mid-stride for a screenshot: her legs swing as if she is arriving. */
export function setWalkPose(on, phaseValue = 1.1) {
  pose = on;
  phase = phaseValue;
}

export function stepWalk(dt) {
  if (!target) return;
  const speed = 0.36 * depthScale(S.y) * dt;
  const dx = target[0] - S.x;
  const dy = target[1] - S.y;
  const dist = Math.hypot(dx, dy);
  if (Math.abs(dx) > 1) S.facing = dx < 0 ? -1 : 1;
  if (dist <= speed) {
    S.x = target[0];
    S.y = target[1];
    target = null;
    return;
  }
  S.x += (dx / dist) * speed;
  S.y += (dy / dist) * speed * 0.8;
  phase += dt * 0.012;
}

export function stopWalk() {
  target = null;
}
