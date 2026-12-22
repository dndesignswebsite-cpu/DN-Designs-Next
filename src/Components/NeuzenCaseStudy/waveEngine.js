// Shared helpers + the coloured "noise -> focus" line engine used by the 4 canvases
// (preloader, hero, idea section, closing section).

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (t) => t * t * (3 - 2 * t); // smoothstep

const SPEC = [
  [241, 90, 36],
  [247, 210, 30],
  [107, 199, 69],
  [60, 198, 243],
  [91, 75, 196],
  [239, 44, 130],
];

export function spec(t) {
  t = clamp(t) * (SPEC.length - 1);
  const i = Math.min(Math.floor(t), SPEC.length - 2);
  const f = t - i;
  const a = SPEC[i];
  const b = SPEC[i + 1];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
}

// createWave(canvas, options) -> { st, draw, size, destroy }
// st = { chaos, spread, conv, t, ... } : change these, then call draw().
export function createWave(cv, o = {}) {
  const ctx = cv.getContext('2d');
  const n = o.n || 22;
  let W = 0;
  let H = 0;
  let dpr = 1;
  const L = [...Array(n)].map((_, i) => ({
    f1: 0.004 + Math.random() * 0.008,
    f2: 0.01 + Math.random() * 0.014,
    p1: Math.random() * 6.28,
    p2: Math.random() * 6.28,
    s1: 0.3 + Math.random() * 0.6,
    s2: 0.2 + Math.random() * 0.5,
    a: 0.6 + Math.random() * 0.6,
    c: spec(i / (n - 1)),
  }));
  const st = { chaos: 1, spread: 1, conv: 1, mx: -9999, my: -9999, mi: 0, t: 0 };

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = cv.getBoundingClientRect();
    W = r.width;
    H = r.height;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const cy = H / 2;
    const gap = Math.min(7, H / (n * 2.2)) * st.spread;
    const chaosEnd = W * (o.chaosEnd || 0.48);
    const straightEnd = W * (o.straightEnd || 0.78);
    const px = W - 8;
    ctx.lineWidth = o.lw || 1.6;
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const l = L[i];
      const off = (i - (n - 1) / 2) * gap;
      ctx.beginPath();
      ctx.strokeStyle = l.c;
      ctx.globalAlpha = o.alpha || 0.9;
      for (let x = 0; x <= W; x += 6) {
        const ce = st.chaos * Math.pow(1 - ss(clamp(x / chaosEnd)), 1.1);
        const k = st.conv > 0 ? lerp(1, 0, ss(clamp((x - straightEnd) / (px - straightEnd)))) * 1 : 1;
        const kk = lerp(1, k, st.conv);
        let y =
          cy +
          off * kk +
          ce * H * 0.42 * l.a * (Math.sin(x * l.f1 + l.p1 + st.t * l.s1) * 0.62 + Math.sin(x * l.f2 + l.p2 - st.t * l.s2) * 0.38);
        if (st.mi > 0) {
          const dx = x - st.mx;
          const dy = y - st.my;
          const d = Math.exp(-(dx * dx + dy * dy) / (110 * 110));
          y += d * st.mi * 38 * Math.sin(x * 0.05 + st.t * 3 + i);
        }
        if (x) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (st.conv > 0.6) {
      const g = ctx.createRadialGradient(px, cy, 0, px, cy, 26);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.3, 'rgba(239,44,130,.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, cy, 26, 0, 7);
      ctx.fill();
      ctx.fillStyle = o.dot || '#121110';
      ctx.beginPath();
      ctx.arc(px, cy, 3.2 * st.conv, 0, 7);
      ctx.fill();
    }
  }

  const onResize = () => {
    size();
    draw();
  };
  const onMove = (e) => {
    const r = cv.getBoundingClientRect();
    st.mx = e.clientX - r.left;
    st.my = e.clientY - r.top;
    st.mi = 1;
  };
  const onLeave = () => {
    st.mi = 0;
  };

  size();
  window.addEventListener('resize', onResize);
  if (o.mouse) {
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', onLeave);
  }

  return {
    st,
    draw,
    size,
    destroy() {
      window.removeEventListener('resize', onResize);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerleave', onLeave);
    },
  };
}

// Progress (0..1) through a tall "sticky" section.
export function stickP(el) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - window.innerHeight));
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
