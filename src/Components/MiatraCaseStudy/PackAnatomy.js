'use client';

import { useState } from 'react';
import useMediaQuery from '@/Components/MiatraCaseStudy/useMediaQuery';

// [number, name, description, x, y (pixels on can-pp.webp), side of the legend]
const PARTS = [
  ['01', 'Lotus crown border', 'Heritage first, on every flavour', 130, 110, 'l'],
  ['02', 'Lotus mark', 'Five petals, a double outline', 280, 280, 'l'],
  ['03', 'Wordmark', 'Soft serif, always lowercase', 160, 375, 'l'],
  ['04', 'Arch panel', 'Frames the brand like a doorway', 115, 450, 'l'],
  ['05', 'Product name', 'Says what it is inside the arch', 160, 570, 'l'],
  ['06', 'Gold keylines', 'A line, never a fill', 448, 500, 'r'],
  ['07', 'Flavour title', 'Changes per flavour', 390, 770, 'r'],
  ['08', 'Madhubani flavour art', 'Drawn ingredient, in line fills', 490, 740, 'r'],
  ['09', 'Taste line', 'Three words, one rhythm', 420, 1060, 'r'],
  ['10', 'Net quantity', 'Quiet, at the base', 370, 1120, 'r'],
];

// Can image sits at (404,30) in the SVG, size 233 x 540. Markers are given in image pixels (560 x 1298).
const toSvg = (x, y) => [404 + (x * 233) / 560, 30 + (y * 540) / 1298];

// Build positions once: legend rows start at y=118 and step 82 on each side.
const rowY = { l: 118, r: 118 };
const ITEMS = PARTS.map(([n, name, desc, x, y, side]) => {
  const [X, Y] = toSvg(x, y);
  const left = side === 'l';
  const lx = left ? 330 : 710;
  const ty = rowY[side];
  rowY[side] += 82;
  return { n, name, desc, X, Y, left, lx, ty, ex: left ? lx + 12 : lx - 12 };
});

// The real can photo with numbered markers. Hover a name to light up its marker.
export default function PackAnatomy({ image = 'https://dndesigns.co.in/uploads/pages/miatra-case-studycan-pp.webp' }) {
  const [active, setActive] = useState(null);
  const mobile = useMediaQuery('(max-width:760px)');

  return (
    <>
      <svg
        className={`anat ${active ? 'hov' : ''}`}
        viewBox={mobile ? '380 30 280 540' : '0 0 1040 600'}
        role="img"
        aria-label="The Miatra Peri Peri can with its real label with each part of the label numbered and named"
      >
        <image href={image} x="404" y="30" width="233" height="540" preserveAspectRatio="xMidYMid meet" />
        <g>
          {ITEMS.map((p) => (
            <g key={`m${p.n}`} className={`mg ${active === p.n ? 'hi' : ''}`}>
              <path d={`M${p.ex} ${p.ty - 5}L${p.X} ${p.Y}`} stroke="#B8913F" strokeWidth="1" fill="none" />
              <circle cx={p.X} cy={p.Y} r="4.5" fill="#FBF7F0" stroke="#1B2E2D" strokeWidth="1.4" />
            </g>
          ))}
          {ITEMS.map((p) => (
            <g
              key={`l${p.n}`}
              className={`lg ${active === p.n ? 'hi' : ''}`}
              onMouseEnter={() => setActive(p.n)}
              onMouseLeave={() => setActive(null)}
            >
              <text x={p.lx} y={p.ty} className="lt" textAnchor={p.left ? 'end' : 'start'}>
                <tspan className="nn">{p.n}</tspan>  {p.name}
              </text>
              <text x={p.lx} y={p.ty + 20} className="ld" textAnchor={p.left ? 'end' : 'start'}>
                {p.desc}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* shown on mobile only (CSS) */}
      <ol className="anl">
        {ITEMS.map((p) => (
          <li key={p.n}>
            <span>{p.n}</span>
            {p.name}
            <em>{p.desc}</em>
          </li>
        ))}
      </ol>

      <p className="cap">Hover a name to find it on the can. Only 07, 08 and the body colour change per flavour.</p>
    </>
  );
}
