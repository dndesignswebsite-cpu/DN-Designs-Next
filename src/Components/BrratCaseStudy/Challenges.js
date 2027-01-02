'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from 'react';
import { IMG } from './assets';

const COLOURS = ['#73d2f0', '#ee1f86', '#fab70b'];

// Five challenges: wipe in on scroll, progress rail, tilt, and pick-a-flavour skulls.
export default function Challenges() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const items = [...root.querySelectorAll('.chal li')];
    const rail = [...root.querySelectorAll('.chal-rail i')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offs = [];
    const on = (el, type, fn) => {
      el.addEventListener(type, fn);
      offs.push(() => el.removeEventListener(type, fn));
    };

    if (reduce) {
      items.forEach((li) => li.classList.add('in'));
    } else {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            const n = items.indexOf(e.target);
            rail.forEach((r, j) => r.classList.toggle('on', j <= n));
          }),
        { threshold: 0.3 },
      );
      items.forEach((li) => io.observe(li));
      offs.push(() => io.disconnect());
    }

    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      root.querySelectorAll('.ch-art').forEach((art) => {
        art.classList.add('tilt');
        on(art, 'pointermove', (e) => {
          const r = art.getBoundingClientRect();
          art.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 10 + 'deg');
          art.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 8 + 'deg');
        });
        on(art, 'pointerleave', () => {
          art.style.setProperty('--rx', '0deg');
          art.style.setProperty('--ry', '0deg');
        });
      });
    }

    const three = root.querySelector('.ch-three');
    const label = three.closest('li').querySelector('h3 small');
    const skulls = [...three.querySelectorAll('img')];
    skulls.forEach((img, j) =>
      on(img, 'click', () => {
        const was = img.classList.contains('sel');
        skulls.forEach((s) => s.classList.remove('sel'));
        three.classList.toggle('pick', !was);
        if (!was) img.classList.add('sel');
        label.style.color = was ? '' : COLOURS[j];
      }),
    );

    return () => offs.forEach((off) => off());
  }, []);

  return (
    <section ref={ref} id="challenges" className="pad dark ill" style={{ paddingTop: '0' }}>
      <div className="wrap">
        <div className="head">
          <div>
            <div className="kick">Branding challenges</div>
            <h2 className="t">
              Five problems. <span className="a">Five decisions.</span>
            </h2>
            <div className="sub">What DN Designs had to solve before drawing a single line.</div>
          </div>
          <div className="copy">
            <p className="lead">Every strong brand starts as a list of problems. DN Designs wrote BRRAT&apos;s down first.</p>
            <p>
              Before a name or a sketch, DN Designs mapped the obstacles: a category owned by giants, a colour every rival already uses,
              labelling rules, and an audience allergic to being marketed to. Each one became a design decision.
            </p>
          </div>
        </div>
        <div className="chal-rail" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <ol className="chal">
          <li>
            <i className="ch-art">
              <img src={IMG.illSlingshot} alt="Hand-drawn kid with a slingshot firing a can at a giant billboard" loading="lazy" />
            </i>
            <div className="ch-txt">
              <h3>
                <small>Challenge 01</small>A new brand against global budgets
              </h3>
              <p>
                <b>How DN Designs solved it</b>No celebrity and no sponsorship deal. DN Designs made the can the media plan: a pack
                recognisable from across the aisle, built so the shelf itself does the advertising.
              </p>
            </div>
          </li>
          <li>
            <i className="ch-art">
              <img src={IMG.illDrip} alt="Hand-drawn row of dark cans, one hit by a loud pink paint drip" loading="lazy" />
            </i>
            <div className="ch-txt">
              <h3>
                <small>Challenge 02</small>Black is the category&apos;s colour
              </h3>
              <p>
                <b>How DN Designs solved it</b>Instead of running from black, DN Designs flattened it into a matte canvas and gave each
                flavour one loud, flat paint colour. Rivals use black to look tough. BRRAT uses black to make its colour scream.
              </p>
            </div>
          </li>
          <li>
            <i className="ch-art">
              <img src={IMG.illGrin} alt="Hand-drawn scary demon skull crossed out next to a cheeky grinning skull" loading="lazy" />
            </i>
            <div className="ch-txt">
              <h3>
                <small>Challenge 03</small>Edgy without being hostile
              </h3>
              <p>
                <b>How DN Designs solved it</b>A skull can scare a parent or a retailer. DN Designs gave it drippy X eyes, little horns and
                a grin, so it reads as mischief rather than menace. The brand is rude, never cruel.
              </p>
            </div>
          </li>
          <li>
            <i className="ch-art ch-type" aria-hidden="true">
              <s>Energy drink</s>
              <span>Caffeinated beverage</span>
              <em>Spine, skull and colour stay put.</em>
            </i>
            <div className="ch-txt">
              <h3>
                <small>Challenge 04</small>Labelling rules that change the words
              </h3>
              <p>
                <b>How DN Designs solved it</b>The launch shoot ran on labels that said &quot;Energy drink&quot;; production labels say
                &quot;Caffeinated Beverage&quot;. DN Designs built a system where descriptors can change without touching the spine, the
                skull or the colour, so compliance never costs the attitude.
              </p>
            </div>
          </li>
          <li>
            <i className="ch-art ch-six ch-three" aria-hidden="true">
              <img src={IMG.skullClassicAllday} alt="" loading="lazy" />
              <img src={IMG.skullWatermelonAllday} alt="" loading="lazy" />
              <img src={IMG.skullTropicalAllday} alt="" loading="lazy" />
            </i>
            <div className="ch-txt">
              <h3>
                <small>Challenge 05</small>One idea across three flavours
              </h3>
              <p>
                <b>How DN Designs solved it</b>DN Designs fixed everything that builds recognition and let only the paint colour and flavour
                name move. Classic, Watermelon and Tropical read as one family, and the next flavour drops in without a redesign.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
