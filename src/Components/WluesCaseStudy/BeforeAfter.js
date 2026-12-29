'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp } from './utils';

export default function BeforeAfter() {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    const input = box.querySelector('input');
    const wipe = () => box.style.setProperty('--x', input.value + '%');
    // On touch, drag anywhere on the picture
    const slide = (e) => {
      if (e.pointerType === 'mouse') return;
      const r = box.getBoundingClientRect();
      input.value = clamp(((e.clientX - r.left) / r.width) * 100, 6, 94);
      wipe();
    };
    input.addEventListener('input', wipe);
    box.addEventListener('pointerdown', slide);
    box.addEventListener('pointermove', slide);
    wipe();
    return () => {
      input.removeEventListener('input', wipe);
      box.removeEventListener('pointerdown', slide);
      box.removeEventListener('pointermove', slide);
    };
  }, []);

  return (
    <div ref={ref} className="wipe">
    <img src={IMG.plainMakhanaBeforeBrandingPhoto} alt="Plain makhana in a steel bowl beside a newspaper and reading glasses, in grey light" />
    <img className="new" src={IMG.makhanaAfterBrandingPhoto} alt="The same table in bright red and blue, with a yellow bowl, blue sunglasses and a red Wlue's pack" />
    <input id="wiper" type="range" min="6" max="94" defaultValue="32" aria-label="Compare makhana before and after Wlue's" />
    <svg className="grip" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="35" fill="#ffcb04" stroke="#0f5395" strokeWidth="6"/><path d="M29 26 17 38l12 12M47 26l12 12-12 12" fill="none" stroke="#0f5395" strokeWidth="6"/></svg>
    <b>Makhana before</b><b>Makhana by Wlue&apos;s</b>
    </div>
  );
}
