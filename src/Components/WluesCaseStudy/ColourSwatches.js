'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

const COLOURS = [
  { hex: '#FFCB04', name: 'Bright yellow', job: 'Lights up the emblem', light: false },
  { hex: '#E82625', name: 'Fiery red', job: 'Turns up the heat', light: true },
  { hex: '#0F5395', name: 'Deep blue', job: 'Holds the logo together on any pack', light: true },
  { hex: '#95BA3D', name: 'Fresh green', job: 'Keeps the range feeling fresh', light: false },
];

// Click a colour to copy its hex code.
export default function ColourSwatches() {
  const [copied, setCopied] = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(''), 1400);
    } catch {}
  };

  return (
    <section className="swatch" aria-label="Brand colours">
      {COLOURS.map((c) => (
        <button
          key={c.hex}
          type="button"
          style={{ '--c': c.hex, color: c.light ? '#fff' : undefined }}
          onClick={() => copy(c.hex)}
        >
          <b>{c.name}</b>
          <em>{c.job}</em>
          <span>{copied === c.hex ? `Copied ${c.hex}` : c.hex}</span>
        </button>
      ))}
    </section>
  );
}
