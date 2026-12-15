'use client';

import { useEffect, useState } from 'react';

// colour, flavour, range, skull image (all images live in /public/img/brrat/)
const FLAVOURS = [
  { color: '#73d2f0', name: 'Classic', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-classic-allday.jpg' },
  { color: '#ee1f86', name: 'Watermelon', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-watermelon-allday.jpg' },
  { color: '#fab70b', name: 'Tropical', range: 'All Day Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-tropical-allday.jpg' },
  { color: '#6f40a3', name: 'Classic', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-classic-instant.jpg' },
  { color: '#b5dc18', name: 'Tropical', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-tropical-instant.jpg' },
  { color: '#dc1c2c', name: 'Watermelon', range: 'Instant Chaos', src: 'https://dndesigns.co.in/uploads/pages/brrat-skull-watermelon-instant.jpg' },
];

// Hero: the skull, the bolt and the top strip change colour with each flavour every 2.2 s.
export default function HeroBanner() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % FLAVOURS.length), 2200);
    return () => clearInterval(t);
  }, []);

  const cur = FLAVOURS[i];

  return (
    <section className="bh" style={{ '--fc': cur.color }}>
      <div className="strip">
        <div className="wrap">
          <span>Caffeinated Beverage</span>
          <span>250 ml</span>
          <span>75 mg caffeine</span>
          <span>Taurine · L-Theanine · L-Arginine</span>
        </div>
      </div>
      <div className="wrap bh-in">
        <img className="spine" src="https://dndesigns.co.in/uploads/pages/brrat-logo-vert.webp" alt="BRRAT energy drink vertical wordmark logo designed by DN Designs" />
        <div className="bh-copy">
          <h1 className="bh-k">BRRAT · Energy drink branding &amp; packaging design case study</h1>
          <div className="h1b glitch" data-t="Sip the chaos.">Sip the chaos.</div>
          <div className="h1b glitch" data-t="Stay a BRRAT.">Stay a <span>BRRAT.</span></div>
          <p className="bh-p">
            An energy drink brand for the misfits who were never cast in the ad. Named, drawn, canned and launched by DN Designs, the branding and packaging design agency behind it, end to end.
          </p>
          <div className="bh-tags">
            <span>Branding</span><span>Strategy</span><span>Naming</span><span>Identity</span><span>Packaging</span><span>Campaign</span><span>Social</span>
          </div>
        </div>
        <figure className="bh-skull">
          <div className="sk">
            {FLAVOURS.map((f, k) => (
              <img
                key={f.src}
                src={f.src}
                alt={k === 0 ? 'The BRRAT skull in All Day Chaos Classic sky blue' : ''}
                className={k === i ? 'on' : ''}
              />
            ))}
          </div>
          <figcaption className="rb">
            <b>{cur.name}</b>
            <span>{cur.range}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
