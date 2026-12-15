'use client';

import { useEffect, useRef } from 'react';

// 3-screen scroll reveal: the section is pinned while the photo zooms out of a crop.
export default function CrashReveal({
  src = 'https://dndesigns.co.in/uploads/pages/brrat-ceiling.webp',
  alt = 'A black BRRAT-branded car crashes through a hostel ceiling while a coder keeps typing',
}) {
  const secRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = null;
    const f = () => {
      raf = null;
      const c = secRef.current;
      const img = imgRef.current;
      if (!c || !img) return;
      const r = c.getBoundingClientRect();
      const tot = c.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / tot));
      const q = Math.min(1, p / 0.85);
      const e = 1 - Math.pow(1 - q, 3);
      const sc = 2.3 - 1.3 * e;
      const ins = 34 * (1 - e);
      img.style.transform = `scale(${sc.toFixed(3)})`;
      img.style.clipPath = `inset(${ins.toFixed(2)}% ${(ins * 1.2).toFixed(2)}% round 14px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };

    f();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={secRef} className="crash" aria-label="A black BRRAT car crashes through a hostel ceiling">
      <div className="crash-pin">
        <div className="crash-img">
          <img ref={imgRef} src={src} alt={alt} />
        </div>
      </div>
    </section>
  );
}
