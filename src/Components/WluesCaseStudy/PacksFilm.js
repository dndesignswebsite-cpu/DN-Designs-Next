'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { prefersStill } from './utils';

// Plays once when in view, then rests on its last shot.
export default function PacksFilm() {
  const ref = useRef(null);

  useEffect(() => {
    const film = ref.current;
    if (prefersStill()) {
      film.controls = true;
      return;
    }
    const io = new IntersectionObserver((es) => {
      if (film.ended) return;
      if (!es[es.length - 1].isIntersecting) return film.pause();
      // iPhone Low Power Mode blocks autoplay: show the last shot instead
      film.play().catch((e) => {
        if (e.name === 'NotAllowedError') film.poster = IMG.packsLastShotPhoto;
      });
    }, { threshold: 0.45 });
    io.observe(film);
    return () => io.disconnect();
  }, []);

  return (
<video ref={ref} className="full" src={IMG.packsBurstWhiteVideo} poster={IMG.packsFirstShotPhoto} muted playsInline preload="auto" aria-label="Wlue's packs in all three flavours bursting toward the camera"></video>
  );
}
