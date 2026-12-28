'use client';

import { useEffect, useRef } from 'react';

const SCROLL_KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];

// Makes the hero fit in the space below the website navbar, whatever its height.
function fitBelowNavbar(hero) {
  hero.style.height = '';
  hero.style.borderTop = '';

  // navbar that takes its own space above the hero
  const above = Math.round(hero.getBoundingClientRect().top + window.scrollY);
  if (above > 0) {
    hero.style.height = `calc(100svh - ${above}px)`;
    return;
  }

  // fixed navbar that lies on top of the hero
  let el = document.elementFromPoint(window.innerWidth / 2, 2);
  if (!el || el.closest('.fluke-cs')) return;
  for (; el && el !== document.body; el = el.parentElement) {
    const position = window.getComputedStyle(el).position;
    if (position !== 'fixed' && position !== 'sticky') continue;
    const { bottom } = el.getBoundingClientRect();
    if (bottom < window.innerHeight * 0.4) hero.style.borderTop = `${Math.round(bottom)}px solid #fff`;
    return;
  }
}

// Only the case study and the scrollbar space are styled here. The website navbar is not touched.
const PAGE_CSS = `
.fluke-cs { isolation: isolate; }
/* no empty scrollbar space while the shot plays, so the hero fills the full width */
html.fluke-hold { scrollbar-gutter: auto !important; overflow: hidden !important; }
`;

// Keeps the page on the hero until the whole shot has played.
function useHeroLock(ref) {
  useEffect(() => {
    const hero = ref.current;
    const html = document.documentElement;
    const body = document.body;
    let holding = false;
    let sawLock = false;

    // stay at the very top of the page, so the website navbar is in view
    const pin = () => {
      if (holding && window.scrollY > 1) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const block = (e) => {
      if (!holding) return;
      if (e.type === 'keydown' && (!SCROLL_KEYS.includes(e.key) || e.target.closest?.('button'))) return;
      if (e.cancelable) e.preventDefault();
    };
    const hold = () => {
      holding = true;
      html.classList.add('fluke-hold');
      hero.setAttribute('data-lenis-prevent', ''); // tells a Lenis smooth scroll to stay out
      pin();
    };
    const release = () => {
      holding = false;
      html.classList.remove('fluke-hold');
      hero.removeAttribute('data-lenis-prevent');
    };
    // let go as soon as the shot has played
    const check = () => {
      if (body.classList.contains('locked')) {
        sawLock = true;
        if (!holding) hold();
      } else if (holding && sawLock) {
        release();
      }
    };
    const options = { passive: false, capture: true };
    const events = ['wheel', 'touchmove', 'keydown'];
    events.forEach((type) => window.addEventListener(type, block, options));
    window.addEventListener('scroll', pin, { passive: true });
    const observer = new MutationObserver(check);
    observer.observe(body, { attributes: true, attributeFilter: ['class'] });

    // measure again shortly after, in case the navbar loads late
    const fit = () => fitBelowNavbar(hero);
    const fitTimers = [0, 400, 1500].map((ms) => window.setTimeout(fit, ms));
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return; // phone address bar, not a real resize
      width = window.innerWidth;
      fit();
    };
    window.addEventListener('resize', onResize);

    hold();
    check();
    // if the animation never starts, do not trap the visitor
    const safety = window.setTimeout(() => { if (!sawLock) release(); }, 8000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
      events.forEach((type) => window.removeEventListener(type, block, options));
      window.removeEventListener('scroll', pin);
      window.removeEventListener('resize', onResize);
      fitTimers.forEach((id) => window.clearTimeout(id));
      release();
    };
  }, [ref]);
}

export default function Hero() {
  const ref = useRef(null);
  useHeroLock(ref);

  return (
    <section ref={ref} className="hero" id="hero" aria-label="Fluke. Not luck. Locked in.">
      <style>{PAGE_CSS}</style>
      <canvas id="stage" aria-label="A cue strikes a red snooker ball; the ball knocks three black blocks into the FLUKE logo" />
      <div className="top">
        <span>DN Designs · Branding Case Study</span>
        <button id="skip" type="button">Skip</button>
      </div>
      <p className="intro" id="intro">
        {"In snooker, a "}
        <b>fluke</b>
        {" is a lucky shot."}
      </p>
      <div className="title" id="title">
        <h1 className="head" id="head">
          <span className="vh">
            Fluke: functional energy drink branding, can design and packaging case study by DN Designs. Not luck. Locked in.
          </span>
        </h1>
        <p className="tagline" id="tagline">A fluke happens once. Fluke happens every time.</p>
      </div>
      <div className="hint" id="hint">
        <span id="hintText">Scroll to take the shot</span>
        <i />
      </div>
      <div className="err" id="err" hidden>The 3D hero needs WebGL. Open this page in Chrome, Edge or Safari on a computer.</div>
    </section>
  );
}