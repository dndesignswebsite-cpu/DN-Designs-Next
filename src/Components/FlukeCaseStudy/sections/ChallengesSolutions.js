import { asset } from '../assets';

export default function ChallengesSolutions() {
  return (
    <section className="bk" aria-label="Challenges and solutions">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">04</span>
          {" Challenges"}
          <br />
          {"& Solutions"}
          <span className="sx-k">Beverage branding challenges</span>
        </h2>
        <div>
          <p className="st">Five challenges stood in the way. DN Designs played each one.</p>
          <p className="nt">Sketched at the table, solved on the can. Scroll to follow the shot.</p>
        </div>
      </header>
      <div className="chwrap" id="chwrap">
        <div className="tile chst" id="chst" role="img" aria-label="A designer's sketch on a snooker cloth: five balls, each one a challenge, block the way. A red line curves past all five into the pocket.">
          <canvas aria-hidden="true" />
          <div className="chcap" id="chcap" aria-hidden="true">
            <em />
            <b />
          </div>
          <div className="chdots" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="hur">
        <div className="r rv" data-in>
          <em>01</em>
          <s>{"The name said \"luck\""}</s>
          <p>Flipped it. A fluke happens once. Fluke happens every time.</p>
        </div>
        <div className="r rv" data-in>
          <em>02</em>
          <s>Calm looks boring</s>
          <p>Deep black, one hit of red, a touch of green. Quiet confidence, not beige.</p>
        </div>
        <div className="r rv" data-in>
          <em>03</em>
          <s>A logo that looked broken</s>
          <p>Gave the logo a reason: the moment before the shot lands.</p>
        </div>
        <div className="r rv" data-in>
          <em>04</em>
          <s>Two loud flavours</s>
          <p>Flavour colour lives in the rays. The white can stays the brand.</p>
        </div>
        <div className="r rv" data-in>
          <em>05</em>
          <s>Gen-Z cringe</s>
          <p>Dry, short, facts over hype. No exclamation marks.</p>
        </div>
      </div>
      <div className="tile solst" data-p role="img" aria-label="Two Fluke cans, Watermelon and Green Apple, on a sheet of paper on snooker cloth. Five challenges are ticked off by hand, and below them it says: the name was the strategy.">
        <div className="solin">
          <img src={asset('fluke-brand-strategy-sketch.webp')} width="2400" height="1600" loading="lazy" decoding="async" alt="" />
          <img className="ink" src={asset('fluke-brand-strategy-notes.webp')} width="2400" height="1600" loading="lazy" decoding="async" alt="" />
        </div>
      </div>
    </section>
  );
}
