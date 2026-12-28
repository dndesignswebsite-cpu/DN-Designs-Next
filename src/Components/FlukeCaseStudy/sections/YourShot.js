import { asset } from '../assets';

export default function YourShot() {
  return (
    <section className="light pw wh fin" aria-label="Your shot">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">11</span>
          {" Your Shot"}
        </h2>
        <div>
          <p className="st">Your turn. Tap the table.</p>
        </div>
      </header>
      <button type="button" className="tile stile" id="brk" aria-label="Take the shot: play the film">
        <video src={asset('fluke-snooker-cans-film.mp4')} poster={asset('fluke-snooker-cans-film.webp')} muted playsInline preload="none" />
        <i aria-hidden="true" />
      </button>
      <blockquote className="rv" data-in>
        A fluke happens once.
        <br />
        {"Fluke happens "}
        <em className="r">every time.</em>
      </blockquote>
      <div className="sx-cta">
        <h2>
          Launching a drink?
          <br />
          Call your shot.
        </h2>
        <p>
          DN Designs builds beverage brands, from strategy and logo to can design, multipacks and the website. Share what you are making, and DN Designs will come back with an approach and a quote.
        </p>
        <nav aria-label="Contact DN Designs">
          <a href="https://dndesigns.co.in/contact-us">Start a project</a>
          <a href="https://wa.me/919416011100" rel="noopener">Chat on WhatsApp</a>
        </nav>
      </div>
      <div className="endrow">
        <button id="replay" type="button" style={{ background: "none", border: "0", color: "#7d7d78", font: "500 13px/1 Inter,sans-serif", cursor: "pointer", padding: "0" }}>↺ Take the shot again</button>
        <b>#SigningOff</b>
      </div>
      <div className="credits">
        <div>
          <b>Client</b>
          Fluke, Gurugram
        </div>
        <div>
          <b>Agency</b>
          DN Designs, Noida
        </div>
        <div>
          <b>Scope</b>
          <a className="tl" href="https://dndesigns.co.in/brand-identity-design-services">Branding</a>
          {", Strategy, "}
          <a className="tl" href="https://dndesigns.co.in/packaging-design">Packaging</a>
          , Website, 3D
        </div>
        <div>
          <b>Web</b>
          <a className="tl" href="https://dndesigns.co.in/contact-us">dndesigns.co.in</a>
        </div>
      </div>
    </section>
  );
}
