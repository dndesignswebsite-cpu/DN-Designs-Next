'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/Components/ChobarCaseStudy/motion';

const VERSIONS = [
  { c: 'Two scripts, stacked.', h: 424, alt: 'Logo version one' },
  { c: 'Split in half, like a flag.', h: 339, alt: 'Logo version two' },
  { c: 'Flipped. Black goes on top.', h: 339, alt: 'Logo version three' },
  { c: 'ਚੋਬਰ filled in, so it reads.', h: 341, alt: 'Logo version four' },
  { c: 'The box gets a brushed edge.', h: 352, alt: 'Logo version five' },
  { c: 'Rougher still. That was the one.', h: 360, alt: 'Logo version six, the final one' },
];

// Six logo versions. While on screen they flick through 1 to 6 and rest on the final one.
// Tap a small version to look at it (this stops the cycling).
export default function LogoVersions() {
  const { off } = useMotion();
  const offRef = useRef(off);
  offRef.current = off;

  const stageRef = useRef(null);
  const at = useRef(5);
  const timer = useRef(null);
  const vis = useRef(false);
  const api = useRef({ next: () => {} });
  const [cur, setCur] = useState(5);

  const show = (n) => {
    at.current = n;
    setCur(n);
  };

  useEffect(() => {
    const next = () => {
      clearTimeout(timer.current);
      if (!vis.current || offRef.current) return;
      timer.current = setTimeout(
        () => {
          if (vis.current && !offRef.current) show((at.current + 1) % 6);
          next();
        },
        at.current === 5 ? 3200 : 1300
      );
    };
    api.current.next = next;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !vis.current) {
          vis.current = true;
          if (!offRef.current) show(0);
          next();
        } else if (!e.isIntersecting) {
          vis.current = false;
          clearTimeout(timer.current);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(stageRef.current);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  // pause / play button restarts (or stops) the cycling
  useEffect(() => {
    api.current.next();
  }, [off]);

  const pick = (i) => {
    show(i);
    clearTimeout(timer.current);
    vis.current = false;
  };

  return (
    <>
      <div ref={stageRef} className="stage">
        <div className="big">
          {VERSIONS.map((v, i) => (
            <img
              key={v.alt}
              className={i === cur ? 'on' : undefined}
              src={`https://dndesigns.co.in/uploads/pages/chobar-case-study-l${i + 1}.webp`}
              width="760"
              height={v.h}
              alt={v.alt}
            />
          ))}
        </div>
        <p id="cap">{VERSIONS[cur].c}</p>
      </div>
      <div className="pick" id="pick">
        {VERSIONS.map((v, i) => (
          <button
            key={v.alt}
            type="button"
            aria-pressed={i === cur}
            aria-label={`Version ${i + 1}: ${v.c}`}
            onClick={() => pick(i)}
          >
            <img src={`https://dndesigns.co.in/uploads/pages/chobar-case-study-l${i + 1}.webp`} width="760" height={v.h} alt="" />
          </button>
        ))}
      </div>
    </>
  );
}
