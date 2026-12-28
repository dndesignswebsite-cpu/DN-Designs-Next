import { asset } from '../assets';

export default function DigitalExperience() {
  return (
    <section className="bk" aria-label="Digital experience">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">10</span>
          {" Digital"}
          <br />
          Experience
          <span className="sx-k">D2C beverage website design</span>
        </h2>
        <div>
          <p className="st">Built to scroll. One system, every screen.</p>
          <p className="nt">
            <b>DN Designs</b>
            {" planned the Fluke website design and copy the same way as the can: one line at a time."}
          </p>
        </div>
      </header>
      <div className="crtw" id="crtw">
        <div className="crts">
          <div className="crtz">
            <canvas width="1212" height="970" role="img" aria-label="A vintage computer switches on, shows the Fluke logo, types: A mind on is always charged, then scrolls through the real Fluke homepage" />
            <img src={asset('fluke-website-design-vintage-computer.webp')} width="2300" height="1294" alt="A vintage computer on a red plinth with a Fluke can and a red snooker ball" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="pr2">
        <div className="tile sq">
          <img src={asset('fluke-website-design-tablet.webp')} width="1200" height="1501" loading="lazy" decoding="async" alt="Website design in progress: a designer in amber glasses draws the Fluke homepage on a tablet" style={{ objectPosition: "50% 30%" }} />
        </div>
        <div className="tile sq">
          <img src={asset('fluke-website-design-review.webp')} width="1200" height="1501" loading="lazy" decoding="async" alt="A designer in red glasses drinks from a Fluke can while checking the full Fluke homepage on a vintage computer" style={{ objectPosition: "50% 62%" }} />
        </div>
      </div>
      <div className="tile ban">
        <img src={asset('fluke-mobile-website-design.webp')} width="2200" height="1238" loading="lazy" decoding="async" alt="A hand holds a phone on sunlit concrete steps, the Fluke story Not luck, it happens every time, fills the screen; a Watermelon can and a red snooker ball stand behind it" style={{ "--op": "50% 42%", "--om": "69% 50%" }} />
      </div>
    </section>
  );
}
