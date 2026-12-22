'use client';

import { useEffect, useRef, useState } from 'react';

// Wrapper for the whole case study (class "neuzen").
//  - adds the "js" class once the page is alive (so the blur-in only hides things when JS works)
//  - blur-in reveal for every .rv element (noise -> focus)
//  - one lightbox for every zoomable image on the page (click to open, Esc / click to close)
export default function NeuzenShell({ children }) {
  const [ready, setReady] = useState(false);
  const [lb, setLb] = useState(null); // { src, alt } or null
  const rootRef = useRef(null);

  useEffect(() => {
    setReady(true);
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    root.querySelectorAll('.rv,#cards,#ratio,#say').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!lb) return;
    const esc = (e) => e.key === 'Escape' && setLb(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [lb]);

  const onClick = (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    // figures / frames that carry data-src
    const fig = t.closest('.wf[data-src],.sv figure[data-src],.pour[data-src],.ocean[data-src],.gallery button[data-src]');
    if (fig) {
      const img = fig.querySelector('img');
      setLb({ src: fig.dataset.src, alt: img ? img.alt : '' });
      return;
    }
    // plain images: website strip, phones
    const img = t.closest('.ix img,.phone img,.strip img');
    if (img) {
      setLb({ src: img.getAttribute('src'), alt: img.alt });
      return;
    }
    // browser preview: open the visible page
    const view = t.closest('.bview');
    if (view) {
      const on = view.querySelector('img.on');
      if (on) setLb({ src: on.getAttribute('src'), alt: on.alt });
    }
  };

  return (
    <div ref={rootRef} className={`neuzen ${ready ? 'js' : ''}`} onClick={onClick}>
      {children}
      {lb && (
        <div className="lb" role="dialog" aria-label={lb.alt} onClick={() => setLb(null)}>
          <img src={lb.src} alt={lb.alt} />
          <button type="button" autoFocus>Close</button>
        </div>
      )}
    </div>
  );
}
