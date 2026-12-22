'use client';

import { useEffect, useRef } from 'react';
import { clamp } from '@/Components/NeuzenCaseStudy/waveEngine';

// Slim bar under the main website header. It sticks to the top on scroll.
// The coloured line at its bottom shows how far you are through the case study.
export default function TopBar() {
  const barRef = useRef(null);
  const progRef = useRef(null);

  useEffect(() => {
    const host = barRef.current?.closest('.neuzen');
    const update = () => {
      if (!host || !progRef.current) return;
      const r = host.getBoundingClientRect();
      const max = r.height - window.innerHeight;
      const p = max > 0 ? clamp(-r.top / max) : 0;
      progRef.current.style.transform = `scaleX(${p})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={barRef} className="topbar px-0">
      <div className='topbar-container  d-flex justify-content-between'>
      <span className="brand"  rel="noopener">DN Designs</span>
      <span>Case study · Neuzen</span>
      </div>
      <div ref={progRef} className="progress" id="prog" />
    </div>
  );
}
