'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/Components/ChobarCaseStudy/motion';

// A cassette whose two reels turn slowly on their own, and faster while you scroll.
export default function Cassette() {
  const { off } = useMotion();
  const offRef = useRef(off);
  offRef.current = off;

  const secRef = useRef(null);
  const reelL = useRef(null);
  const reelR = useRef(null);

  useEffect(() => {
    let ang = 0;
    let ly = window.scrollY;
    let lt = 0;
    let sp = 0;
    let raf = null;
    let visible = false;

    const roll = (t) => {
      raf = null;
      if (!visible) return;
      const dt = Math.min(0.05, (t - lt) / 1000 || 0);
      const dy = window.scrollY - ly;
      lt = t;
      ly = window.scrollY;
      if (!offRef.current) {
        sp += (dy * 2.2 - sp) * 0.18;
        ang -= 70 * dt + sp * 0.16;
        const v = `rotate(${ang.toFixed(1)}deg)`;
        if (reelL.current) reelL.current.style.transform = v;
        if (reelR.current) reelR.current.style.transform = v;
      }
      raf = requestAnimationFrame(roll);
    };

    // only run while the cassette is on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        lt = 0;
        ly = window.scrollY;
        raf = requestAnimationFrame(roll);
      }
    });
    io.observe(secRef.current);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={secRef} className="say" aria-label="Kadd diye grari?">
      <svg
        className="tape"
        viewBox="0 0 2720 1530"
        role="img"
        aria-label="A real-looking cassette with the Chobar artwork on its label, both reels turning"
      >
        <defs>
          <linearGradient id="chLid" x1=".3" y1="0" x2=".5" y2="1">
            <stop offset="0" stopOpacity=".42" />
            <stop offset=".5" stopOpacity=".06" />
            <stop offset="1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <image href="https://dndesigns.co.in/uploads/pages/chobar-case-study-cassette.webp" width="2720" height="1530" />
        <g ref={reelL} className="reel" style={{ transformOrigin: '985.2px 774.6px' }}>
          <image href="https://dndesigns.co.in/uploads/pages/chobar-case-study-hubL.webp" x="870.2" y="659.6" width="230" height="230" />
        </g>
        <circle cx="985.2" cy="774.6" r="97" fill="url(#chLid)" />
        <g ref={reelR} className="reel" style={{ transformOrigin: '1735.2px 774.6px' }}>
          <image href="https://dndesigns.co.in/uploads/pages/chobar-case-study-hubR.webp" x="1620.2" y="659.6" width="230" height="230" />
        </g>
        <circle cx="1735.2" cy="774.6" r="97" fill="url(#chLid)" />
      </svg>
    </section>
  );
}
