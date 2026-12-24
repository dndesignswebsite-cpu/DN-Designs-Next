'use client';

import { useEffect, useRef, useState } from 'react';
import Clip from '@/Components/ChobarCaseStudy/Clip';
import { useMotion } from '@/Components/ChobarCaseStudy/motion';

const CAPTIONS = ['First, a man, a road and a skyline.', 'Then the colours of the field.', 'Then it felt real.'];

const c01 = (v) => Math.min(1, Math.max(0, v));

// Pinned section: scroll and the artwork goes line -> colour -> a real photograph (a short walking clip).
export default function DrawSection() {
  const { off } = useMotion();
  const offRef = useRef(off);
  offRef.current = off;

  const secRef = useRef(null);
  const pinRef = useRef(null);
  const frameFn = useRef(() => {});
  const [n, setN] = useState(0);

  useEffect(() => {
    const d = secRef.current;
    const p = pinRef.current;
    let q = 0;

    // the "real" clip plays once you are into the last step, rewinds when you leave it
    const walk = (r) => {
      const v = p.querySelector('video');
      if (!v || offRef.current) return;
      if (r > 0.15) {
        if (v.paused && !v.ended) v.play().catch(() => {});
      } else if (!v.paused || v.currentTime) {
        v.pause();
        v.currentTime = 0;
      }
    };

    const f = () => {
      q = 0;
      const t = c01(-d.getBoundingClientRect().top / (d.offsetHeight - window.innerHeight));
      const a = c01((t - 0.22) / 0.16);
      const r = c01((t - 0.6) / 0.16);
      p.style.setProperty('--a', a);
      p.style.setProperty('--r', r);
      walk(r);
      setN(r > 0.5 ? 2 : a > 0.5 ? 1 : 0);
    };
    frameFn.current = f;

    const onScroll = () => {
      if (!q) q = requestAnimationFrame(f);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', f);
    f();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', f);
      if (q) cancelAnimationFrame(q);
    };
  }, []);

  // pause / play button
  useEffect(() => {
    const v = pinRef.current?.querySelector('video');
    if (v && off) v.pause();
    frameFn.current();
  }, [off]);

  return (
    <section ref={secRef} id="draw" aria-label="The drawing, from line to colour to a real road">
      <div ref={pinRef} className="pin">
        <div className="cap">
          {CAPTIONS.map((t, i) => (
            <h2 key={t} className={i === n ? 'on' : undefined}>{t}</h2>
          ))}
        </div>
        <div className="frame">
          <img
            className="l"
            src="https://dndesigns.co.in/uploads/pages/chobar-case-study-line.webp"
            width="2400"
            height="1350"
            alt="Line version of the can artwork: a man on a road through wheat towards a skyline"
          />
          <img className="a" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-art.webp" width="2400" height="1350" alt="The finished colour artwork" />
          <Clip
            name="https://dndesigns.co.in/uploads/videos/chobar-case-study-video-real.mp4"
            walk
            img={{
              className: 'r',
              src: 'https://dndesigns.co.in/uploads/pages/chobar-case-study-real.webp',
              width: 2400,
              height: 1350,
              alt: 'The same scene as a photograph',
            }}
          />
        </div>
      </div>
    </section>
  );
}
