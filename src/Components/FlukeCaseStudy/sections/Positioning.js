import { asset } from '../assets';

export default function Positioning() {
  return (
    <section className="bk" aria-label="Positioning">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">06</span>
          {" Positioning"}
          <span className="sx-k">Beverage brand positioning</span>
        </h2>
        <div>
          <p className="st">
            {"Every shot, called. Same energy. "}
            <em className="g">No cliff.</em>
          </p>
          <p className="nt">
            {"Brand positioning in three words. "}
            <b>DN Designs</b>
            {" tests every line and picture on them."}
          </p>
        </div>
      </header>
      <div className="pr2">
        <div className="tile sq pos">
          <div className="pill">
            <div className="r rv" data-in>
              <b>Called</b>
              <span>Nothing left to chance.</span>
            </div>
            <div className="r rv" data-in>
              <b>Clean</b>
              <span>40 mg natural caffeine per can. 15 kcal per 100 ml.</span>
            </div>
            <div className="r rv" data-in>
              <b>Calm</b>
              <span>Focus without the crash.</span>
            </div>
          </div>
        </div>
        <div className="tile sq dr">
          <video src={asset('fluke-green-apple-can-water-drops.mp4')} poster={asset('fluke-green-apple-can-water-drops.webp')} muted loop playsInline preload="none" aria-label="Cold water drops run down a Green Apple Fluke can" />
        </div>
      </div>
    </section>
  );
}
