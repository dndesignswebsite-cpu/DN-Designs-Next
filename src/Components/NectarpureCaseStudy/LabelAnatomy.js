'use client';

import { useState } from 'react';
import useMediaQuery from '@/Components/NectarpureCaseStudy/useMediaQuery';

// n = number, (mx,my) = marker on the tub, (lx,ly) = legend text position
const PARTS = [
  { n: '01', mx: 575, my: 224, lx: 300, ly: 150, side: 'left', name: 'Logo', desc: 'Top centre, always' },
  { n: '02', mx: 401, my: 240, lx: 300, ly: 218, side: 'left', name: 'Range strip', desc: 'Vertical, names the line' },
  { n: '03', mx: 439, my: 242, lx: 300, ly: 286, side: 'left', name: 'Max badge', desc: 'Marks the stronger formula' },
  { n: '04', mx: 572, my: 300, lx: 300, ly: 354, side: 'left', name: 'Product name', desc: 'Says what it is first' },
  { n: '05', mx: 580, my: 388, lx: 300, ly: 422, side: 'left', name: 'Source tag', desc: 'Where the protein comes from' },
  { n: '06', mx: 459, my: 448, lx: 300, ly: 490, side: 'left', name: 'Flavour chip', desc: 'The one colour that changes' },
  { n: '07', mx: 692, my: 200, lx: 740, ly: 150, side: 'right', name: 'Lid band', desc: 'Black, on every pack' },
  { n: '08', mx: 625, my: 248, lx: 740, ly: 218, side: 'right', name: 'Hero number', desc: 'Protein per scoop' },
  { n: '09', mx: 612, my: 330, lx: 740, ly: 286, side: 'right', name: 'Benefit line', desc: 'What it does for you' },
  { n: '10', mx: 514, my: 448, lx: 740, ly: 354, side: 'right', name: 'Veg mark', desc: 'Required, kept small' },
  { n: '11', mx: 640, my: 438, lx: 740, ly: 422, side: 'right', name: 'Flavour cue', desc: 'Changes per product' },
  { n: '12', mx: 628, my: 490, lx: 740, ly: 490, side: 'right', name: 'Base line', desc: 'Facts on one rule' },
];

// Tub line drawing. Hover a legend item and its marker on the tub lights up.
export default function LabelAnatomy() {
  const [active, setActive] = useState(null);
  const mobile = useMediaQuery('(max-width:700px)');

  return (
    <>
      <svg
        className={`anat ${active ? 'hov' : ''}`}
        viewBox={mobile ? '344 28 364 560' : '0 0 1040 620'}
        role="img"
        aria-label="Line drawing of the Nectarpure tub with each part of the label named"
      >
        {/* lid */}
        <rect x="405" y="40" width="230" height="78" rx="10" stroke="#111" fill="none" strokeWidth="1.4" />
        <line x1="412" y1="52" x2="628" y2="52" stroke="#111" strokeWidth=".6" />
        {/* tub body */}
        <path
          d="M415 118 L415 132 Q415 140 400 146 Q372 158 372 190 L372 540 Q372 570 402 570 L638 570 Q668 570 668 540 L668 190 Q668 158 640 146 Q625 140 625 132 L625 118"
          stroke="#111" fill="none" strokeWidth="1.4"
        />
        <rect x="372" y="196" width="296" height="9" fill="#111" />
        <rect x="372" y="520" width="296" height="9" fill="#111" />
        {/* logo */}
        <rect x="478" y="216" width="84" height="16" stroke="#111" fill="none" strokeWidth="1" />
        <text x="520" y="228" className="t" textAnchor="middle">NECTARPURE</text>
        {/* range strip */}
        <rect x="388" y="252" width="26" height="190" fill="#111" />
        <text transform="translate(406 430) rotate(-90)" className="t w">FUSION</text>
        {/* max badge + name */}
        <rect x="424" y="254" width="30" height="15" stroke="#111" fill="none" strokeWidth="1" />
        <text x="439" y="265" className="t" textAnchor="middle">MAX</text>
        <text x="462" y="272" className="pn">WHEY</text>
        <text x="424" y="306" className="pn">PROTEIN</text>
        <text x="610" y="282" className="hn">25g</text>
        {/* benefit lines */}
        <line x1="424" y1="330" x2="594" y2="330" stroke="#111" strokeWidth="2" />
        <line x1="424" y1="341" x2="584" y2="341" stroke="#111" strokeWidth="2" />
        <line x1="424" y1="352" x2="544" y2="352" stroke="#111" strokeWidth="2" />
        {/* source tag */}
        <rect x="424" y="378" width="140" height="20" stroke="#111" fill="none" strokeWidth="1" />
        <line x1="430" y1="385" x2="550" y2="385" stroke="#111" strokeWidth="1" />
        <line x1="430" y1="391" x2="520" y2="391" stroke="#111" strokeWidth="1" />
        {/* flavour chip, veg mark, flavour cue */}
        <rect x="424" y="414" width="70" height="18" fill="#3B485A" />
        <text x="459" y="426" className="t w" textAnchor="middle">ICED LATTE</text>
        <rect x="506" y="415" width="16" height="16" stroke="#111" fill="none" strokeWidth="1" />
        <circle cx="514" cy="423" r="4" fill="#111" />
        <ellipse cx="612" cy="420" rx="16" ry="11" stroke="#111" fill="none" strokeWidth="1.4" transform="rotate(-30 612 420)" />
        <path d="M600 428 Q612 420 624 412" stroke="#111" fill="none" strokeWidth="1" />
        {/* base line */}
        <line x1="388" y1="490" x2="610" y2="490" stroke="#111" strokeWidth="1" />
        <text x="388" y="505" className="t">SERVINGS 27 | NET WT. 972 g | NUTRACEUTICAL</text>

        {/* markers on the tub */}
        {PARTS.map((p) => (
          <g key={`m${p.n}`} className={`mg ${active === p.n ? 'hi' : ''}`}>
            <circle cx={p.mx} cy={p.my} r="8" fill="#fff" stroke="#999" strokeWidth=".8" />
            <text x={p.mx} y={p.my + 3} className="mk" textAnchor="middle">{p.n}</text>
          </g>
        ))}

        {/* legend */}
        {PARTS.map((p) => (
          <g
            key={`l${p.n}`}
            className={`lg ${active === p.n ? 'hi' : ''}`}
            onMouseEnter={() => setActive(p.n)}
            onMouseLeave={() => setActive(null)}
          >
            <text x={p.lx} y={p.ly} className="cn" textAnchor={p.side === 'left' ? 'end' : 'start'}>
              <tspan className="nn">{p.n}</tspan>  {p.name}
            </text>
            <text x={p.lx} y={p.ly + 18} className="cd" textAnchor={p.side === 'left' ? 'end' : 'start'}>
              {p.desc}
            </text>
          </g>
        ))}
      </svg>

      {/* shown on mobile only (CSS), replaces the small SVG legend */}
      <ol className="anl">
        {PARTS.map((p) => (
          <li key={p.n}>
            <b><i>{p.n}</i>{p.name}</b>
            <em>{p.desc}</em>
          </li>
        ))}
      </ol>

      <p className="cap">Twelve parts, one order. Only 06 and 11 change per product.</p>
    </>
  );
}
