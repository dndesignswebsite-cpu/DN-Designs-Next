import { asset } from '../assets';

export default function BrandIdentity() {
  return (
    <section className="bk" aria-label="Brand identity">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">07</span>
          {" Brand"}
          <br />
          Identity
          <span className="sx-k">Energy drink logo design and visual identity</span>
        </h2>
        <div>
          <p className="st">A logo that completes itself. Sharp, not loud.</p>
          <p className="nt">
            <b>DN Designs</b>
            {" froze the logo in the moment just before the shot lands. The brand identity stays black and white, and two flavour colours do the rest, so a new flavour can join without a new logo."}
          </p>
        </div>
      </header>
      <div className="pr2">
        <div className="tile sq logo">
          <video src={asset('fluke-logo-design-on-can.mp4')} poster={asset('fluke-logo-design-on-can.webp')} muted loop playsInline preload="none" aria-label="Fluke logo on a black can turning on lime, then on red" />
        </div>
        <div className="tile sq">
          <img src={asset('fluke-logo-design-pieces.webp')} width="1300" height="1300" loading="lazy" decoding="async" alt="Fluke logo design taken apart: the wordmark in black pieces on a white tray, one cut piece still to be placed, beside a red ball" style={{ objectPosition: "50% 50%" }} />
        </div>
      </div>
      <div className="swt">
        <div style={{ background: "#000", color: "#fff", outline: "1px solid #262624" }}>
          <b>Black</b>
          #000000
        </div>
        <div style={{ background: "#F15C4C", color: "#151515" }}>
          <b>Watermelon red</b>
          #F15C4C
        </div>
        <div style={{ background: "#C8DB4B", color: "#151515" }}>
          <b>Green apple</b>
          #C8DB4B
        </div>
        <div style={{ background: "#fff", color: "#151515", outline: "1px solid #e3e3de", outlineOffset: "-1px" }}>
          <b>White</b>
          #FFFFFF
        </div>
      </div>
    </section>
  );
}
