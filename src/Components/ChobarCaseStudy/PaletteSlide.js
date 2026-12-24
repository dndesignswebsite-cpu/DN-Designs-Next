'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/Components/ChobarCaseStudy/motion';

const COLOURS = [
  { bg: '#F3EDD9', shadow: 'inset 0 0 0 1px var(--ochre)', what: 'Sky', name: 'Legacy Beige' },
  { bg: 'var(--ochre)', what: 'Wheat', name: 'Warm Ochre' },
  { bg: 'var(--teal)', color: '#fff', what: 'Kurta', name: 'Deep Teal' },
  { bg: 'var(--clay)', color: '#fff', what: 'Salwar', name: 'Earth Clay' },
  { bg: '#010101', color: '#fff', what: 'Ink', name: 'Charcoal' },
];

// The five colours slide once to the left and right when the palette scrolls into view, then stay still.
export default function PaletteSlide() {
  const { off } = useMotion();
  const offRef = useRef(off);
  offRef.current = off;

  const ref = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.45) {
          if (!offRef.current) setRun(true);
        } else if (!e.isIntersecting) setRun(false);
      },
      { threshold: [0, 0.45] }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (off) setRun(false);
  }, [off]);

  return (
    <ul ref={ref} className={`pal ${run ? 'run' : ''}`.trim()}>
      {COLOURS.map((c) => (
        <li
          key={c.name}
          style={{ background: c.bg, ...(c.color ? { color: c.color } : {}), ...(c.shadow ? { boxShadow: c.shadow } : {}) }}
        >
          {c.what}
          <br />
          {c.name}
        </li>
      ))}
    </ul>
  );
}
