'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp, mix, ease, isPhone, prefersStill, progress, frameLoop } from './utils';

const FALL = 0.85;
const KINDS = ['m1', 'm3', 'm5', 'cheese', 'm2', 'm6', 'jalapeno', 'm4'];
// x = centre (share of pack width), s = size (share of pack width)
const DROPS = Array.from({ length: 26 }, (_, i) => ({
  src: KINDS[i % KINDS.length],
  x: 0.5 + Math.sin(i * 2.4) * 0.2,
  s: i % 8 === 3 || i % 8 === 6 ? 0.16 : 0.17 + ((i * 7) % 5) * 0.014,
  off: (i * FALL * 2) / 26,
  spin: (i % 2 ? 1 : -1) * (160 + ((i * 37) % 200)),
}));
// Makhana showing at the mouth once the pack is full, back row first
const HEAP = [[24, 6.4, 'm2'], [39, 4, 'm5'], [54, 3.4, 'm1'], [69, 4.6, 'm6'], [31, 9, 'm4'], [47, 8, 'jalapeno'], [62, 8.6, 'm3'], [76, 7.4, 'm2'], [40, 12, 'm1'], [55, 12, 'm5']];
const size = (d) => ({ '--s': `${(d.s * 100).toFixed(2)}%` });

// Scroll opens the pack, fills it, seals it and slides it across.
export default function PackFill() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const q$ = (s) => root.querySelector(s);
    const pack = q$('.open'), pile = q$('.heap'), strip = q$('.strip'), shades = q$('.shades');
    const gram = q$('.gram span'), weigh = q$('.weigh'), done = q$('.done');
    const dropEls = [...q$('.drops').children];
    const shadeEls = [...shades.children];
    // q: smoothed scroll, o: pack open, f: how full, s: slid across, t: pour clock, stop: when the pour ended
    const jar = { q: -1, o: 0, f: 0, s: 0, t: 0, stop: -1, seal: 0 };

    const show = () => {
      const { o, f, s, t, stop, seal } = jar;
      const small = isPhone(), W = window.innerWidth, w = pack.offsetWidth, h = pack.offsetHeight;
      const go = ease(s), pouring = o > 0.9 && f < 1;
      // Pack: shivers while filling, hops when it seals, then slides over
      const from = small ? (W - w) / 2 : W * 0.27 - w / 2;
      const to = small ? (W - w) / 2 : W * 0.77 - w / 2;
      const x = mix(from, to, go), jolt = Math.sin(clamp(seal) * Math.PI);
      const at = `translate(${x}px,${-jolt * h * 0.06 - Math.sin(go * Math.PI) * h * 0.05}px) rotate(${(pouring ? Math.sin(t * 17) * 0.5 : 0) + jolt * -4 + mix(-3, 4, go)}deg)`;
      pack.style.transform = at + ` scale(${1 + ease(f) * 0.03},${1 - jolt * 0.02})`;
      shades.style.transform = at + ` translate(${w * 0.13}px,${h * 0.05}px)`;
      // Top seal tears from the left, then flies off
      const tear = clamp(o / 0.4), off = ease(clamp((o - 0.3) / 0.7));
      strip.style.transform = `translate(${off * w * (small ? 1.5 : 0.8)}px,${off * h * 0.07 - Math.sin(off * Math.PI) * h * 0.13}px) rotate(${ease(tear) * 16 + off * 14}deg)`;
      shadeEls[1].style.transform = strip.style.transform;
      shadeEls[1].style.visibility = off > 0.1 ? 'visible' : 'hidden';
      q$('.shut').style.opacity = 1 - clamp(o / 0.05);
      q$('.back').style.visibility = o ? 'visible' : 'hidden';
      const up = ease(clamp((f - 0.35) / 0.6)) * ease(clamp((o - 0.55) / 0.45));
      pile.style.transform = `translateY(${(1 - up) * 17}%)`;
      pile.style.visibility = up > 0 ? 'visible' : 'hidden';
      const high = pack.offsetTop + h * 0.3;
      DROPS.forEach((d, i) => {
        const c = (t - d.off) / (FALL * 2), n = Math.floor(c), q = (c - n) * 2;
        // A piece already in the air lands; no new one starts once the pack is full
        const born = d.off + n * FALL * 2;
        const visible = n >= 0 && q < 1 && (!stop || born < stop);
        const el = dropEls[i], sh = shadeEls[i + 2];
        el.style.visibility = sh.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        const wob = Math.sin(n * 5 + i) * 0.05;
        const px = (d.x + wob + (1 - q) * (d.x - 0.5) * 0.5 - d.s / 2) * w;
        const py = -high + (high + h * 0.16) * q * q;
        el.style.transform = sh.style.transform = `translate(${px}px,${py}px) rotate(${q * d.spin + i * 50}deg)`;
        if (py > -h * 0.04) sh.style.visibility = 'hidden';
      });
      gram.textContent = Math.round(f * 24);
      const out = ease(clamp(s / 0.5)), inn = ease(clamp((s - 0.4) / 0.6));
      weigh.style.transform = `translateY(-${small ? 0 : 50}%) translateX(${out * 60}vw)`;
      weigh.style.opacity = 1 - out;
      done.style.transform = `translateY(-${small ? 0 : 50}%) translateX(${(inn - 1) * 60}vw)`;
      done.style.opacity = inn;
      done.style.visibility = inn > 0.02 ? 'visible' : 'hidden';
    };

    if (prefersStill()) {
      // No motion: show the pack mid-pour
      const pose = () => { Object.assign(jar, { o: 1, f: 1, t: 3.1, stop: 0 }); show(); };
      pose();
      window.addEventListener('load', pose);
      window.addEventListener('resize', pose);
      return () => {
        window.removeEventListener('load', pose);
        window.removeEventListener('resize', pose);
      };
    }

    const part = (q, a, b) => clamp((q - a) / (b - a));
    const step = (dt) => {
      const p = progress(root);
      jar.q = jar.q < 0 ? p : mix(p, jar.q, Math.exp(-dt * 9));
      // Pieces already falling land before the pack closes
      if (jar.stop > 0 && jar.t < jar.stop + FALL) jar.q = clamp(jar.q, 0.122, 0.64);
      const q = jar.q;
      jar.o = Math.min(part(q, 0, 0.14), 1 - part(q, 0.66, 0.76));
      jar.f = part(q, 0.17, 0.62);
      jar.seal = part(q, 0.76, 0.81);
      jar.s = part(q, 0.8, 0.9);
      if (jar.o > 0.9 && jar.f < 1) {
        if (jar.stop) jar.stop = jar.t = 0;
      } else {
        jar.stop ||= jar.t || -1;
      }
      jar.t += dt;
      show();
    };
    step(0);
    return frameLoop(root, step, () => Object.assign(jar, { q: -1, t: 0, stop: -1 }));
  }, []);

  return (
    <section ref={ref} className="fill pin">
      <div className="stage">
        <div className="shades" aria-hidden="true">
          <img src={IMG.openShut} alt="" />
          <img src={IMG.openStrip} alt="" />
          {DROPS.map((d, i) => (
            <img key={i} className="d" src={IMG[d.src]} alt="" style={size(d)} />
          ))}
        </div>
        <div className="open" role="img" aria-label="A Cheesy Jalapeno pack tears itself open, fills with makhana and seals again">
          <img className="back" src={IMG.openBack} alt="" />
          <div className="drops">
            {DROPS.map((d, i) => (
              <img key={i} src={IMG[d.src]} alt="" style={size(d)} />
            ))}
          </div>
          <div className="heap">
            {HEAP.map(([x, y, s], i) => (
              <img key={i} src={IMG[s]} alt="" style={{ left: `${x}%`, top: `${y}%`, '--r': `${i * 67}deg` }} />
            ))}
          </div>
          <img className="front" src={IMG.openFront} alt="" />
          <img className="shut" src={IMG.openShut} alt="" />
          <img className="strip" src={IMG.openStrip} alt="" />
        </div>
        <div className="weigh" aria-hidden="true">
          <p className="gram"><span>0</span> g</p>
          <p className="lead">One pack, one person, one sitting. Watch this one fill itself.</p>
        </div>
        <div className="done">
          <h2 className="brand">Cheesy jalapeno</h2>
          <p className="lead">The yellow tells you the flavour before the name does. Sealed and ready to win.</p>
        </div>
      </div>
    </section>
  );
}
