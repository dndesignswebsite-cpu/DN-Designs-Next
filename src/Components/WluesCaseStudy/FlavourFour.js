'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';

const TONES = [['Orange', '#f07a1f'], ['Purple', '#7a3fa0'], ['Teal', '#0f8f8c'], ['Pink', '#e2558b'], ['Brown', '#8a4b2a'], ['Sky', '#3f9bdc']];
const IDEAS = [['Mango chilli', 0], ['Blackcurrant', 1], ['Minty lime', 2], ['Beetroot feta', 3], ['Choco sea salt', 4], ['Blue raspberry', 5], ['Tangy tamarind', 4], ['Pink pepper', 3]];

// Name your own flavour and pick a pack colour.
export default function FlavourFour() {
  const ref = useRef(null);
  const idea = useRef(0);

  const fit = () => {
    const root = ref.current;
    const nameEl = root.querySelector('.blank span'), blank = root.querySelector('.blank');
    nameEl.textContent = root.querySelector('#nameIn').value.trim() || 'Your flavour';
    nameEl.style.fontSize = '9cqw';
    const room = blank.clientWidth * 0.64, need = nameEl.scrollWidth;
    if (need > room) nameEl.style.fontSize = (9 * room) / need + 'cqw';
  };
  const tone = (c) => ref.current.style.setProperty('--c', c);
  const pop = () => {
    const blank = ref.current.querySelector('.blank');
    blank.classList.remove('pop');
    void blank.offsetWidth;
    blank.classList.add('pop');
  };
  const shuffle = () => {
    idea.current = (idea.current + 1 + Math.floor(Math.random() * (IDEAS.length - 1))) % IDEAS.length;
    const [name, t] = IDEAS[idea.current];
    ref.current.querySelector('#nameIn').value = name;
    ref.current.querySelector('#tone' + t).checked = true;
    tone(TONES[t][1]);
    fit();
    pop();
  };

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => alive && fit());
    window.addEventListener('resize', fit);
    fit();
    return () => {
      alive = false;
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <section ref={ref} className="four">
  <div className="mix">
    <div className="blank" id="blank"><i></i><img src={IMG.packBlank} alt="" /><span className="brand" id="mixName">Mango chilli</span></div>
  </div>
  <div className="ctrl">
    <h2>Now make flavour four</h2>
    <p className="lead">We planned for the flavours that don&apos;t exist yet. The emblem, the big &quot;Makhana&quot; and the icons never move. Only the colour and the name change, so the packaging can grow with the range, without a redesign. Try it.</p>
    <label htmlFor="nameIn">Name your flavour</label>
    <input id="nameIn" type="text" maxLength={18} defaultValue="Mango chilli" autoComplete="off" onInput={fit} />
        <fieldset onChange={(e) => { tone(e.target.value); pop(); }}>
          <legend>Pick a pack colour</legend>
          {TONES.map(([name, c], i) => (
            <label key={c} style={{ '--t': c }}>
              <input type="radio" name="tone" id={`tone${i}`} value={c} aria-label={name} defaultChecked={i === 0} />
              <i />
            </label>
          ))}
        </fieldset>
        <button className="go" type="button" onClick={shuffle}>Surprise me</button>
        <p className="small">These are play flavours, not products Wlue&apos;s sells.</p>
      </div>
    </section>
  );
}
