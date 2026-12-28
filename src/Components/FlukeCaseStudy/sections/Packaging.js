import { asset } from '../assets';

export default function Packaging() {
  return (
    <section className="bk" aria-label="Packaging">
      <header className="tx rv" data-in>
        <h2>
          <span className="no">08</span>
          {" Packaging"}
          <span className="sx-k">Beverage can design and packaging design</span>
        </h2>
        <div>
          <p className="st">Two flavours. Zero drama.</p>
          <p className="nt">
            {"Beverage can design for Watermelon Spark and Green Apple Rush, 250 ml slim cans, plus a 6-can multipack in the shape of a hexagon. "}
            <b>DN Designs</b>
            {" took the packaging design from the flat can label and dieline to the finished box."}
          </p>
        </div>
      </header>
      <div className="bx" id="bxscroll">
        <div className="st">
          <canvas id="bxc" role="img" aria-label="3D packaging design of the Fluke hex box: the dieline folds into the box, then opens to show six cans" />
          <div className="ld" id="bxload">Loading the box</div>
          <div className="cp" id="bxcap">
            <p className="k ln" id="bxk">01 · The dieline</p>
            <h3 className="ln" id="bxh">One sheet. Six walls.</h3>
            <p className="ln" id="bxp">The final print artwork, flat on the table.</p>
          </div>
          <div className="rl" id="bxrail">
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
            <i>
              <b />
            </i>
          </div>
          <div className="pts" id="bxpts">
            <p className="k ln" id="ptK">Flavour</p>
            <h3 className="ln" id="ptT">Watermelon Spark</h3>
            <p className="ln" id="ptP">{"Watermelon lemonade & mint."}</p>
          </div>
          <div className="sw" id="bxsw">
            <button type="button" data-f="0">Watermelon Spark</button>
            <button type="button" data-f="1" className="on">Green Apple Rush</button>
          </div>
          <div className="hn" id="bxhint">Scroll to fold</div>
        </div>
      </div>
      <div className="film" id="film">
        <video src={asset('fluke-energy-drink-product-film.mp4')} poster={asset('fluke-energy-drink-product-film.webp')} muted loop playsInline preload="none" aria-label="Fluke product film: lemons drop into a stack, the can lands, splits into three slices and closes again" />
        <button type="button" aria-pressed="false">Sound on</button>
      </div>
      <div className="tile ban">
        <img src={asset('fluke-green-apple-energy-drink-can.webp')} width="2000" height="1333" loading="lazy" decoding="async" alt="Fluke Green Apple energy drink can design, the white can lying across rows of silver can lids" style={{ "--op": "50% 50%", "--om": "38% 50%" }} />
      </div>
      <div className="pr2">
        <div className="tile sq box6">
          <h3>
            Six sides.
            <br />
            No back.
          </h3>
          <dl>
            <div>
              <dt>Inside</dt>
              <dd>3 + 3 cans, 250 ml each</dd>
            </div>
            <div>
              <dt>Each side</dt>
              <dd>87 mm wide, 137 mm tall</dd>
            </div>
            <div>
              <dt>Shape</dt>
              <dd>A hexagon that stacks and turns</dd>
            </div>
          </dl>
        </div>
        <div className="tile sq">
          <img src={asset('fluke-hexagonal-6-can-box-packaging.webp')} width="1300" height="1626" loading="lazy" decoding="async" alt="Energy drink multipack packaging design: hexagonal 6-can Fluke boxes stacked in a tower" style={{ objectPosition: "50% 46%" }} />
        </div>
      </div>
      <div className="kld2">
        <div className="kld" data-in>
          <p className="say">
            Now unfold it.
            <br />
            <i className="ind" aria-hidden="true" />
            <span className="hi">One sheet, every side.</span>
          </p>
          <svg viewBox="-16 -12 596 474" role="img" aria-label="Key line drawing of the Fluke hex box: six side panels in a strip, two hexagon lids on the last panel, folds and sizes in millimetres">
            <image className="art" href={asset('fluke-box-packaging-dieline.webp')} x="0" y="0" width="563.5" height="438.377" />
            <polygon className="cutl" points="0,150.688 433,150.688 389.5,75.344 433,0 520,0 563.5,75.344 520,150.688 520,287.688 563.5,363.033 520,438.377 433,438.377 389.5,363.033 433,287.688 0,287.688" pathLength="1" />
            <g className="fold">
              <path d="M85 150.688V287.688" />
              <path d="M172 150.688V287.688" />
              <path d="M259 150.688V287.688" />
              <path d="M346 150.688V287.688" />
              <path d="M433 150.688V287.688" />
              <path d="M433 150.688H520M433 287.688H520" />
            </g>
            <g className="dm">
              <path d="M172 140L259 140M172 137.8v4.4M259 137.8v4.4" />
              <text x="215.5" y="134" textAnchor="middle">87 mm</text>
            </g>
            <g className="dm">
              <path d="M-9 150.688L-9 287.688M-11.2 150.688h4.4M-11.2 287.688h4.4" />
              <text x="-9" y="146" textAnchor="start">137 mm</text>
            </g>
            <g className="dm">
              <text x="0" y="302">Strip 520 x 137 mm, six panels</text>
            </g>
            <g className="dm">
              <path d="M433 447L520 447M433 444.8v4.4M520 444.8v4.4" />
              <text x="476.5" y="458" textAnchor="middle">87 mm</text>
            </g>
            <g className="rg">
              <circle cx="375" cy="20" r="2.6" />
              <path d="M370.4 20h9.2M375 15.4v9.2" />
            </g>
            <g className="rg">
              <circle cx="375" cy="418" r="2.6" />
              <path d="M370.4 418h9.2M375 413.4v9.2" />
            </g>
            <g className="rg">
              <circle cx="572" cy="219" r="2.6" />
              <path d="M567.4 219h9.2M572 214.4v9.2" />
            </g>
          </svg>
          <div className="kin">
            <img src={asset('fluke-box-inside-lid-print.webp')} width="760" height="658" loading="lazy" decoding="async" alt="Printed inside of the Fluke box lid with the line: focus mode, unlocked" />
            <p>
              The box key line drawing, flat.
              <br />
              <i className="c" />
              {"Pink cuts "}
              <i className="f" />
              Blue folds
              <br />
              Inside of the lid, printed too.
            </p>
          </div>
        </div>
      </div>
      <div className="pr2">
        <div className="tile sq sheet">
          <img src={asset('fluke-watermelon-can-label-design.webp')} width="1150" height="1194" loading="lazy" decoding="async" alt="Watermelon can label design as a flat print sheet, front and back panel" />
        </div>
        <div className="tile sq sheet">
          <img src={asset('fluke-green-apple-can-label-design.webp')} width="1150" height="1194" loading="lazy" decoding="async" alt="Green Apple can label design as a flat print sheet, front and back panel" />
        </div>
      </div>
      <header className="tx rv" data-in>
        <h3>
          <em className="r">
            Watermelon
            <br />
            Spark
          </em>
        </h3>
        <div>
          <p className="st">{"Watermelon lemonade & mint."}</p>
          <p className="nt">250 ml slim can. 40 mg natural caffeine.</p>
        </div>
      </header>
      <div className="pr2">
        <div className="tile sq">
          <img src={asset('fluke-watermelon-spark-cans.webp')} width="1400" height="1400" loading="lazy" decoding="async" alt="Four Fluke Watermelon Spark energy drink cans stacked on their sides on a plain watermelon red background" />
        </div>
        <div className="tile sq">
          <img src={asset('fluke-watermelon-can-running-track.webp')} width="1200" height="1200" loading="lazy" decoding="async" alt="Fluke Watermelon Spark functional energy drink can on the white lane line of a running track in morning sun" style={{ objectPosition: "50% 50%" }} />
        </div>
      </div>
      <header className="tx rv" data-in>
        <h3>
          <em className="g">
            Green Apple
            <br />
            Rush
          </em>
        </h3>
        <div>
          <p className="st">Sparkling green apple.</p>
          <p className="nt">250 ml slim can. 40 mg natural caffeine.</p>
        </div>
      </header>
      <div className="tile ban">
        <img src={asset('fluke-green-apple-can-tennis-court.webp')} width="1800" height="1200" loading="lazy" decoding="async" alt="Fluke Green Apple Rush functional energy drink can on a green bench beside a tennis court" style={{ "--op": "50% 62%", "--om": "74% 50%" }} />
      </div>
      <div className="hnd" data-p>
        <img src={asset('fluke-energy-with-purpose-hand-to-hand.webp')} width="2000" height="1333" loading="lazy" decoding="async" alt="One hand passes a Fluke Green Apple can to another against a steel blue sky" />
        <p className="hndt" aria-label="Energy with purpose">
          <span aria-hidden="true">Energy with purpose</span>
        </p>
        <img src={asset('fluke-energy-with-purpose-hand-front.webp')} width="2000" height="1333" loading="lazy" decoding="async" alt="" />
      </div>
    </section>
  );
}
