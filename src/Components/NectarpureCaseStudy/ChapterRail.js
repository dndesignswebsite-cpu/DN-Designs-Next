'use client';

import { useEffect, useRef, useState } from 'react';

// Fixed black rail on the left: chapter name + scroll progress.
// It reads every element that has a data-ch="..." attribute on the page.
export default function ChapterRail() {
  const [label, setLabel] = useState('Nectarpure');
  const [swapping, setSwapping] = useState(false);
  const [progress, setProgress] = useState(0);
  const last = useRef('Nectarpure');
  const timer = useRef(null);
  const railRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = [...document.querySelectorAll('[data-ch]')];

    const changeChapter = (name) => {
      if (name === last.current) return;
      last.current = name;
      if (reduce) {
        setLabel(name);
        return;
      }
      setSwapping(true); // slide out
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setLabel(name); // swap text
        setSwapping(false); // slide in
      }, 250);
    };

    const update = () => {
      const y = window.innerHeight * 0.45;
      let current = sections[0];
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= y) current = s;
      }
      if (current) changeChapter(current.dataset.ch);

      // Desktop: when the case study ends, lift the fixed rail so it never covers the footer
      const rail = railRef.current;
      const host = rail ? rail.closest('.nc') : null;
      if (rail && host) {
        if (window.getComputedStyle(rail).position === 'fixed') {
          const gap = host.getBoundingClientRect().bottom - window.innerHeight;
          rail.style.transform = gap < 0 ? `translateY(${gap}px)` : '';
        } else {
          rail.style.transform = '';
        }
      }

      const h = document.documentElement;
      const max = h.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <aside ref={railRef} className="rail" aria-hidden="true">
      <span className="dn">DN</span>
      <span className={`ch ${swapping ? 'sw' : ''}`}>{label}</span>
      <span className="bar">
        <i style={{ '--p': `${progress}%` }} />
      </span>
    </aside>
  );
}