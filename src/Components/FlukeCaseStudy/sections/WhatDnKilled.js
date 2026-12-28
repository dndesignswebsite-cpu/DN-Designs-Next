export default function WhatDnKilled() {
  return (
    <section className="light pw wh" aria-label="What DN killed">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">05</span>
          {" What DN"}
          <br />
          Killed
          <span className="sx-k">Energy drink design clichés</span>
        </h2>
        <div>
          <p className="st">Every good brand is shaped by what it says no to. DN Designs cut the obvious.</p>
          <p className="nt">
            Energy drink packaging design has a uniform: black can, neon type, big promises. Fluke breaks it with a matte white can.
          </p>
        </div>
      </header>
      <div className="kill">
        <div className="r rv" data-in>
          <s>Neon on black</s>
          <span>Looked like every other can on the shelf.</span>
        </div>
        <div className="r rv" data-in>
          <s>{"\"Unleash your power\""}</s>
          <span>Fluke sells focus, not hype.</span>
        </div>
        <div className="r rv" data-in>
          <s>Shouting!!!</s>
          <span>Facts over hype. No exclamation marks.</span>
        </div>
        <div className="r rv" data-in>
          <s>Flavour-coloured brand</s>
          <span>Colour lives in the rays. The white can stays the brand.</span>
        </div>
      </div>
    </section>
  );
}
