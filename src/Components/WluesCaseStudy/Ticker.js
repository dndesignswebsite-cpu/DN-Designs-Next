'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { prefersStill, frameLoop } from './utils';

const WORDS = ['Pop', 'm1', 'Crunch', 'chilli', 'Win', 'cup', 'Repeat', 'jalapeno'];

export default function Ticker() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const box = ref.current;
    const track = box.firstElementChild;
    let tx = 0;
    return frameLoop(box, (dt) => {
      const one = track.scrollWidth / 4;
      tx = (tx + dt * 90) % one;
      track.style.transform = `translateX(${-tx - ((window.scrollY * 0.25) % one)}px)`;
    });
  }, []);

  return (
    <div ref={ref} className="ticker brand" aria-hidden="true">
      <div>
        {[0, 1, 2, 3].map((n) =>
          WORDS.map((w, i) =>
            i % 2 ? <img key={`${n}-${i}`} src={IMG[w]} alt="" /> : <span key={`${n}-${i}`}>{w}</span>
          )
        )}
      </div>
    </div>
  );
}
