'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionContext } from '@/Components/ChobarCaseStudy/motion';

// Wrapper for the whole case study (class "chobar").
//  - holds the shared motion on/off switch + the round pause button
//  - adds the "js" class once the page is alive
//  - draws the Punjabi line and the day headings in when they scroll into view
export default function ChobarShell({ children }) {
  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const [off, setOff] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    setOff(window.matchMedia('(prefers-reduced-motion:reduce)').matches);
  }, []);

  // lines that draw in
  useEffect(() => {
    const root = rootRef.current;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.35 }
    );
    root.querySelectorAll('.cred .kadd,.part .ph').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // keep the pause button above the website footer when this case study ends
  useEffect(() => {
    const lift = () => {
      const root = rootRef.current;
      const btn = btnRef.current;
      if (!root || !btn) return;
      const over = Math.max(0, window.innerHeight - root.getBoundingClientRect().bottom);
      btn.style.transform = over ? `translateY(${-over}px)` : '';
    };
    lift();
    window.addEventListener('scroll', lift, { passive: true });
    window.addEventListener('resize', lift);
    return () => {
      window.removeEventListener('scroll', lift);
      window.removeEventListener('resize', lift);
    };
  }, []);

  const toggle = () => setOff((v) => !v);
  const label = off ? 'Play motion' : 'Pause motion';

  return (
    <MotionContext.Provider value={{ off, toggle }}>
      <div ref={rootRef} className={`chobar ${ready ? 'js' : ''}`}>
        <button ref={btnRef} className="pause" type="button" aria-label={label} title={label} onClick={toggle}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={off ? 'M3 1l11 7-11 7z' : 'M3 1h3v14H3zM10 1h3v14h-3z'} />
          </svg>
        </button>
        {children}
      </div>
    </MotionContext.Provider>
  );
}
