// Mouse and keyboard, mapped from the browser window into the 1280 x 800 logical screen.

export const pointer = { x: 640, y: 400, inside: false };
const handlers = { click: [], key: [] };

export function onClick(fn) {
  handlers.click.push(fn);
}

export function onKey(fn) {
  handlers.key.push(fn);
}

function toLogical(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return [((ev.clientX - r.left) / r.width) * canvas.width, ((ev.clientY - r.top) / r.height) * canvas.height];
}

export function bindInput(canvas) {
  canvas.addEventListener('mousemove', (ev) => {
    [pointer.x, pointer.y] = toLogical(canvas, ev);
    pointer.inside = true;
  });
  canvas.addEventListener('mouseleave', () => {
    pointer.inside = false;
  });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
  canvas.addEventListener('mousedown', (ev) => {
    const [x, y] = toLogical(canvas, ev);
    pointer.x = x;
    pointer.y = y;
    const look = ev.button === 2;
    handlers.click.forEach((fn) => fn(x, y, look));
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Tab') ev.preventDefault();
    handlers.key.forEach((fn) => fn(ev.key, ev, true));
  });
  window.addEventListener('keyup', (ev) => {
    handlers.key.forEach((fn) => fn(ev.key, ev, false));
  });
}
