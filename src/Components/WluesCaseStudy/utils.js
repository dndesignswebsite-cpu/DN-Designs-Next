// Small helpers shared by the Wlue's animations.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isPhone = () => window.matchMedia('(max-width: 800px)').matches;

// The smallest screen height, so scenes don't jump when the iPhone address bar hides
export const screenH = () => document.querySelector('.wlues .ruler')?.offsetHeight || window.innerHeight;
export const stageOf = (el) => el.querySelector('.stage')?.offsetHeight || screenH();

// 0 to 1: how far the page has scrolled through a tall pinned section
export const progress = (el) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - stageOf(el)));
};
export const isNear = (el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > -200 && r.top < window.innerHeight + 200;
};

// Runs fn once per frame while scrolling or resizing. Returns a clean-up.
export function onScroll(fn) {
  let raf = 0;
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; fn(); });
  };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  fn();
  return () => {
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    cancelAnimationFrame(raf);
  };
}

// Runs fn(seconds) every frame, only while el is on screen. Returns a clean-up.
export function frameLoop(el, fn, onHide) {
  let raf = 0;
  let last = 0;
  const loop = (now) => {
    const dt = Math.min(50, now - last) / 1000;
    last = now;
    fn(dt);
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((entries) => {
    const seen = entries[entries.length - 1].isIntersecting;
    if (seen && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    } else if (!seen) {
      cancelAnimationFrame(raf);
      raf = 0;
      onHide?.();
    }
  });
  io.observe(el);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}

// Without a mouse, rows and cards wake up when they reach the middle of the screen
export function wakeOnTouch(elements) {
  if (!window.matchMedia('(hover: none)').matches) return () => {};
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)),
    { rootMargin: '-35% 0px -35% 0px' }
  );
  elements.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
