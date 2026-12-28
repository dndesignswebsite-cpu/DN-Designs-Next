export default function Typeface() {
  return (
    <section className="light pw wh tf" aria-label="Typeface">
      <header className="tx rv" data-in>
        <h2>
          Typography
          <span className="sx-k">Brand typography</span>
        </h2>
        <div>
          <p className="st">One family, the whole system. Calm type for a loud category.</p>
          <p className="nt">
            <b>DN Designs</b>
            {" set the brand typography in Inter: light for the promise, medium caps for functions, bold only where a number lands."}
          </p>
        </div>
      </header>
      <div className="tfl" id="tfl">
        <p className="morph" id="morph" aria-label="Not luck. Locked in.">
          <span aria-hidden="true">
            <i>N</i>
            <i>o</i>
            <i>t</i>
            <i>{" "}</i>
            <i>l</i>
            <i>u</i>
            <i>c</i>
            <i>k</i>
            <u className="bl r" />
            <i>{" "}</i>
            <i>L</i>
            <i>o</i>
            <i>c</i>
            <i>k</i>
            <i>e</i>
            <i>d</i>
            <i>{" "}</i>
            <i>i</i>
            <i>n</i>
            <u className="bl g" />
          </span>
        </p>
        <input type="range" id="wr" min="200" max="800" defaultValue="200" aria-label="Font weight" />
        <div className="scale">
          <span>200 · ExtraLight</span>
          <b id="wnow">200</b>
          <span>800 · ExtraBold</span>
        </div>
      </div>
      <div className="pr2 tfb">
        <div className="tile sq t1" aria-hidden="true">
          <b>A</b>
          <b>a</b>
        </div>
        <div className="tile sq t2" aria-hidden="true">
          <b id="gly">{"&"}</b>
        </div>
      </div>
      <div className="tx2">
        <div className="fname rv" data-in>
          <b id="hop" aria-label="Inter">
            <span aria-hidden="true">
              <i>I</i>
              <i>n</i>
              <i>t</i>
              <i>e</i>
              <i>r</i>
              <u className="bl r" />
            </span>
          </b>
          <em>
            Designed by Rasmus Andersson
            <br />
            Google Fonts · Weights 200 to 800
          </em>
        </div>
        <div className="roles rv" data-in>
          <div>
            <b>Inter</b>
            <span>Rasmus Andersson · open licence</span>
          </div>
          <div>
            <span>Promise</span>
            <span className="p">ExtraLight 200</span>
          </div>
          <div>
            <span>Functions</span>
            <span className="f">Medium 500 caps</span>
          </div>
          <div>
            <span>Numbers</span>
            <span className="n">Bold 700 · 40 / 15 / 250</span>
          </div>
          <div>
            <span>Body</span>
            <span>Regular 400 · 1.5 leading</span>
          </div>
        </div>
      </div>
    </section>
  );
}
