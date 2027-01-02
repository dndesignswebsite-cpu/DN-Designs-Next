'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { IMG } from './assets';

// Pinned section: the photo zooms out of a crop as you scroll.
export default function CrashReveal() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = ref.current;
    const img = box.querySelector('img');
    const draw = () => {
      const total = box.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -box.getBoundingClientRect().top / total));
      const e = 1 - Math.pow(1 - Math.min(1, p / 0.85), 3);
      const inset = 34 * (1 - e);
      img.style.transform = `scale(${(2.3 - 1.3 * e).toFixed(3)})`;
      img.style.clipPath = `inset(${inset.toFixed(2)}% ${(inset * 1.2).toFixed(2)}% round 14px)`;
    };
    window.addEventListener('scroll', draw, { passive: true });
    window.addEventListener('resize', draw);
    draw();
    return () => {
      window.removeEventListener('scroll', draw);
      window.removeEventListener('resize', draw);
    };
  }, []);

  return (
    <section ref={ref} className="crash" aria-label="A black BRRAT car crashes through a hostel ceiling">
      <div className="crash-pin">
        <div className="crash-img">
          <img src={IMG.ceiling} alt="A black BRRAT-branded car crashes through a hostel ceiling while a coder keeps typing" />
        </div>
      </div>
    </section>
  );
}
