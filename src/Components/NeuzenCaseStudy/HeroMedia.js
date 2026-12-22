'use client';

import { useEffect, useRef } from 'react';
import { clamp, prefersReducedMotion } from '@/Components/NeuzenCaseStudy/waveEngine';

// Key visual under the hero: starts as a rounded card and opens to full width as you scroll to it.
export default function HeroMedia({ src = 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p10.jpg' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = null;
    const tick = () => {
      raf = null;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight;
      const mr = el.getBoundingClientRect();
      el.style.setProperty('--hp', clamp((mr.top - vh * 0.15) / (vh * 0.6)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="hero-media" id="heroMedia">
      <figure>
        <img
          src={src}
          alt="Tangled colour ribbons straighten into parallel lines, pass through three Neuzen cans and meet in one point of light"
          width="1600"
          height="679"
        />
      </figure>
      <p className="caption wrap" style={{ padding: 0 }}>Key visual · noise on the left, focus on the right</p>
    </div>
  );
}
