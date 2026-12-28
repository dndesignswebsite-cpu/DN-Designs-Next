import { asset } from '../assets';

export default function People() {
  return (
    <section className="light pw wh" aria-label="The People">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">03</span>
          {" The Audience"}
          <span className="sx-k">Who the drink is for</span>
        </h2>
        <div>
          <p className="st">
            {"Exam week. Leg day. 7 PM deadlines. Same need: "}
            <em className="r">stay locked in.</em>
          </p>
          <p className="nt">
            {"Three hours of the day, three kinds of tired. "}
            <b>DN Designs</b>
            {" built the beverage branding around students, people who train and long-day workers, not around extreme sports."}
          </p>
        </div>
      </header>
      <div className="tri">
        <figure>
          <div className="tile">
            <img src={asset('fluke-audience-student-2am.webp')} width="1050" height="1400" loading="lazy" decoding="async" alt="At 2 AM a student in a grey blazer sits cross-legged on a steel washing machine in an empty laundromat, reading a thick textbook" />
          </div>
          <figcaption>
            <b>2 AM</b>
            The student. Three chapters left.
          </figcaption>
        </figure>
        <figure>
          <div className="tile">
            <img src={asset('fluke-audience-training-6am.webp')} width="1050" height="1400" loading="lazy" decoding="async" alt="At 6 AM a boxer in a coral track jacket wraps his hands in an old tiled changing room, first sun on the floor" />
          </div>
          <figcaption>
            <b>6 AM</b>
            The one who trains. Wants the energy, not the sugar.
          </figcaption>
        </figure>
        <figure>
          <div className="tile">
            <img src={asset('fluke-audience-work-7pm.webp')} width="1050" height="1400" loading="lazy" decoding="async" alt="Seen from above at 7 PM, a woman in a charcoal suit lies wide awake on a meeting table, sunset through the blinds, a red snooker ball beside her" />
          </div>
          <figcaption>
            <b>7 PM</b>
            The long-day worker. Back-to-back calls, still thinking.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
