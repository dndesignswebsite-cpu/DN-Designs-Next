import { asset } from '../assets';

export default function Overview() {
  return (
    <section className="bk" aria-label="Overview">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">01</span>
          {" Brand Overview"}
          <span className="sx-k">Functional energy drink branding</span>
        </h2>
        <div>
          <p className="st">
            A sparkling productivity drink for long days and late nights, branded end to end by DN Designs.
          </p>
          <p className="nt">
            Fluke is a functional energy drink from Gurugram. DN Designs handled the brand strategy, logo, can design, 6-can box, website and 3D, so every piece says the same thing: focus, not rush.
          </p>
        </div>
      </header>
      <div className="strip rv" data-in>
        <div>
          <span>Client</span>
          <b>Fluke</b>
        </div>
        <div>
          <span>Industry</span>
          <b>
            <a className="tl" href="https://dndesigns.co.in/food-beverage-branding">{"Food & Beverage"}</a>
          </b>
        </div>
        <div>
          <span>Category</span>
          <b>
            <a className="tl" href="https://dndesigns.co.in/beverage-branding">Functional Energy Drink</a>
          </b>
        </div>
        <div>
          <span>Year</span>
          <b>2026</b>
        </div>
        <div>
          <span>Services</span>
          <b>
            <a className="tl" href="https://dndesigns.co.in/branding">Branding</a>
            {", "}
            <a className="tl" href="https://dndesigns.co.in/brand-strategy">Strategy</a>
            {", "}
            <a className="tl" href="https://dndesigns.co.in/packaging-design">Packaging</a>
            {", "}
            <a className="tl" href="https://dndesigns.co.in/web-design">Website</a>
            , 3D
          </b>
        </div>
        <div>
          <span>Agency</span>
          <b>
            <a className="tl" href="https://dndesigns.co.in/">DN Designs</a>
          </b>
        </div>
      </div>
      <div className="tile ban">
        <img src={asset('fluke-energy-drink-can-design.webp')} width="1680" height="1260" loading="lazy" decoding="async" alt="Fluke energy drink can design: three matte white 250 ml cans, one Watermelon and two Green Apple, tumbling against a misty blue backdrop" style={{ "--op": "50% 46%", "--om": "50% 50%" }} />
      </div>
      <div className="spec rv" data-in>
        <div>
          <b>
            40
            <small>mg</small>
          </b>
          <span>Natural caffeine per can</span>
        </div>
        <div>
          <b>
            3.2
            <small>g</small>
          </b>
          <span>Sugar per 100 ml</span>
        </div>
        <div>
          <b>
            15
            <small>kcal</small>
          </b>
          <span>Per 100 ml</span>
        </div>
      </div>
    </section>
  );
}
