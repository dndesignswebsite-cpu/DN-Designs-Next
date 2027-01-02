'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { IMG } from './assets';

// Four-column cards. Tap to lift one; hovering the BRRAT card cycles its skull.
export default function OwnCards({ children, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    const toggle = (e) => {
      const card = e.target.closest('.own > div');
      if (card) card.classList.toggle('on');
    };
    box.addEventListener('click', toggle);

    const img = box.querySelector('.us .own-art img');
    const card = img?.closest('.us');
    const skulls = [IMG.skullWatermelonAllday, IMG.skullClassicAllday, IMG.skullTropicalAllday];
    let k = 0;
    const next = () => {
      k = (k + 1) % skulls.length;
      img.src = skulls[k];
    };
    if (card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) card.addEventListener('mouseenter', next);

    return () => {
      box.removeEventListener('click', toggle);
      card?.removeEventListener('mouseenter', next);
    };
  }, []);

  return (
    <div ref={ref} className="own" style={style}>
      {children}
    </div>
  );
}
