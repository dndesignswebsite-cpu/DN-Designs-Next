'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { wakeOnTouch } from './utils';

// Hover / tap a card to open it. The round "Open" badge follows the mouse.
export default function FlavourCards() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const badge = root.querySelector('.badge');
    const cards = [...root.querySelectorAll('.card')];
    const offs = cards.map((card) => {
      const label = () => { badge.textContent = card.getAttribute('aria-pressed') === 'true' ? 'Close' : 'Open'; };
      const move = (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ty', (x - 0.5) * 34 + 'deg');
        card.style.setProperty('--tx', (0.5 - y) * 24 + 'deg');
        badge.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
        badge.classList.add('on');
        label();
      };
      const leave = () => {
        card.style.setProperty('--ty', '0deg');
        card.style.setProperty('--tx', '0deg');
        badge.classList.remove('on');
      };
      const click = (e) => {
        const r = card.getBoundingClientRect();
        if (e.detail) {
          card.style.setProperty('--px', e.clientX - r.left + 'px');
          card.style.setProperty('--py', e.clientY - r.top + 'px');
        }
        card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true');
        label();
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      card.addEventListener('click', click);
      return () => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
        card.removeEventListener('click', click);
      };
    });
    const stopWake = wakeOnTouch(cards);
    return () => {
      offs.forEach((off) => off());
      stopWake();
    };
  }, []);

  return (
    <section ref={ref} className="packs">
  <div className="band split">
    <h2><span>Snack packaging,</span> <span>no wallflowers</span></h2>
    <p className="lead">Wlue&apos;s makhana comes in peri peri, cream and onion, and cheesy jalapeno. The risk with any range is packs nobody can tell apart. So each flavour owns one colour from seal to seal, and you can find yours before you read a word. Go ahead, open one.</p>
  </div>
  <div className="cards" id="cards">
  <button className="card" type="button" aria-pressed="false" aria-label="Peri peri: show the red pack with chillies, garlic and lemon" style={{ '--c': '#e82625', '--d': '#b81516' }}>
    <span className="wall brand" aria-hidden="true"><i style={{ '--i': '0' }}>Peri peri</i><i style={{ '--i': '1' }}>Peri peri</i><i style={{ '--i': '2' }}>Peri peri</i><i style={{ '--i': '3' }}>Peri peri</i><i style={{ '--i': '4' }}>Peri peri</i><i style={{ '--i': '5' }}>Peri peri</i><i style={{ '--i': '6' }}>Peri peri</i></span>
    <img className="p" src={IMG.periPeriMakhanaPackaging} alt="" />
    <img className="x" src={IMG.chilli} alt="" style={{ '--dx': '-150%', '--dy': '-115%', '--rot': '-18deg' }} /><img className="x" src={IMG.lemon} alt="" style={{ '--dx': '140%', '--dy': '-70%', '--rot': '16deg' }} /><img className="x" src={IMG.m1} alt="" style={{ '--dx': '-150%', '--dy': '150%', '--rot': '30deg' }} /><img className="x" src={IMG.chilli} alt="" style={{ '--dx': '145%', '--dy': '155%', '--rot': '-24deg' }} />
    <img className="photo" src={IMG.periPhoto} alt="Peri peri makhana with chillies, garlic and lemon" loading="lazy" />
    <span className="tag">Peri peri</span>
  </button>
  <button className="card" type="button" aria-pressed="false" aria-label="Cream & onion: show the green pack with onion rings and cream" style={{ '--c': '#95ba3d', '--d': '#76982a' }}>
    <span className="wall brand" aria-hidden="true"><i style={{ '--i': '0' }}>Cream onion</i><i style={{ '--i': '1' }}>Cream onion</i><i style={{ '--i': '2' }}>Cream onion</i><i style={{ '--i': '3' }}>Cream onion</i><i style={{ '--i': '4' }}>Cream onion</i><i style={{ '--i': '5' }}>Cream onion</i><i style={{ '--i': '6' }}>Cream onion</i></span>
    <img className="p" src={IMG.creamOnionMakhanaPackaging} alt="" />
    <img className="x" src={IMG.onion} alt="" style={{ '--dx': '-150%', '--dy': '-115%', '--rot': '-18deg' }} /><img className="x" src={IMG.m2} alt="" style={{ '--dx': '140%', '--dy': '-70%', '--rot': '16deg' }} /><img className="x" src={IMG.onion} alt="" style={{ '--dx': '-150%', '--dy': '150%', '--rot': '30deg' }} /><img className="x" src={IMG.m4} alt="" style={{ '--dx': '145%', '--dy': '155%', '--rot': '-24deg' }} />
    <img className="photo" src={IMG.creamPhoto} alt="Cream and onion makhana with onion rings and cream" loading="lazy" />
    <span className="tag">Cream & onion</span>
  </button>
  <button className="card" type="button" aria-pressed="false" aria-label="Cheesy jalapeno: show the yellow pack with cheese and jalapenos" style={{ '--c': '#ffcb04', '--d': '#e8a900' }}>
    <span className="wall brand" aria-hidden="true"><i style={{ '--i': '0' }}>Cheesy hot</i><i style={{ '--i': '1' }}>Cheesy hot</i><i style={{ '--i': '2' }}>Cheesy hot</i><i style={{ '--i': '3' }}>Cheesy hot</i><i style={{ '--i': '4' }}>Cheesy hot</i><i style={{ '--i': '5' }}>Cheesy hot</i><i style={{ '--i': '6' }}>Cheesy hot</i></span>
    <img className="p" src={IMG.cheesyJalapenoMakhanaPackaging} alt="" />
    <img className="x" src={IMG.cheese} alt="" style={{ '--dx': '-150%', '--dy': '-115%', '--rot': '-18deg' }} /><img className="x" src={IMG.jalapeno} alt="" style={{ '--dx': '140%', '--dy': '-70%', '--rot': '16deg' }} /><img className="x" src={IMG.m3} alt="" style={{ '--dx': '-150%', '--dy': '150%', '--rot': '30deg' }} /><img className="x" src={IMG.jalapeno} alt="" style={{ '--dx': '145%', '--dy': '155%', '--rot': '-24deg' }} />
    <img className="photo" src={IMG.cheesyPhoto} alt="Cheesy jalapeno makhana with cheese and jalapenos" loading="lazy" />
    <span className="tag">Cheesy jalapeno</span>
  </button>
  </div>
  <div className="badge brand" id="badge" aria-hidden="true">Open</div>
    </section>
  );
}
