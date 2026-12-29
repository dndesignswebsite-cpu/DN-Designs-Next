'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { prefersStill } from './utils';

// The 3D can. three.js loads only when the reader gets near this section.
export default function CanShowcase() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const can = ref.current;
    const panels = [...can.querySelectorAll('.panel')];
    let scene = null;
    let gone = false;
    const io = new IntersectionObserver(async (es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      try {
        const { start } = await import('./canScene');
        const made = await start(can, {
          onPanel: (i) => panels.forEach((p, n) => p.classList.toggle('on', n <= i)),
        });
        if (gone) return made.destroy();
        scene = made;
        can.classList.add('three');
      } catch (e) {
        console.warn('3D can unavailable', e);
        can.classList.add('flat');
      }
    }, { rootMargin: '250% 0px' });
    io.observe(can);
    return () => {
      gone = true;
      io.disconnect();
      scene?.destroy();
    };
  }, []);

  return (
    <section ref={ref} className="can">
  <div className="float" aria-hidden="true"><canvas></canvas></div>
  <div className="panel c1"><div className="hold">
    <h2><span>Made to be</span> <span>shown off</span></h2>
    <p className="lead">The pack covers everyday snacking. The next challenge was premium makhana packaging, so DN Designs planned a format people would be proud to put on the table.</p>
  </div></div>
  <div className="panel c2"><div className="hold">
    <img className="still" src={IMG.premiumMakhanaCan} alt="Premium makhana can packaging design for Wlue's peri peri" loading="lazy" />
    <div className="tell">
      <h2>Premium makhana packaging</h2>
      <p className="lead">People judge a snack by what it comes in. So we chose a tall, solid can with a metal rim. It stands straight, faces the front and feels worth paying more for.</p>
      <p className="pills brand"><span>Stands tall</span> <span>Feels solid</span> <span>Looks premium</span></p>
    </div>
  </div></div>
  <div className="panel c3"><div className="hold">
    <div className="tell">
      <h2><span className="huge">360°</span> <span>of brand</span></h2>
      <p className="lead">The back of a pack gets ignored. A can has no back, so we planned the label design as one continuous wrap.</p>
      <p className="lead">The emblem leads, the story follows round the side, and the colour never breaks. Whichever way it lands on a shelf or a table, it is still selling.</p>
    </div>
  </div></div>
  <div className="panel c4"><div className="hold">
    <div className="tell">
      <h2><span>Made to munch.</span> <span>Built to brag.</span></h2>
      <p className="lead">People like to munch, and they like to show off what they munch. An open can gets passed round, and the whole room meets the brand.</p>
    </div>
    <ul className="sizes">
      <li style={{ '--g': '24' }}><i></i><b className="brand">24 g</b><span>Pack</span></li>
      <li style={{ '--g': '51' }}><i></i><b className="brand">51 g</b><span>Small can</span></li>
      <li style={{ '--g': '78' }}><i></i><b className="brand">78 g</b><span>Big can</span></li>
    </ul>
  </div></div>
  <div className="panel c5"><div className="hold">
    <h2>One team, three colours</h2>
    <p className="lead">One emblem, one layout, one colour per flavour. We planned the cans as a set, so together they own the shelf.</p>
  </div></div>
    </section>
  );
}
