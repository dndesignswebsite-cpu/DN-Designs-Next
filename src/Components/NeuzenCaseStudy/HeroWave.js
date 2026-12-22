'use client';

import { useEffect, useRef } from 'react';
import { clamp, createWave, lerp, prefersReducedMotion } from '@/Components/NeuzenCaseStudy/waveEngine';

// Hero canvas: coloured lines run from tangled (left) to straight, meeting in one point (right).
// Move the cursor to stir them. Scrolling down calms them.
export default function HeroWave() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const wave = createWave(cv, { n: 24, mouse: true, chaosEnd: 0.5, straightEnd: 0.8 });

    if (prefersReducedMotion()) {
      wave.st.chaos = 0.5;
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
      const hr = section.getBoundingClientRect();
      const hp = clamp(-hr.top / (vh * 0.9));
      wave.st.t = now / 1000;
      wave.st.chaos = lerp(1, 0.15, hp);
      wave.st.conv = 1;
      wave.draw();
      raf = requestAnimationFrame(frame);
    };

    // only animate while the hero is on screen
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

  return (
    <canvas
      id="heroWave"
      ref={ref}
      aria-label="Coloured lines move from tangled on the left to straight and meet at one point on the right. Move the cursor to stir them."
    />
  );
}
