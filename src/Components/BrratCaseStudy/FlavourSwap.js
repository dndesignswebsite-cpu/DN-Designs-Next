'use client';

import { useEffect, useRef, useState } from 'react';

const FLAVOURS = [
  { color: '#73D2F0', name: 'Classic', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-classic-allday.jpg' },
  { color: '#EE1F86', name: 'Watermelon', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-watermelon-allday.jpg' },
  { color: '#FAB70B', name: 'Tropical', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-tropical-allday.jpg' },
  { color: '#6F40A3', name: 'Classic', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-classic-instant.jpg' },
  { color: '#B5DC18', name: 'Tropical', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-tropical-instant.jpg' },
  { color: '#DC1C2C', name: 'Watermelon', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-wrap-watermelon-instant.jpg' },
];

// One flat can wrap, six moods. Auto-plays while visible, tap a chip to jump.
export default function FlavourSwap() {
  const [i, setI] = useState(0);
  const wrapRef = useRef(null);
  const timer = useRef(null);
  const run = useRef(() => {});

  useEffect(() => {
    const stop = () => clearInterval(timer.current);
    run.current = () => {
      stop();
      timer.current = setInterval(() => setI((v) => (v + 1) % FLAVOURS.length), 2200);
    };
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => (e.isIntersecting ? run.current() : stop()))
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  const pick = (k) => {
    setI(k);
    run.current(); // restart the 2.2 s timer after a tap
  };

  return (
    <div ref={wrapRef} className="swap" style={{ '--sw': FLAVOURS[i].color }}>
      <div className="swap-stage">
        {FLAVOURS.map((f, k) => (
          <img
            key={f.src}
            src={f.src}
            alt={`BRRAT energy drink can label design, flat wrap, ${f.range} · ${f.name}`}
            className={k === i ? 'on' : ''}
          />
        ))}
      </div>
      <div className="swap-tags">
        <span className="fx">Fixed</span> asphalt, bone skull, spine, top line, bolt angle <span className="fl">Flexes</span> one paint colour, flavour name, range box
      </div>
      <div className="swap-chips" role="group" aria-label="Pick a flavour">
        {FLAVOURS.map((f, k) => (
          <button
            key={f.src}
            type="button"
            style={{ '--c': f.color }}
            className={k === i ? 'on' : ''}
            aria-label={`${f.range} · ${f.name}`}
            onClick={() => pick(k)}
          >
            <i />
            {f.name}
            <small>{f.range}</small>
          </button>
        ))}
      </div>
      <p className="swap-note">Tap a flavour. Watch what changes, and how much stays the same.</p>
    </div>
  );
}
