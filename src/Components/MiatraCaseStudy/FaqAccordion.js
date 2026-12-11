'use client';

import { useState } from 'react';

// Smooth accordion: only one answer open at a time.
// Click an open question again to close it.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(null); // index of the open item, null = all closed

  return (
    <div className="mtfaq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`mtfaq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="mtfaq-q"
              aria-expanded={isOpen}
              aria-controls={`mtfaq-a-${i}`}
              id={`mtfaq-q-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.q}</span>
              <span className="mtfaq-ic" aria-hidden="true" />
            </button>
            <div
              id={`mtfaq-a-${i}`}
              className="mtfaq-a"
              role="region"
              aria-labelledby={`mtfaq-q-${i}`}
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
