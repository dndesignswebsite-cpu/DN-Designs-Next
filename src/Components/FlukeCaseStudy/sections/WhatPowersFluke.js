export default function WhatPowersFluke() {
  return (
    <section className="light pw wh" aria-label="The back panel">
      <header className="tx rv" data-in>
        <h2>
          What Powers
          <br />
          Fluke
          <span className="sx-k">Can label design, back of pack</span>
        </h2>
        <div>
          <p className="st">Turn the can around. Follow the light down.</p>
          <p className="nt">
            The ribbon from the can label design, at full size. Each turn carries one line from the back of the pack.
          </p>
        </div>
      </header>
      <div className="rib" id="rib">
        <div className="ribs">
          <canvas role="img" aria-label="The Fluke can turns while the gradient ribbon from its back panel passes behind and in front of it" />
          <div className="ribt">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M26 8 14 27h9l-3 13 14-20h-9z" />
            </svg>
            <h3>{"Boosts energy & performance"}</h3>
            <p>Caffeine, taurine, L-carnitine, green tea extract, B-vitamins</p>
          </div>
          <div className="ribt">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="13" />
              <circle cx="24" cy="24" r="6" />
              <path d="M24 5v9M24 34v9M5 24h9M34 24h9" />
            </svg>
            <h3>{"Supports focus & mental alertness"}</h3>
            <p>L-theanine, caffeine, ginseng, B-vitamins</p>
          </div>
          <div className="ribt">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 7c7 9 11 14 11 20a11 11 0 0 1-22 0c0-6 4-11 11-20z" />
            </svg>
            <h3>{"Replenishes electrolytes & hydrates"}</h3>
            <p>Sodium, potassium, magnesium, calcium, phosphorus</p>
          </div>
          <div className="ribt">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 6 38 11v11c0 10-6 16-14 20-8-4-14-10-14-20V11z" />
              <path d="m18 24 5 5 8-10" />
            </svg>
            <h3>Antioxidants for immunity support</h3>
            <p>Vitamin C, ginger root extract, green tea extract</p>
          </div>
        </div>
      </div>
    </section>
  );
}
