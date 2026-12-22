'use client';

const SHOTS = [
  { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-beam.webp', alt: 'A Pomegranate Ginger can on a black plinth under a red beam with ribbons' },
  { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-reeded.webp', alt: 'A Pomegranate Ginger can beside reeded glass in warm light' },
  { src: 'https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-handrim.webp', alt: 'A rim-lit hand raising a Lychee Rose can' },
];

// Studio frames in a masonry. A soft light follows the cursor; click opens the lightbox (handled by NeuzenShell).
export default function Gallery() {
  const glow = (e) => {
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--lx', `${e.clientX - r.left}px`);
    b.style.setProperty('--ly', `${e.clientY - r.top}px`);
  };

  return (
    <div className="gallery" id="gallery">
      {SHOTS.map((s) => (
        <button key={s.src} type="button" className="rv" data-src={s.src} onPointerMove={glow}>
          <img src={s.src} alt={s.alt} loading="lazy" />
        </button>
      ))}
    </div>
  );
}
