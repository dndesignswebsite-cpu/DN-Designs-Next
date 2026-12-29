'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect } from 'react';
import { prefersStill } from './utils';

// Adds .js / .calm / .mouse on the page wrapper, which the CSS uses.
export default function PageFlags() {
  useEffect(() => {
    const root = document.querySelector('.wlues');
    if (!root) return;
    root.classList.add(prefersStill() ? 'calm' : 'js');
    if (window.matchMedia('(hover: hover)').matches) root.classList.add('mouse');
  }, []);
  return <div className="ruler" aria-hidden="true" />;
}
