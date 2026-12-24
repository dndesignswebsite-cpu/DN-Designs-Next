'use client';

import { useState } from 'react';

// Smooth accordion: only one answer open at a time (the first one starts open).
// Click an open question again to close it.
export default function FaqAccordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen); // index of the open item, null = all closed

  return (
    <div className="chfaq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`chfaq-item ${isOpen ? 'open' : ''}`}>
            <h3>
              <button
                type="button"
                className="chfaq-q"
                aria-expanded={isOpen}
                aria-controls={`chfaq-a-${i}`}
                id={`chfaq-q-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.q}</span>
                <span className="chfaq-ic" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`chfaq-a-${i}`}
              className="chfaq-a"
              role="region"
              aria-labelledby={`chfaq-q-${i}`}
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
