'use client';

import { useEffect, useRef } from 'react';
import { clamp, createWave, lerp, prefersReducedMotion, ss } from '@/Components/NeuzenCaseStudy/waveEngine';

// Closing canvas: as the section scrolls into view the lines settle into one point of light.
export default function CloseWave() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const wave = createWave(cv, { n: 24, chaosEnd: 0.35, straightEnd: 0.55, lw: 1.4 });
    wave.st.chaos = 0.6;

    if (prefersReducedMotion()) {
      wave.st.chaos = 0;
      wave.draw();
      return () => wave.destroy();
    }

    const section = cv.closest('section');
    let raf = null;
    let visible = true;
    const frame = (now) => {
      raf = null;
      if (!visible) return;
      const vh = window.innerHeight;
      const cr = section.getBoundingClientRect();
      const cp = clamp((vh - cr.top) / (vh * 0.9));
      wave.st.t = (now / 1000) * 0.5;
      wave.st.chaos = lerp(0.7, 0, ss(cp));
      wave.st.conv = ss(cp);
      wave.draw();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    raf = requestAnimationFrame(frame);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      wave.destroy();
    };
  }, []);

  return <canvas id="closeWave" ref={ref} aria-label="Lines converge into a single point of light." />;
}
