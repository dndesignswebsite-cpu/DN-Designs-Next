'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp, mix, ease, isPhone, prefersStill, screenH, progress, isNear, onScroll, frameLoop } from './utils';

// x, y from centre (vw, vh), size (vmin), depth, spin
const BITS = [['m1', -10, -34, 13, 1.1, 60], ['m2', 38, -30, 17, 1.5, -80], ['m3', -18, 39, 13, 1.3, 90], ['m4', 12, 38, 11, 0.9, -50],
  ['m5', 44, 24, 21, 1.9, 70], ['m6', -4, 6, 9, 0.7, -90], ['chilli', 30, 4, 15, 1.2, 50], ['chilli', -28, -2, 12, 1, -120], ['m2', -46, -14, 10, 0.8, 40]];

export default function HeroBanner() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const fly = root.querySelector('#fly');
    const sides = root.querySelectorAll('.fly.side');
    const bits = [...root.querySelector('.bits').children];
    const lines = root.querySelectorAll('.shout span');
    let mx = 0, my = 0, sx = 0, sy = 0;

    const draw = (p) => {
      const W = window.innerWidth / 100, H = screenH() / 100, small = isPhone();
      const a = ease(clamp(p / 0.6)), b = clamp((p - 0.5) / 0.5);
      const x0 = small ? 0 : 25, y0 = small ? 18 : 4;
      // Three packs start as a fan beside the headline, roll over it, and land in a line-up
      const lx = mix(x0, 0, a) * W - Math.sin(a * Math.PI) * 16 * W;
      const ly = mix(y0, 0, a) * H - Math.sin(a * Math.PI) * 8 * H;
      const w = fly.offsetWidth;
      const size = mix(small ? 0.72 : 0.7, small ? 0.66 : 1, a);
      fly.style.transform = `translate(${lx + sx * 26}px,${ly + sy * 26}px) rotate(${mix(4, -360, a)}deg) scale(${size + b * (small ? 0.1 : 0.14)})`;
      sides.forEach((el, i) => {
        const d = i ? 1 : -1;
        const gap = mix(small ? 0.33 : 0.41, small ? 0.36 : 0.98, a) + b * 0.06;
        el.style.transform = `translate(${lx + d * gap * w + sx * 14}px,${ly + mix(small ? 0.02 : 0.05, small ? -0.1 : 0.03, a) * w * 1.5 + sy * 14}px) rotate(${mix(4 + d * 13, -360 + d * (small ? 11 : 7), a)}deg) scale(${size * 0.92})`;
      });
      lines[0].style.transform = `translateX(${-b * 95 * W}px)`;
      lines[1].style.transform = `translateX(${a * (small ? 4 : 24) * W + b * 90 * W}px)`;
      bits.forEach((el, i) => {
        const [, x, y, , d, r] = BITS[i];
        const k = 1 + p * d * 1.3;
        el.style.transform = `translate(-50%,-50%) translate(${x * W * k - sx * 90 * d}px,${y * (small ? 1.28 : 1) * H * k - sy * 90 * d}px) rotate(${r * (0.3 + p * 3)}deg)`;
      });
      root.style.setProperty('--r', p * 40 + 'deg');
    };

    if (prefersStill()) {
      draw(0);
      return;
    }
    const update = () => isNear(root) && draw(progress(root));
    const move = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', move, { passive: true });
    const stopScroll = onScroll(update);
    const stopLoop = frameLoop(root, () => {
      const ox = sx, oy = sy;
      sx = mix(sx, mx, 0.07);
      sy = mix(sy, my, 0.07);
      if (Math.abs(sx - ox) + Math.abs(sy - oy) > 0.0004) update();
    });
    return () => {
      window.removeEventListener('pointermove', move);
      stopScroll();
      stopLoop();
    };
  }, []);

  return (
    <section ref={ref} className="hero pin">
      <div className="stage">
        <div className="rays" aria-hidden="true" />
    <nav className="bar bar-nav">
      {/* <a href="https://dndesigns.co.in"><img src="https://dndesigns.co.in/uploads/pages/wlues-case-study-packs-burst-whitewehsbdjh.svg" alt="DN Designs" /></a> */}
      <span><a href="https://dndesigns.co.in/case-studies">All case studies</a> <a className="ask" href="https://dndesigns.co.in/contact-us">Start a project</a></span>
    </nav>
    <p className="shout brand"><span>Only for</span> <span>winners</span></p>
        <div className="bits" aria-hidden="true">
          {BITS.map(([name, , , size], i) => (
            <img key={i} src={IMG[name]} alt="" style={{ width: `${size}vmin` }} />
          ))}
        </div>
    <div className="fly side"><img src="https://dndesigns.co.in/uploads/pages/wlues-case-study-cream-onion-makhana-packaging.webp" alt="Wlue's cream and onion makhana packaging in green" /></div>
    <div className="fly side"><img src="https://dndesigns.co.in/uploads/pages/wlues-case-study-cheesy-jalapeno-makhana-packaging.webp" alt="Wlue's cheesy jalapeno makhana packaging in yellow" /></div>
    <div className="fly" id="fly"><img src="https://dndesigns.co.in/uploads/pages/wlues-case-study-peri-peri-makhana-packaging.webp"alt="Wlue's peri peri makhana packaging in red" /></div>
    <h1 className="note brand">Makhana branding and packaging design for Wlue&apos;s</h1>
      </div>
    </section>
  );
}
