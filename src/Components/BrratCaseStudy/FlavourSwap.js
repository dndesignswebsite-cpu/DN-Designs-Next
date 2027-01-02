'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { IMG } from './assets';

const FLAVOURS = [
  { name: 'Classic', color: '#73D2F0', src: IMG.wrapClassicAllday },
  { name: 'Watermelon', color: '#EE1F86', src: IMG.wrapWatermelonAllday },
  { name: 'Tropical', color: '#FAB70B', src: IMG.wrapTropicalAllday },
];

// One label wrap cross-fades through the flavours; chips switch it by hand.
export default function FlavourSwap() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [clicks, setClicks] = useState(0); // a click restarts the timer

  useEffect(() => {
    const io = new IntersectionObserver((es) => setVisible(es[es.length - 1].isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setActive((i) => (i + 1) % FLAVOURS.length), 2200);
    return () => clearInterval(t);
  }, [visible, clicks]);

  return (
    <div ref={ref} className="swap" style={{ '--sw': FLAVOURS[active].color }}>
      <div className="swap-stage">
        {FLAVOURS.map((f, i) => (
          <img
            key={f.name}
            src={f.src}
            alt={`BRRAT energy drink can label design, flat wrap, All Day Chaos · ${f.name}`}
            className={i === active ? 'on' : ''}
          />
        ))}
      </div>
      <div className="swap-tags">
        <span className="fx">Fixed</span> asphalt, bone skull, spine, top line, bolt angle <span className="fl">Flexes</span> one paint
        colour, flavour name
      </div>
      <div className="swap-chips" role="group" aria-label="Pick a flavour">
        {FLAVOURS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            style={{ '--c': f.color }}
            className={i === active ? 'on' : ''}
            aria-label={`All Day Chaos · ${f.name}`}
            onClick={() => {
              setActive(i);
              setClicks((c) => c + 1);
            }}
          >
            <i />
            {f.name}
            <small>All Day Chaos</small>
          </button>
        ))}
      </div>
      <p className="swap-note">Tap a flavour. Watch what changes, and how much stays the same.</p>
    </div>
  );
}
