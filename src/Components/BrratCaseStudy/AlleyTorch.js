'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { IMG } from './assets';

// A torch follows the cursor over the alley illustration; it sweeps by itself when idle.
export default function AlleyTorch() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fig = ref.current;
    const cap = fig.querySelector('figcaption');
    let sweep = true,
      a = 0,
      raf = 0;
    const size = () => fig.style.setProperty('--capH', cap.offsetHeight + 12 + 'px');
    const set = (x, y) => {
      fig.style.setProperty('--mx', x + 'px');
      fig.style.setProperty('--my', y + 'px');
    };
    const move = (e) => {
      sweep = false;
      fig.classList.add('lit');
      const r = fig.getBoundingClientRect();
      set(e.clientX - r.left, e.clientY - r.top);
    };
    const leave = () => {
      sweep = true;
    };
    const loop = () => {
      if (sweep) {
        a += 0.01;
        const r = fig.getBoundingClientRect();
        set(r.width * (0.5 + 0.38 * Math.sin(a)), r.height * (0.42 + 0.16 * Math.sin(a * 1.7)));
      }
      raf = requestAnimationFrame(loop);
    };
    size();
    window.addEventListener('resize', size);
    fig.addEventListener('pointermove', move);
    fig.addEventListener('pointerleave', leave);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      fig.removeEventListener('pointermove', move);
      fig.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <figure ref={ref} className="ill-hero">
      <img
        src={IMG.illGang}
        alt="Hand-drawn illustration: a gang of Indian misfits in a dark alley under one bulb, next to a glossy energy-drink billboard of a winged athlete that nobody is looking at, BRRAT brand strategy by DN Designs"
        loading="lazy"
      />
      <span className="torch" aria-hidden="true"></span>
      <span className="torch-hint" aria-hidden="true">
        Move your torch around the alley
      </span>
      <figcaption className="cap">Every rival is selling the billboard. DN Designs drew the alley next to it.</figcaption>
    </figure>
  );
}
