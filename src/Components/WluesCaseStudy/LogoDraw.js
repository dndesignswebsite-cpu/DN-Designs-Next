'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { clamp, mix, prefersStill, progress, isNear, onScroll } from './utils';
import { LOGO_FRAMES } from './data';

// The logo draws itself as you scroll (60 frames).
export default function LogoDraw() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const ctx = root.querySelector('canvas').getContext('2d');
    const steps = [...root.querySelector('ol').children];
    const still = prefersStill();
    const total = LOGO_FRAMES.length;
    const frames = [];
    let shown = -1;

    const paint = (i) => {
      // Fall back to the nearest frame that has arrived
      while (i > 0 && !(frames[i] && frames[i].complete && frames[i].naturalWidth)) i--;
      const f = frames[i];
      if (i === shown || !f || !f.complete || !f.naturalWidth) return;
      shown = i;
      ctx.clearRect(0, 0, 760, 760);
      ctx.drawImage(f, -57, -57, 874, 874);
    };
    const update = () => {
      if (still || !isNear(root)) return;
      const q = clamp(progress(root) / 0.9);
      paint(Math.round(mix(3, total - 1, q)));
      const s = q < 0.22 ? 0 : q < 0.54 ? 1 : q < 0.76 ? 2 : 3;
      steps.forEach((li, i) => li.classList.toggle('on', i === s));
    };

    // Frames load when the reader gets close; touch screens use every other one
    const skip = window.matchMedia('(pointer: coarse)').matches ? 2 : 1;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      for (let i = total - 1; i >= 0; i -= skip) {
        frames[i] = new Image();
        frames[i].onload = () => (still ? i === total - 1 && paint(i) : update());
        frames[i].src = LOGO_FRAMES[i];
      }
    }, { rootMargin: '200% 0px' });
    io.observe(root);
    const stop = onScroll(update);
    return () => {
      io.disconnect();
      stop();
      frames.forEach((f) => { if (f) f.onload = null; });
    };
  }, []);

  return (
    <section ref={ref} className="logo pin" id="logo">
  <div className="stage">
    <canvas id="draw" width="760" height="760" role="img" aria-label="The Wlue's logo drawing itself, from one line to the full emblem"></canvas>
    <div>
      <h2>Logo design for winners</h2>
      <ol id="steps">
        <li><h3>The W</h3><p>W stands for winners. We wanted a logo people would wear, not just read. So it is wide, slanted and heavy, like the emblem on a hero&apos;s chest.</p></li>
        <li><h3>The star</h3><p>Winning needed a sign nobody has to explain. So the last stroke takes off and lands as a star.</p></li>
        <li><h3>The script</h3><p>A heavy emblem can feel cold. So the name is written by hand, like a champion&apos;s autograph.</p></li>
        <li><h3>The sunburst</h3><p>A crowded shelf rewards movement. So rays push out from behind the W, as if it has just arrived.</p></li>
      </ol>
    </div>
  </div>
    </section>
  );
}
