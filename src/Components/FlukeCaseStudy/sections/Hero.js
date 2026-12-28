export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Fluke. Not luck. Locked in.">
      <canvas id="stage" aria-label="A cue strikes a red snooker ball; the ball knocks three black blocks into the FLUKE logo" />
      <div className="top">
        <span>DN Designs · Branding Case Study</span>
        <button id="skip" type="button">Skip</button>
      </div>
      <p className="intro" id="intro">
        {"In snooker, a "}
        <b>fluke</b>
        {" is a lucky shot."}
      </p>
      <div className="title" id="title">
        <h1 className="head" id="head">
          <span className="vh">
            Fluke: functional energy drink branding, can design and packaging case study by DN Designs. Not luck. Locked in.
          </span>
        </h1>
        <p className="tagline" id="tagline">A fluke happens once. Fluke happens every time.</p>
      </div>
      <div className="hint" id="hint">
        <span id="hintText">Scroll to take the shot</span>
        <i />
      </div>
      <div className="err" id="err" hidden>The 3D hero needs WebGL. Open this page in Chrome, Edge or Safari on a computer.</div>
    </section>
  );
}
