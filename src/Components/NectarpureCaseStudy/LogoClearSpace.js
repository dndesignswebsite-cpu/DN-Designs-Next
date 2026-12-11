'use client';

import useMediaQuery from '@/Components/NectarpureCaseStudy/useMediaQuery';

const CAPTION = 'x = the height of the PURE block. Nothing enters the dashed area.';

// Logo clear-space diagram. On mobile the SVG is cropped and the small text moves below it.
export default function LogoClearSpace() {
  const mobile = useMediaQuery('(max-width:700px)');

  return (
    <>
      <svg
        className="rules"
        viewBox={mobile ? '222 58 596 264' : '0 0 1040 380'}
        role="img"
        aria-label="Nectarpure logo with its clear space marked: one PURE-block height on every side"
      >
        <rect x="235" y="70" width="570" height="240" fill="none" stroke="#9AA0A8" strokeDasharray="5 5" strokeWidth="1" />
        <rect x="325.75" y="160.75" width="236" height="58.5" fill="none" stroke="#3B485A" strokeWidth="3.5" />
        <text x="443" y="203" textAnchor="middle" className="lw">NECTAR</text>
        <rect x="561" y="159" width="154" height="62" fill="#3B485A" />
        <text x="638" y="203" textAnchor="middle" className="lb">PURE</text>
        <g stroke="#111" strokeWidth="1">
          <line x1="245" y1="190" x2="315" y2="190" />
          <line x1="725" y1="190" x2="795" y2="190" />
          <line x1="520" y1="80" x2="520" y2="150" />
          <line x1="520" y1="230" x2="520" y2="300" />
        </g>
        <g className="xm">
          <text x="280" y="182" textAnchor="middle">x</text>
          <text x="760" y="182" textAnchor="middle">x</text>
          <text x="532" y="120">x</text>
          <text x="532" y="270">x</text>
        </g>
        <text x="235" y="345" className="cd">{CAPTION}</text>
      </svg>
      <p className="rcap">{CAPTION}</p>
    </>
  );
}
