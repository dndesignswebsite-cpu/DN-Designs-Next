'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp, mix, isPhone, prefersStill, frameLoop } from './utils';

// Last screen: makhana you can throw around.
export default function ThrowMakhana() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const toys = root.querySelector('.toys');
    const bodies = [];
    const place = (b) => { b.el.style.transform = `translate(${b.x - b.s / 2}px,${b.y - b.s / 2}px) rotate(${b.a}deg)`; };

    const add = (name, x, y, s, vx = 0, vy = 0) => {
      const el = new Image();
      el.src = IMG[name];
      el.alt = '';
      el.draggable = false;
      el.style.setProperty('--s', s + 'px');
      const b = { el, x, y, s, vx, vy, a: Math.random() * 360, va: vx * 0.4, held: false };
      toys.append(el);
      bodies.push(b);
      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        el.setPointerCapture(e.pointerId);
        b.held = true;
        let px = e.clientX, py = e.clientY, t = performance.now();
        const move = (m) => {
          const dt = Math.max(8, performance.now() - t) / 16.7;
          b.x += m.clientX - px;
          b.y += m.clientY - py;
          b.vx = mix(b.vx, (m.clientX - px) / dt, 0.6);
          b.vy = mix(b.vy, (m.clientY - py) / dt, 0.6);
          b.va = b.vx * 0.5;
          px = m.clientX;
          py = m.clientY;
          t = performance.now();
        };
        const up = () => {
          b.held = false;
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
      if (bodies.length > 34) bodies.shift().el.remove();
      place(b);
    };

    const w = toys.clientWidth, h = toys.clientHeight, phone = isPhone();
    const u = Math.min(w, 1500) / (phone ? 4.2 : 9);
    const at = phone
      ? [[0.2, 0.1], [0.75, 0.08], [0.5, 0.17], [0.18, 0.88], [0.55, 0.93], [0.85, 0.84]]
      : [[0.9, 0.16], [0.76, 0.3], [0.93, 0.52], [0.72, 0.66], [0.86, 0.84], [0.58, 0.88], [0.66, 0.1], [0.4, 0.93]];
    ['m1', 'cup', 'm3', 'chilli', 'm5', 'cheese', 'm2', 'jalapeno']
      .slice(0, at.length)
      .forEach((s, i) => add(s, at[i][0] * w, at[i][1] * h, u * (s[0] === 'm' ? 1.15 : 1.35)));

    // A tap, not a touch: scrolling past must not throw anything
    const burst = (e) => {
      if (e.target !== toys) return;
      const r = toys.getBoundingClientRect();
      for (let i = 0; i < 5; i++) {
        const a = Math.random() * 6.28, v = 6 + Math.random() * 9;
        add('m' + (1 + Math.floor(Math.random() * 6)), e.clientX - r.left, e.clientY - r.top, 60 + Math.random() * 60, Math.cos(a) * v, Math.sin(a) * v);
      }
    };
    const physics = () => {
      const W = toys.clientWidth, H = toys.clientHeight;
      for (const b of bodies) {
        if (!b.held) {
          b.x += b.vx; b.y += b.vy; b.a += b.va;
          b.vx *= 0.975; b.vy *= 0.975; b.va *= 0.975;
          const q = b.s / 2;
          if (b.x < q || b.x > W - q) { b.x = clamp(b.x, q, W - q); b.vx *= -0.8; }
          if (b.y < q || b.y > H - q) { b.y = clamp(b.y, q, H - q); b.vy *= -0.8; }
        }
        place(b);
      }
    };

    toys.addEventListener('click', burst);
    let stop = () => {};
    if (prefersStill()) toys.addEventListener('pointermove', physics);
    else stop = frameLoop(root, physics);
    return () => {
      stop();
      toys.removeEventListener('click', burst);
      toys.removeEventListener('pointermove', physics);
      toys.replaceChildren();
    };
  }, []);

  return (
    <section ref={ref} className="end">
  <div className="toys" id="toys" aria-hidden="true"></div>
  <div className="say">
    <h2>Your brand could be next</h2>
    <p className="lead">Launching a makhana, snack or food brand? Bring us the challenge, and we&apos;ll plan the strategy, branding and packaging design that answer it. Or stay and throw some makhana.</p>
    <a className="go" href="https://dndesigns.co.in/contact-us">Plan my brand</a>
    <p className="reach"><a href="tel:+919416011100">+91 941 601 1100</a> <a href="mailto:info@dndesigns.co.in">info@dndesigns.co.in</a></p>
  </div>
    </section>
  );
}
