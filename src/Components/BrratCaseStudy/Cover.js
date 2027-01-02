'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { IMG } from './assets';

// Each line: back word 1, back word 2, front word, flavour colour
const LINES = [
  ['Sip', 'The', 'Chaos.', '#73d2f0'],
  ['Stay', 'A', 'BRRAT.', '#ee1f86'],
  ['No', 'Off', 'Switch.', '#fab70b'],
  ['Zero', 'Chill', 'Given.', '#dc1c2c'],
];

// Full-screen cover: words swap every 2.4 s and drift apart on scroll.
export default function Cover() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = ref.current;
    const q = (s) => root.querySelector(s);
    const words = [q('.w1'), q('.w2'), q('.w3')];
    const dots = [...root.querySelectorAll('.cov-dots i')];
    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };
    let i = 0;

    const show = (n) => {
      words.forEach((el, k) =>
        later(() => {
          el.classList.add('out');
          later(() => {
            el.textContent = LINES[n][k];
            el.classList.remove('out');
            el.classList.add('in');
            void el.offsetWidth;
            el.classList.remove('in');
            el.classList.add('gl');
            later(() => el.classList.remove('gl'), 300);
          }, 260);
        }, k * 90),
      );
      root.style.setProperty('--cc', LINES[n][3]);
      dots.forEach((d, k) => d.classList.toggle('on', k === n));
    };
    const cycle = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      i = (i + 1) % LINES.length;
      show(i);
    }, 2400);

    const bg = q('.cov-bg'),
      cut = q('.cov-cut'),
      back = q('.cov-back'),
      front = q('.cov-front');
    const onScroll = () => {
      const r = Math.min(window.scrollY, window.innerHeight) / window.innerHeight;
      bg.style.transform = `scale(${1 + r * 0.08}) translateY(${r * 4}%)`;
      cut.style.transform = `scale(${1 + r * 0.16}) translateY(${r * 2}%)`;
      back.style.transform = `translateY(${r * -30}%)`;
      front.style.transform = `translateY(${r * 25}%)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      clearInterval(cycle);
      timers.forEach(clearTimeout);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="cov" aria-label="BRRAT case study cover">
      <img
        className="cov-bg"
        src={IMG.coverBg}
        alt="A tattooed, septum-pierced misfit in a shredded black mesh tee hangs one-handed from a rusty bar and gulps a Watermelon BRRAT can, the drink spilling down his chin, in stage smoke at night"
      />
      <div className="cov-back" aria-hidden="true">
        <span className="w w1">Sip</span>
        <span className="w w2">The</span>
      </div>
      <img className="cov-cut" src={IMG.coverCut} alt="" aria-hidden="true" />
      <div className="cov-front" aria-hidden="true">
        <span className="w w3">Chaos.</span>
      </div>
      <div className="cov-bar">
        <div className="wrap">
          <div>
            <h1 className="cov-k">BRRAT · Energy drink branding &amp; packaging design case study</h1>
            <p className="cov-p">
              An energy drink brand for the misfits who were never cast in the ad. Named, drawn, canned and launched by DN Designs, end to
              end.
            </p>
          </div>
          <div className="cov-tags">
            <span>Branding</span>
            <span>Strategy</span>
            <span>Naming</span>
            <span>Identity</span>
            <span>Packaging</span>
            <span>Campaign</span>
            <span>Social</span>
          </div>
        </div>
      </div>
      <div className="cov-dots" aria-hidden="true">
        <i className="on"></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
    </section>
  );
}
