// Tracks listeners, timers, frames and observers so everything stops on route change.
export function createScope() {
  let dead = false;
  const cleanups = [];
  const frames = new Set();
  const timers = new Set();
  const guard = (fn) => (...args) => { if (!dead) return fn(...args); };

  const listen = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    cleanups.push(() => target.removeEventListener(type, fn, options));
  };

  const track = (Native) => class extends Native {
    constructor(callback, options) {
      super(guard(callback), options);
      cleanups.push(() => this.disconnect());
    }
    observe(...args) { if (!dead) super.observe(...args); }
  };

  const env = {
    listen,
    onDispose: (fn) => cleanups.push(fn),
    addEventListener: (type, fn, options) => listen(window, type, fn, options),
    removeEventListener: (type, fn, options) => window.removeEventListener(type, fn, options),
    requestAnimationFrame: (fn) => {
      if (dead) return 0;
      const id = window.requestAnimationFrame((t) => { frames.delete(id); guard(fn)(t); });
      frames.add(id);
      return id;
    },
    setTimeout: (fn, ms) => {
      const id = window.setTimeout(guard(fn), ms);
      timers.add(id);
      return id;
    },
    setInterval: (fn, ms) => {
      const id = window.setInterval(guard(fn), ms);
      cleanups.push(() => window.clearInterval(id));
      return id;
    },
    idle: (fn, options) =>
      window.requestIdleCallback ? window.requestIdleCallback(guard(fn), options) : env.setTimeout(fn, 200),
    fetch: (...args) => window.fetch(...args).then((r) => (dead ? new Promise(() => {}) : r)),
    IntersectionObserver: track(window.IntersectionObserver),
    ResizeObserver: track(window.ResizeObserver),
    MutationObserver: track(window.MutationObserver),
  };

  const dispose = () => {
    dead = true;
    frames.forEach((id) => window.cancelAnimationFrame(id));
    timers.forEach((id) => window.clearTimeout(id));
    cleanups.reverse().forEach((fn) => fn());
  };

  return { env, dispose, isDead: () => dead };
}
