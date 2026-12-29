'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp, ease, prefersStill, isNear, onScroll } from './utils';

// Three full-screen photos that slide over each other.
export default function CraveBites() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const root = ref.current;
    const bites = [...root.querySelectorAll('.bite')];
    return onScroll(() => {
      if (!isNear(root)) return;
      bites.forEach((b) => {
        b.style.setProperty('--k', ease(clamp(1.1 - b.getBoundingClientRect().top / window.innerHeight)).toFixed(3));
      });
    });
  }, []);

  return (
    <section ref={ref} className="crave">
  <div className="bite b1">
    <figure><img loading="lazy" src={IMG.cheesyJalapenoMakhanaSnack} alt="Laughing man with melted cheese stretched across his teeth, holding a cheese-covered makhana" /></figure>
    <div>
      <h2>Healthy never looked this messy</h2>
      <p className="lead">Healthy snack brands are often shot like medicine: clean, polite and easy to forget. We planned the opposite. Melted cheese, a big laugh and no napkin, so people feel the craving before they read a claim.</p>
    </div>
  </div>
  <div className="bite b2">
    <svg className="melt" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffcb04" d="M0 0H1440V46C1418 46 1412 92 1390 92S1364 44 1330 44 1300 168 1268 168 1240 52 1196 52 1150 98 1118 98 1090 40 1040 40 1000 128 966 128 938 50 890 50 846 196 806 196 776 46 724 46 684 84 650 84 622 38 574 38 536 150 500 150 470 48 420 48 384 104 350 104 322 42 276 42 240 180 204 180 176 50 130 50 96 90 64 90 36 44 0 44Z"/></svg>
    <figure><img loading="lazy" src={IMG.periPeriMakhanaSnack} alt="Woman with blue eyeshadow grinning with a row of peri peri makhana between her teeth" /></figure>
    <div>
      <h2>Play with your food</h2>
      <p className="lead">Fries get to be fun. Makhana never did. So we put it right between the teeth, close enough to count, and gave a quiet snack a loud personality.</p>
    </div>
  </div>
  <div className="bite b3">
    <figure><img loading="lazy" src={IMG.makhanaDippedInCurry} alt="Hand dipping makhana into a pan of gravy beside an open red Wlue's peri peri pack" /></figure>
    <div>
      <h2>From snack to supper</h2>
      <p className="lead">A snack has one moment in the day. An ingredient has many. So we took makhana into the kitchen and dipped it in gravy, to give people one more reason to keep a pack at home.</p>
    </div>
  </div>
    </section>
  );
}
