// Hidden SVG symbols (lotus + arch) reused all over the page with <use href="#mtLotus" /> / <use href="#mtArch" />.
// Server component, no 'use client' needed.

const PETAL_A = 'M50 70C37 54 38 28 50 8C62 28 63 54 50 70Z';
const PETAL_B = 'M50 70C40 58 41 42 50 28C59 42 60 58 50 70Z';

function Petals() {
  return (
    <>
      <path d={PETAL_A} />
      <path d={PETAL_A} transform="rotate(-36 50 70)" />
      <path d={PETAL_A} transform="rotate(36 50 70)" />
      <path d={PETAL_B} transform="rotate(-70 50 70)" />
      <path d={PETAL_B} transform="rotate(70 50 70)" />
      <path d="M24 72Q50 86 76 72" />
    </>
  );
}

export default function MiatraDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {/* Madhubani lotus: double outline made of a thick stroke under a thin ground-coloured stroke */}
        <symbol id="mtLotus" viewBox="0 0 100 84">
          <g fill="none" strokeLinejoin="round">
            <g stroke="currentColor" strokeWidth="5">
              <Petals />
            </g>
            <g style={{ stroke: 'var(--g,#F6F0E6)' }} strokeWidth="1.6">
              <Petals />
            </g>
            <g stroke="currentColor" strokeWidth="1.2">
              <path d="M45 30H55M44 38H56M43.5 46H56.5M44 54H56M46 62H54" />
            </g>
          </g>
        </symbol>
        <symbol id="mtArch" viewBox="0 0 26 30">
          <path
            d="M2 29V11Q2 8 5 7.6Q10 7 12 2.5L13 1L14 2.5Q16 7 21 7.6Q24 8 24 11V29Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <use href="#mtLotus" x="6.5" y="12" width="13" height="11" />
        </symbol>
      </defs>
    </svg>
  );
}
