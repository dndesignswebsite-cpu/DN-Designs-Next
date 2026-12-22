'use client';

import { useEffect, useRef, useState } from 'react';
import { clamp, prefersReducedMotion, ss, stickP } from '@/Components/NeuzenCaseStudy/waveEngine';

const FLAVOURS = [
  { file: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-logo-black-hd.png', name: 'Master', color: '#1B1A19' },
  { file: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-logo-pink-hd.png', name: 'Lychee Rose', color: 'var(--rose)' },
  { file: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-logo-red-hd.png', name: 'Pomegranate Ginger', color: 'var(--ember)' },
  { file: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-logo-green-hd.png', name: 'Watermelon Mojito', color: 'var(--leaf)' },
];

const TEXT = [
  'Scroll to look closer. In the Neuzen logo, a single wave runs through the z, the same line that carries the whole brand identity.',
  'The stroke through the z is the wave. The idea was in the name all along.',
  'Clear space is x, the height of the n, on every side. Minimum 20 px on screen, 8 mm in print.',
];

// Pinned logo section: scroll to zoom into the z, then back out to see the clear space.
// Buttons swap the z colour (one per flavour).
export default function LogoSection() {
  const secRef = useRef(null);
  const lzRef = useRef(null);
  const ringRef = useRef(null);
  const consRef = useRef(null);
  const [logo, setLogo] = useState(FLAVOURS[0].file);
  const [txt, setTxt] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = null;
    const tick = () => {
      raf = null;
      if (!secRef.current) return;
      const lp = stickP(secRef.current);
      const zin = ss(clamp(lp / 0.4));
      const zout = ss(clamp((lp - 0.5) / 0.3));
      const sc = 1 + 2.2 * zin * (1 - zout);
      lzRef.current.style.transform = `scale(${sc})`;
      ringRef.current.style.opacity = zin > 0.85 && zout < 0.2 ? 1 : 0;
      consRef.current.style.opacity = zout > 0.6 ? 1 : 0;
      setTxt(lp < 0.35 ? 0 : lp < 0.6 ? 1 : 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={secRef} className="logo" id="s-logo" data-tab="Logo">
      <div className="stick wrap">
        <div>
          <h2 className="big">
            <span className="label hk" style={{ marginBottom: '14px' }}>03 · Beverage logo design</span>
            A wordmark with <i>a wave inside.</i>
          </h2>
        </div>
        <div className="logo-stage">
          <div className="logo-frame" id="logoFrame">
            <div ref={consRef} className="cons" id="cons">
              <i>x</i><i>x</i><i>x</i><i>x</i>
            </div>
            <div ref={lzRef} className="lz" id="lz">
              <img
                id="logoImg"
                src={`${logo}`}
                alt="Neuzen wordmark with the Mental Clarity descriptor"
                width="2048"
                height="666"
              />
              <div ref={ringRef} className="zring" id="zring" />
            </div>
          </div>
        </div>
        <div className="logo-note">
          <p id="logoTxt">{TEXT[txt]}</p>
          <div className="flav" role="group" aria-label="Flavour z colour">
            {FLAVOURS.map((f) => (
              <button
                key={f.file}
                type="button"
                aria-pressed={logo === f.file}
                onClick={() => setLogo(f.file)}
              >
                <i style={{ background: f.color }} />
                {f.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
