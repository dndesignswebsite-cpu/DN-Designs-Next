import { asset } from '../assets';

export default function ProblemStatement() {
  return (
    <section className="bk" aria-label="Problem statement">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">02</span>
          {" Problem"}
          <br />
          Statement
          <span className="sx-k">Energy drink brand strategy</span>
        </h2>
        <div>
          <p className="st">
            {"Energy drinks sell the "}
            <em className="r">rush.</em>
            {" Nobody was selling "}
            <em className="g">focus.</em>
          </p>
          <p className="nt">
            {"The energy drink shelf is neon and noise. A new beverage brand that shouts the same way gets lost in it. "}
            <b>DN Designs</b>
            {" had to make calm look premium, and still be picked up."}
          </p>
        </div>
      </header>
      <div className="pr2">
        <div className="rushwrap" id="rushwrap">
          <div className="tile noise" id="rush" role="img" aria-label="Tangled red and lime lines slowly settle and engrave the word Calm as you scroll">
            <canvas aria-hidden="true" />
            <div className="rushw" aria-hidden="true" data-t="Rush.">Rush.</div>
            <span className="chip c1" aria-hidden="true">The category</span>
            {" "}
            <span className="chip c2" aria-hidden="true">Fluke</span>
          </div>
        </div>
        <div className="tile calmcan sq">
          <img src={asset('fluke-focus-drink-brand-image.webp')} width="1100" height="1467" loading="lazy" decoding="async" alt="Brand image for a focus drink: a calm woman with closed eyes, red and lime green threads of light connected to her head" />
        </div>
      </div>
    </section>
  );
}
