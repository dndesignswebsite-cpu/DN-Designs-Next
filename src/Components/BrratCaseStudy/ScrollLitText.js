'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

// Statement text whose letters light up one by one while you scroll.
// <ScrollLitText className="kin sm" accent="flag.">full sentence</ScrollLitText>
// "accent" = the word that lights up in pink instead of ink / bone.
export default function ScrollLitText({ children, className = 'kin', accent = '' }) {
  const ref = useRef(null);
  const text = String(children).replace(/\s+/g, ' ').trim();
  const words = text.split(' ');
  const total = words.reduce((n, w) => n + w.length, 0);
  const acc = accent.toLowerCase();
  const [lit, setLit] = useState(0); // how many letters are on

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.6)));
      setLit(Math.round(p * total));
    };
    tick();
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    return () => {
      window.removeEventListener('scroll', tick);
      window.removeEventListener('resize', tick);
    };
  }, [total]);

  let index = 0;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, wi) => {
        const isAccent = acc && w.toLowerCase() === acc;
        return (
          <Fragment key={wi}>
            <span style={{ whiteSpace: 'nowrap' }} aria-hidden="true">
              {[...w].map((ch, ci) => {
                const on = index++ < lit;
                return (
                  <span key={ci} className={`c${isAccent ? ' a' : ''}${on ? ' on' : ''}`}>
                    {ch}
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </p>
  );
}
