'use client';

import { useState } from 'react';

// Smooth accordion: only one answer open at a time.
// Click an open question again to close it.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(null); // index of the open item, null = all closed

  return (
    <div className="ncfaq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`ncfaq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="ncfaq-q"
              aria-expanded={isOpen}
              aria-controls={`faq-a-${i}`}
              id={`faq-q-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.q}</span>
              <span className="ncfaq-ic" aria-hidden="true" />
            </button>
            <div
              id={`faq-a-${i}`}
              className="ncfaq-a"
              role="region"
              aria-labelledby={`faq-q-${i}`}
              aria-hidden={!isOpen}
            >
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}