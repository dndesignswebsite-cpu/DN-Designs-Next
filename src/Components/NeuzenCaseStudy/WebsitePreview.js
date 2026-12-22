'use client';

import { useState } from 'react';

const PAGES = [
  {
    k: 'home', tab: 'Home', url: 'neuzenclub.com', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-hero.webp',
    alt: 'Neuzen homepage hero with three cans and the line Let the focus flow',
    title: 'So much noise. One clear line.',
    text: 'The homepage opens on a field of tangled lines. Scroll, and they straighten and run into the three cans. Then it is all shop: flavour chapters, doses you can read, the moments to drink it, bundles and FAQs.',
  },
  {
    k: 'shop', tab: 'Shop', url: 'neuzenclub.com/shop', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-shop.webp',
    alt: 'Neuzen shop page titled Pick your focus',
    title: 'Pick your focus.',
    text: 'Three flavours, an assorted pack and bundles on one calm grid. Filters stay small, every card carries the dose promise, and a build-your-own box sits right below.',
  },
  {
    k: 'product', tab: 'Product', url: 'neuzenclub.com/products/lychee-rose', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-pdp.webp',
    alt: 'Neuzen Lychee Rose product page with flavour and pack pickers',
    title: 'Every dose, on the page.',
    text: 'Flavour and pack pickers above the fold and a price per can. Below, the story runs from taste, to doses, to an honest energy-drink comparison, to when to drink it.',
  },
  {
    k: 'science', tab: 'Science', url: 'neuzenclub.com/science', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-sci-lens.webp',
    alt: 'Neuzen Science page with a lens over frosted glass',
    title: 'Look closer.',
    text: 'The formula becomes a game: a lens finds the five actives behind frosted glass. Then each ingredient gets its own chapter, a timeline of one can, and the research behind it.',
  },
  {
    k: 'about', tab: 'About', url: 'neuzenclub.com/about', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-about-mute.webp',
    alt: 'Neuzen About page with notifications floating around a calm face',
    title: 'So we built a mute button.',
    text: 'The founders’ story starts in the noise: notifications swarm a calm face until you hold to mute. Then the crash, the rebuild, the new formula and the two brothers behind it.',
  },
  {
    k: 'contact', tab: 'Contact', url: 'neuzenclub.com/contact', src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-contact.webp',
    alt: 'Neuzen Contact page titled Cut through the noise',
    title: 'Cut through the noise.',
    text: 'One calm form with topic chips for orders, bulk and press, and every channel ranked from signal to noise. Self-serve answers sit just below.',
  },
];

// Fake browser window + page tabs. Click a tab to switch the screenshot, the address and the note.
// Clicking the screenshot opens it in the lightbox (handled by NeuzenShell).
export default function WebsitePreview() {
  const [k, setK] = useState('home');
  const cur = PAGES.find((p) => p.k === k);

  return (
    <>
      <div className="browser rv" aria-label="Neuzen website preview">
        <div className="bbar">
          <i /><i /><i />
          <span className="url" id="burl">{cur.url}</span>
        </div>
        <div className="bview" id="bview">
          {PAGES.map((p, i) => (
            <img
              key={p.k}
              className={p.k === k ? 'on' : ''}
              src={p.src}
              alt={p.alt}
              loading={i === 0 ? undefined : 'lazy'}
              data-k={p.k}
            />
          ))}
        </div>
      </div>
      <div className="ptabs" role="tablist" id="ptabs">
        {PAGES.map((p) => (
          <button key={p.k} type="button" role="tab" aria-selected={p.k === k} data-k={p.k} onClick={() => setK(p.k)}>
            {p.tab}
          </button>
        ))}
      </div>
      <div className="pdesc" id="pdesc" aria-live="polite">
        <h4>{cur.title}</h4>
        <p>{cur.text}</p>
      </div>
    </>
  );
}
