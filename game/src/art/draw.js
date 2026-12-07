// Small canvas drawing helpers shared by every painted scene, the cast and the HUD.

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, color) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
}

export function fillPoly(ctx, pts, color) {
  polygon(ctx, pts);
  ctx.fillStyle = color;
  ctx.fill();
}

export function linear(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([at, c]) => g.addColorStop(at, c));
  return g;
}

export function radial(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  stops.forEach(([at, c]) => g.addColorStop(at, c));
  return g;
}

/** A soft pool of light, the focal glow every scene is composed around. */
export function glow(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = radial(ctx, x, y, 0, r, [[0, color], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function groundShadow(ctx, x, y, w) {
  ellipse(ctx, x, y, w, w * 0.22, 'rgba(6, 4, 12, 0.45)');
}

export function line(ctx, x0, y0, x1, y1, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export const FONT = {
  serif: 'Georgia, "Times New Roman", serif',
  sans: '"Trebuchet MS", Verdana, sans-serif',
  mono: '"Courier New", monospace',
};

export function text(ctx, str, x, y, opts = {}) {
  const { size = 20, color = '#fff', align = 'left', weight = 'normal', font = FONT.serif, base = 'alphabetic', outline = null } = opts;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = base;
  if (outline) {
    ctx.lineWidth = Math.max(3, size / 5);
    ctx.strokeStyle = outline;
    ctx.lineJoin = 'round';
    ctx.strokeText(str, x, y);
  }
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

/** Splits a sentence into lines no wider than maxWidth in the current font. */
export function wrapLines(ctx, str, maxWidth) {
  const words = str.split(' ');
  const out = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(next).width > maxWidth && cur) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

/** Seeded pseudo-random numbers so painted details (bricks, stars, rain) never flicker between frames. */
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A window pane block with warm or cold light, used by the street and hallway. */
export function litWindow(ctx, x, y, w, h, on, warm = true) {
  fillRound(ctx, x, y, w, h, 3, on ? (warm ? '#ffcf73' : '#9fe8e0') : '#2a2440');
  if (on) glow(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.4, warm ? 'rgba(255,190,90,0.35)' : 'rgba(80,220,210,0.3)');
  ctx.fillStyle = 'rgba(20,14,30,0.55)';
  ctx.fillRect(x + w / 2 - 1.5, y, 3, h);
  ctx.fillRect(x, y + h / 2 - 1.5, w, 3);
}
