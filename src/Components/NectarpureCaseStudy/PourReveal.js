'use client';

import { useEffect, useRef } from 'react';

// Full-width image that is "poured" open from the top as it scrolls into view.
export default function PourReveal({ src, alt, chapter = 'Iced latte' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = null;
    const tick = () => {
      raf = null;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height * 0.85)));
      el.style.setProperty('--r', k.toFixed(3));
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
    <section ref={ref} className="bleed" data-ch={chapter}>
      <img src={src} alt={alt} />
    </section>
  );
}
