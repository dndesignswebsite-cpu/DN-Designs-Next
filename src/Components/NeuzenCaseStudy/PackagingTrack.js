'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion, stickP } from '@/Components/NeuzenCaseStudy/waveEngine';

const PANELS = [
  {
    bg: '#FBEEF3',
    labelColor: '#B0145E',
    label: 'Rose Signal · #EF2C82',
    title: ['lychee', 'rose.'],
    text: 'Soft floral lift. The calmest of the three.',
    can: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-can-lychee.webp', alt: 'Lychee Rose can', w: 669, h: 1500 },
    photo: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p11.jpg', alt: 'A black and white hand holding a Lychee Rose can' },
  },
  {
    bg: '#FBEDEC',
    labelColor: '#B0141C',
    label: 'Ember Red · #EC1D27',
    title: ['pomegranate', 'ginger.'],
    text: 'Warm, a little spice. A focus drink for deep work.',
    can: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-can-pomegranate.webp', alt: 'Pomegranate Ginger can', w: 662, h: 1500 },
    photo: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-reeded.webp', alt: 'A Pomegranate Ginger can beside reeded glass' },
  },
  {
    bg: '#EEF7EA',
    labelColor: '#2E7A1E',
    label: 'Mojito Leaf · #54B536',
    title: ['watermelon', 'mojito.'],
    text: 'Cool and fresh. For a clear, productive afternoon.',
    can: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-can-watermelon.webp', alt: 'Watermelon Mojito can', w: 657, h: 1500 },
    photo: { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-ripple.webp', alt: 'A Watermelon Mojito can floating in still dark water' },
  },
];

// Pinned section: vertical scroll moves the three flavour panels sideways (desktop).
// On phones the panels simply stack (CSS).
export default function PackagingTrack() {
  const secRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = null;
    const tick = () => {
      raf = null;
      const track = trackRef.current;
      if (!track || !secRef.current) return;
      if (window.innerWidth > 760) {
        const pp = stickP(secRef.current);
        const span = track.scrollWidth - window.innerWidth + 60;
        track.style.transform = `translateX(${-pp * Math.max(0, span)}px)`;
      } else {
        track.style.transform = '';
      }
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
    <section ref={secRef} className="pack" id="s-pack" data-tab="Packaging">
      <div className="stick">
        <div className="wrap pack-head">
          <div>
            <h2 className="big">
              <span className="label hk" style={{ marginBottom: '14px' }}>05 · Beverage can packaging design</span>
              Three flavours. <i>One calm shelf.</i>
            </h2>
          </div>
          <p className="lede" style={{ maxWidth: '38ch' }}>
            A white 250 ml can with the calm head and the wave. Only the z and the lower glow change per flavour, so the whole functional drink range reads as one calm shelf.
          </p>
        </div>
        <div ref={trackRef} className="track" id="track">
          {PANELS.map((p) => (
            <article key={p.label} className="panel" style={{ '--bgc': p.bg }}>
              <div className="pc">
                <img src={p.can.src} alt={p.can.alt} loading="lazy" width={p.can.w} height={p.can.h} />
              </div>
              <div className="pt">
                <div>
                  <div className="label" style={{ color: p.labelColor }}>{p.label}</div>
                  <h3 className="fl-t" style={{ marginTop: '12px' }}>
                    {p.title[0]}
                    <br />
                    <i>{p.title[1]}</i>
                  </h3>
                  <p>{p.text}</p>
                </div>
                <img className="ph" src={p.photo.src} alt={p.photo.alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
