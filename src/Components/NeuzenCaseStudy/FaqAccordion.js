'use client';

import { useState } from 'react';

// Smooth accordion: only one answer open at a time.
// Click an open question again to close it.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(null); // index of the open item, null = all closed

  return (
    <div className="nzfaq rv">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`nzfaq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="nzfaq-q"
              aria-expanded={isOpen}
              aria-controls={`nzfaq-a-${i}`}
              id={`nzfaq-q-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.q}</span>
              <span className="nzfaq-ic" aria-hidden="true" />
            </button>
            <div
              id={`nzfaq-a-${i}`}
              className="nzfaq-a"
              role="region"
              aria-labelledby={`nzfaq-q-${i}`}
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
