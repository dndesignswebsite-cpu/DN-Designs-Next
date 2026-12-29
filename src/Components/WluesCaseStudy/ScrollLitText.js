'use client';

/* eslint-disable @next/next/no-img-element */
import { Fragment, useEffect, useRef } from 'react';
import { clamp, prefersStill, onScroll } from './utils';

// Words light up one by one as the paragraph scrolls into view.
export default function ScrollLitText({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const el = ref.current;
    const spans = [...el.querySelectorAll('span')];
    return onScroll(() => {
      const r = el.getBoundingClientRect();
      const t = clamp((window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.5 + r.height * 0.5));
      spans.forEach((s, i) => { s.style.opacity = clamp(t * spans.length * 1.15 - i, 0.22, 1); });
    });
  }, []);

  return (
    <p ref={ref} className={className}>
      {children.split(' ').map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span>{w}</span>
        </Fragment>
      ))}
    </p>
  );
}
