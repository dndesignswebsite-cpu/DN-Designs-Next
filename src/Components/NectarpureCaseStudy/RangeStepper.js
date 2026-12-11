'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    tag: 'The range',
    lead: 'One tub.',
    bold: 'Two products.',
    text: 'Fusion Max Whey in Iced Latte and Fusion Creatine Monohydrate share one white tub, one black band and one vertical FUSION strip. Side by side, they read as a family before anyone reads a word.',
  },
  {
    tag: 'Inside',
    lead: '25 g protein.',
    bold: 'Easy on the gut.',
    text: 'Every scoop of Fusion Max Whey gives 25 g protein from a whey isolate and concentrate blend, with digestive enzymes and probiotics for better absorption. The label says it in exactly that order.',
  },
  {
    tag: 'Any angle',
    lead: 'Readable',
    bold: 'however it lands.',
    text: 'DN Designs set the FUSION strip vertically and kept the logo high on the tub, so the brand still reads when the tubs are stacked, tilted or thrown into a gym bag.',
  },
];

// Tall photo + sticky white card that steps through 3 notes while you scroll.
export default function RangeStepper({
  src = 'https://dndesigns.co.in/uploads/pages/necatarpurestack.jpg',
  alt = 'Nectarpure Fusion Max whey protein tubs and a Creatine Monohydrate tub stacked at angles against white stripes and slate blue bars',
}) {
  const ref = useRef(null);
  const [k, setK] = useState(0);

  useEffect(() => {
    const step = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.5 - r.top) / r.height;
      setK(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length))));
    };
    step();
    window.addEventListener('scroll', step, { passive: true });
    window.addEventListener('resize', step);
    return () => {
      window.removeEventListener('scroll', step);
      window.removeEventListener('resize', step);
    };
  }, []);

  return (
    <section ref={ref} className="stk" data-ch="The range">
      <img src={src} alt={alt} />
      <div className="stx">
        <div className="stc">
          <p className="stn">
            <b className="stq">{`0${k + 1}`}</b> / 03
          </p>
          <div className="stb" style={{ '--k': k + 1 }}>
            <i />
          </div>
          <div className="sts">
            {STEPS.map((s, i) => (
              <article key={s.tag} className={i === k ? 'on' : ''}>
                <h3>{s.tag}</h3>
                <h4>
                  {s.lead} <strong>{s.bold}</strong>
                </h4>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
