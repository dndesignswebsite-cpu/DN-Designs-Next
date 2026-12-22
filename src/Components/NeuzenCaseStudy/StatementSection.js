'use client';

import { Fragment, useEffect, useRef } from 'react';
import { clamp, lerp, prefersReducedMotion, stickP } from '@/Components/NeuzenCaseStudy/waveEngine';

const BEFORE = ['Energy', 'drinks', 'turn', 'up', 'the', 'volume.'];
const AFTER = ['turns', 'down', 'the', 'noise.'];

// Pinned statement: every word (and the logo) comes into focus, one after another, while you scroll.
export default function StatementSection({ logo = 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-wordmark-pink.png' }) {
  const secRef = useRef(null);
  const wordRefs = useRef([]);
  let idx = 0;
  const setRef = (i) => (el) => {
    wordRefs.current[i] = el;
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = null;
    const tick = () => {
      raf = null;
      const words = wordRefs.current.filter(Boolean);
      if (!secRef.current) return;
      const k = stickP(secRef.current) * (words.length + 2);
      words.forEach((w, i) => {
        const v = clamp(k - i);
        w.style.filter = `blur(${(1 - v) * 9}px)`;
        w.style.opacity = lerp(0.18, 1, v);
        w.style.transform = `translateY(${(1 - v) * 10}px)`;
      });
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
    <section ref={secRef} className="statement" id="s-statement" data-tab="Statement">
      <div className="stick wrap">
        <p id="stmt">
          {BEFORE.map((w) => (
            <Fragment key={`b${w}`}>
              <span className="w" ref={setRef(idx++)}>{w}</span>{' '}
            </Fragment>
          ))}
          <span className="w lg" ref={setRef(idx++)}>
            <img src={logo} alt="Neuzen" width="2048" height="490" />
          </span>{' '}
          <em>
            {AFTER.map((w, i) => (
              <Fragment key={`a${w}${i}`}>
                <span className="w" ref={setRef(idx++)}>{w}</span>
                {i < AFTER.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </em>
        </p>
      </div>
    </section>
  );
}
