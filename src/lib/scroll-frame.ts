/**
 * One scroll/resize loop for the whole site. Every subscriber measures first,
 * and may return a function that writes; all writes run after all measuring,
 * so the browser lays the page out once per frame instead of once per effect.
 */
type Measure = () => void | (() => void);

const subs = new Set<Measure>();
let raf = 0;

function flush() {
  raf = 0;
  const writes: (() => void)[] = [];
  subs.forEach((m) => {
    const write = m();
    if (write) writes.push(write);
  });
  writes.forEach((w) => w());
}

const request = () => {
  if (!raf) raf = requestAnimationFrame(flush);
};

/** Subscribe; runs once on the next frame, then on scroll and resize. Returns the unsubscribe. */
export function onScrollFrame(measure: Measure) {
  if (!subs.size) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
  }
  subs.add(measure);
  request();
  return () => {
    subs.delete(measure);
    if (subs.size) return;
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    cancelAnimationFrame(raf);
    raf = 0;
  };
}

/** Resolves once the page has not moved for a moment (or after `max` ms), for work that would interrupt a scroll. */
export function whenStill(max = 1500) {
  return new Promise<void>((done) => {
    const end = performance.now() + max;
    let y = window.scrollY, same = 0;
    const check = () => {
      // Three equal readings in a row: one alone can just be a slow frame in the middle of a scroll.
      same = window.scrollY === y ? same + 1 : 0;
      if (same > 2 || performance.now() > end) return done();
      y = window.scrollY;
      window.setTimeout(check, 140);
    };
    window.setTimeout(check, 140);
  });
}

/**
 * The layers that read the motion variables (--p, --mx, --my, --rise, --cover).
 * Those variables do not inherit (see @property in v5.css): each layer is given
 * the value directly, so a scroll restyles a few layers and not a whole section.
 * A new element that uses one of them must be listed here.
 */
const LAYERS = ".h5-sky, .h5-planet, .h5-rim, .h5-stars-a, .h5-stars-b, .h5-orbit, .h5-copy, .h5-site, .h5-gl, .hz-sky, .hz-planet, .dawn-planet, .dawn-glow, .end-fan > div";
export const layersOf = (root: Element) => [...root.querySelectorAll<HTMLElement>(LAYERS)];

const last = new WeakMap<HTMLElement, Record<string, string>>();

/** Set a CSS custom property only when its value really changed. */
export function setVar(el: HTMLElement, name: string, value: string) {
  let seen = last.get(el);
  if (!seen) last.set(el, (seen = {}));
  if (seen[name] === value) return;
  seen[name] = value;
  el.style.setProperty(name, value);
}
