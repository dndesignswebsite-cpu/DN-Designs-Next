'use client';

import { useEffect, useRef, useState } from 'react';
import { clamp, createWave, prefersReducedMotion, ss } from '@/Components/NeuzenCaseStudy/waveEngine';

// Full-screen intro: tangled lines straighten, then the logo appears and the screen fades.
// Click anywhere on it to skip.
export default function Preloader({ logo = '/img/neuzen/logo-black-hd.png' }) {
  const cvRef = useRef(null);
  const [showLogo, setShowLogo] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }
    const wave = createWave(cvRef.current, { n: 16, chaosEnd: 0.6, straightEnd: 0.7, lw: 1.4 });
    const t0 = performance.now();
    let raf = null;
    let timer = null;

    const loop = (now) => {
      const p = clamp((now - t0) / 1300);
      wave.st.t = now / 1000;
      wave.st.chaos = 1 - ss(p);
      wave.st.conv = ss(clamp((p - 0.4) / 0.6));
      wave.draw();
      if (p < 1) raf = requestAnimationFrame(loop);
      else {
        setShowLogo(true);
        timer = setTimeout(() => setDone(true), 550);
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(timer);
      wave.destroy();
    };
  }, []);

  return (
    <div
      id="pre"
      className={`${showLogo ? 'logo' : ''} ${done ? 'done' : ''}`.trim()}
      aria-hidden="true"
      onClick={() => setDone(true)}
    >
      <canvas id="preWave" ref={cvRef} />
      <img src={logo} alt="Neuzen logo" />
    </div>
  );
}
