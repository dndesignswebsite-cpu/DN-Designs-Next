'use client';

import { useEffect, useRef, useState } from 'react';
import { clamp, createWave, prefersReducedMotion, ss, lerp, stickP } from '@/Components/NeuzenCaseStudy/waveEngine';

const STEPS = [
  { name: 'Noise', color: '#C9461A', text: 'The scattered day. Many signals, no direction.' },
  { name: 'Flow', color: '#3E8F25', text: 'The lines gather and run side by side.' },
  { name: 'Focus', color: undefined, text: 'One clear point of light. That is the mental clarity drink.' },
];

// Pinned section: scroll and the lines go from tangled -> parallel -> one point of light.
export default function IdeaSection() {
  const secRef = useRef(null);
  const cvRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wave = createWave(cvRef.current, { n: 24, chaosEnd: 0.75, straightEnd: 0.82, lw: 1.8 });

    if (prefersReducedMotion()) {
      wave.st.chaos = 0;
      wave.st.conv = 1;
      wave.draw();
      return () => wave.destroy();
    }

    let raf = null;
    let visible = true;
    const frame = (now) => {
      raf = null;
      if (!visible || !secRef.current) return;
      const ip = stickP(secRef.current);
      wave.st.t = (now / 1000) * 0.6;
      wave.st.chaos = 1 - ss(clamp(ip / 0.45));
      wave.st.spread = lerp(2.2, 1, ss(clamp(ip / 0.5)));
      wave.st.conv = ss(clamp((ip - 0.55) / 0.35));
      wave.draw();
      setActive(ip < 0.33 ? 0 : ip < 0.66 ? 1 : 2);
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(secRef.current);
    raf = requestAnimationFrame(frame);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      wave.destroy();
    };
  }, []);

  return (
    <section ref={secRef} className="idea" id="s-idea" data-tab="The idea">
      <div className="stick wrap">
        <div>
          <h2 className="big">
            <span className="label hk" style={{ marginBottom: '18px' }}>02 · Mental clarity drink brand concept</span>
            From noise, to flow, <i>to focus.</i>
          </h2>
        </div>
        <canvas
          id="ideaWave"
          ref={cvRef}
          aria-label="As you scroll, tangled lines become parallel and then meet at one point."
        />
        <div className="steps" id="steps">
          {STEPS.map((s, i) => (
            <div key={s.name} className={`step ${active === i ? 'on' : ''}`}>
              <b style={s.color ? { color: s.color } : undefined}>{s.name}</b>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
