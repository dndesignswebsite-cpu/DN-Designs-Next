'use client';

/* eslint-disable @next/next/no-img-element */
import { Fragment, useEffect, useRef } from 'react';

// Letters light up one by one as the statement scrolls into view.
export default function ScrollLitText({ children, accent = '', className = 'kin' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const letters = [...el.querySelectorAll('.c')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.6)));
      const n = Math.round(p * letters.length);
      letters.forEach((c, i) => c.classList.toggle('on', i < n));
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
    return () => {
      window.removeEventListener('scroll', tick);
      window.removeEventListener('resize', tick);
    };
  }, []);

  const words = children.trim().split(/\s+/);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const isAccent = accent && w.toLowerCase() === accent.toLowerCase();
        return (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span style={{ whiteSpace: 'nowrap' }}>
              {[...w].map((ch, k) => (
                <span key={k} className={isAccent ? 'c a' : 'c'}>
                  {ch}
                </span>
              ))}
            </span>
          </Fragment>
        );
      })}
    </p>
  );
}
