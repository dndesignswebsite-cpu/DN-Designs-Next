'use client';

import { useEffect, useState } from 'react';

// Teal "crown" band. It sits in the normal flow right under the website header
// and sticks to the top of the screen once you scroll past it.
// The right side shows the current chapter: it reads every [data-ch] element on the page.
export default function CrownBar({ brand = 'DN Designs', first = 'Miatra' }) {
  const [label, setLabel] = useState(first);

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-ch]')];

    const update = () => {
      const y = window.innerHeight * 0.4;
      let current = sections[0];
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= y) current = s;
      }
      if (current) setLabel(current.dataset.ch);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="crown" aria-hidden="true">
      <div className='container d-flex justify-content-between'>
      <b>{brand}</b>
      <span>{label}</span>
      </div>
    </div>
  );
}
