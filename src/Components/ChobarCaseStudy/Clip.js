'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/Components/ChobarCaseStudy/motion';

// A photo that turns into a short silent video when it is close to the screen.
//   name  = video file (public/vid/chobar/<name>.mp4), or names={{ d: 'dawn', m: 'tall' }} for desktop / mobile
//   walk  = play once (no loop); the parent decides when to play it (used in the drawing section)
//   source= optional <source media srcSet> for a phone crop
//   img   = props of the poster <img> (src, width, height, alt, className, style, loading, fetchPriority)
// The video is only loaded when you are within ~900px of it, plays only while on screen,
// and stops when the pause button is pressed.
export default function Clip({ name, names, walk = false, source, img }) {
  const { off } = useMotion();
  const offRef = useRef(off);
  offRef.current = off;

  const imgRef = useRef(null);
  const vidRef = useRef(null);
  const seen = useRef(false);
  const [near, setNear] = useState(false);
  const [file, setFile] = useState(null);
  const [poster, setPoster] = useState(undefined);
  const [ready, setReady] = useState(false);

  // 1. am I close to the screen?
  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 2. close and motion is on -> pick the file and start loading the video
  useEffect(() => {
    if (!near || off || file) return;
    let n = name;
    if (!n && names) {
      const mobile = window.matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches;
      n = mobile ? names.m : names.d;
    }
    if (!n) return;
    setPoster(imgRef.current ? imgRef.current.currentSrc || imgRef.current.src : undefined);
    setFile(n);
  }, [near, off, file, name, names]);

  // 3. looping clips: play only while visible and motion is on
  useEffect(() => {
    const v = vidRef.current;
    if (!ready || !v || walk) return;
    const io = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        if (e.isIntersecting && !offRef.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ready, walk]);

  // 4. pause button
  useEffect(() => {
    const v = vidRef.current;
    if (!ready || !v) return;
    if (off) v.pause();
    else if (!walk && seen.current) v.play().catch(() => {});
  }, [off, ready, walk]);

  const { style, ...imgRest } = img;

  return (
    <>
      {!ready &&
        (source ? (
          <picture>
            <source media={source.media} srcSet={source.srcSet} />
            <img ref={imgRef} style={style} {...imgRest} />
          </picture>
        ) : (
          <img ref={imgRef} style={style} {...imgRest} />
        ))}
      {file && (
        <video
          ref={vidRef}
          className={img.className}
          style={ready ? style : { display: 'none' }}
          width={img.width}
          height={img.height}
          poster={poster}
          src={`${file}`}
          muted
          playsInline
          preload="auto"
          loop={!walk}
          role="img"
          aria-label={img.alt}
          onLoadedData={() => setReady(true)}
        />
      )}
    </>
  );
}
