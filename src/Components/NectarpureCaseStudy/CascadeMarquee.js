// No 'use client' needed: the movement is pure CSS (keyframes), so this stays a server component.

const ROWS = [
  { words: ['Whey Protein'], size: 6.556, color: '#c4c6c9', weight: 500, t: 64 },
  { words: ['25g Per Scoop'], size: 6.556, color: '#d0d1d4', weight: 500, t: 78 },
  { words: ['Probiotics', 'Digestive Enzymes'], size: 5.333, color: '#d6d7d9', weight: 500, t: 90 },
  { words: ['Gut Friendly'], size: 8.333, color: '#cfd0d3', weight: 500, t: 58 },
  { words: ['Easy Digestion'], size: 5.333, color: '#cfd0d3', weight: 500, t: 84 },
  { words: ['Better Absorption'], size: 6.667, color: '#c5c7ca', weight: 500, t: 70 },
  { words: ['Isolate + Concentrate'], size: 5.333, color: '#c7c9cc', weight: 500, t: 96 },
  { words: ['Everyday Protein'], size: 7.778, color: '#bec0c3', weight: 500, t: 62 },
  { words: ['Vegetarian', 'Clean', 'Pure'], size: 5.778, color: '#cdcfd1', weight: 500, t: 80 },
  { words: ['Iced Latte', 'Premium'], size: 5.778, color: '#d6d7d9', weight: 500, t: 92 },
];

export default function CascadeMarquee({
  bg = 'https://dndesigns.co.in/uploads/pages/necatarpurecascade.jpg',
  tubs = 'https://dndesigns.co.in/uploads/pages/necatarpuretubs.webp',
  tubsAlt = 'Five white Nectarpure whey protein tubs floating over a wall of benefits: whey protein, 25 g per scoop, probiotics, digestive enzymes, gut friendly, better absorption',
}) {
  return (
    <div className="usp">
      <img src={bg} alt="" aria-hidden="true" />
      <p className="uw" aria-label="Nectarpure benefits">
        {ROWS.map((r) => {
          const unit = r.words.join(' · ') + ' · ';
          const text = unit.repeat(3);
          return (
            <span
              key={r.words.join()}
              style={{ fontSize: `${r.size}cqw`, color: r.color, fontWeight: r.weight, '--t': `${r.t}s` }}
            >
              <i>{text}</i>
              <i aria-hidden="true">{text}</i>
            </span>
          );
        })}
      </p>
      <img className="ut" src={tubs} alt={tubsAlt} />
    </div>
  );
}
