'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { prefersStill, onScroll } from './utils';

// x, y (share of the height), size, speed
const NEAR = [[0.86, 0.3, 1, 0.55], [0.05, 0.42, 1.25, 0.8], [0.96, 0.56, 1.5, 1]];

export default function BigPour() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const pour = ref.current;
    const els = [...pour.querySelector('.near').children];
    return onScroll(() => {
      const r = pour.getBoundingClientRect(), W = r.width, V = window.innerHeight;
      if (r.bottom < -V || r.top > V * 2) return;
      NEAR.forEach(([x, y, s, v], i) => {
        const from = y * r.height, at = from + r.top - V / 2, py = from + at * v * 0.7;
        const el = els[i], seen = Math.abs(py + r.top - V / 2) < V / 2 + W * 0.3;
        el.style.visibility = seen ? 'visible' : 'hidden';
        if (seen) el.style.transform = `translate3d(${x * W}px,${py}px,0) translate(-50%,-50%) rotate(${(at / V) * 70 * (i % 2 ? 1 : -1)}deg) scale(${s})`;
      });
    });
  }, []);

  return (
    <section ref={ref} className="pour">
  <picture>
    <source media="(max-width:800px) and (orientation:portrait)" srcSet={IMG.makhanaPartyPourPhone} width="1170" height="5033" />
    <source media="(max-aspect-ratio:1/1)" srcSet={IMG.makhanaPartyPourTablet} width="1640" height="6254" />
    <img className="set" src={IMG.makhanaPartyPour} width="2560" height="4551" loading="lazy" alt="Red Wlue's Peri Peri pack pouring makhana into a green bowl on a party table, beside a bust wearing a winner's medal, a gold trophy and a yellow Cheesy Jalapeno pack" />
  </picture>
      <div className="near" aria-hidden="true">
        {NEAR.map((_, i) => (
          <img key={i} src={i % 2 ? IMG.pourNear1 : IMG.pourNear0} alt="" loading="lazy" />
        ))}
      </div>
  <div className="say2"><h2>Winners don&apos;t snack quietly</h2><p className="lead">Most snack photos are polite: one pack, one bowl, plain background. So we planned a party that takes three scrolls to finish, because a brand made for bragging should never look shy.</p></div>
    </section>
  );
}
