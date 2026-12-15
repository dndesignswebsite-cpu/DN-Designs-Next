'use client';

import { useState } from 'react';

// Smooth accordion: only one answer open at a time.
// Click an open question again to close it.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(null); // index of the open item, null = all closed

  return (
    <div className="brfaq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`brfaq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="brfaq-q"
              aria-expanded={isOpen}
              aria-controls={`brfaq-a-${i}`}
              id={`brfaq-q-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.q}</span>
              <span className="brfaq-ic" aria-hidden="true" />
            </button>
            <div
              id={`brfaq-a-${i}`}
              className="brfaq-a"
              role="region"
              aria-labelledby={`brfaq-q-${i}`}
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
