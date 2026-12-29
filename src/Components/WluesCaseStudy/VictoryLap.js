'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { clamp, prefersStill, progress, isNear, stageOf, onScroll } from './utils';

// Scrolling down moves the track sideways.
export default function VictoryLap() {
  const ref = useRef(null);

  useEffect(() => {
    const lap = ref.current;
    const lanes = lap.querySelector('.lanes'), runner = lap.querySelector('.rail img');
    const [prev, next] = lap.querySelectorAll('.run button');
    if (prefersStill()) return;
    const games = [...lap.querySelector('.games').children].map((el) => [el, el.querySelector('img')]);
    let far = 0;
    let alive = true;

    const run = () => {
      if (!isNear(lap)) return;
      const p = progress(lap), x = p * far;
      lanes.style.transform = `translateX(${-x}px)`;
      for (const [el, img] of games) {
        const k = clamp((el.offsetLeft - x + el.offsetWidth) / (window.innerWidth + el.offsetWidth));
        img.style.transform = `translateX(${(k - 0.5) * -9}%) scale(1.1)`;
        el.classList.toggle('on', el.offsetLeft - x < window.innerWidth * 0.62);
      }
      runner.style.left = p * 100 + '%';
      runner.style.transform = `rotate(10deg) translateY(${-Math.abs(Math.sin(p * 60)) * 10}px)`;
    };
    const measure = () => {
      if (!alive) return;
      far = lanes.scrollWidth - window.innerWidth;
      lap.style.height = far + stageOf(lap) + 'px';
      run();
    };
    const hop = (d) => window.scrollBy({ top: d * window.innerWidth * 0.7, behavior: 'smooth' });
    prev.onclick = () => hop(-1);
    next.onclick = () => hop(1);
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    document.fonts.ready.then(measure);
    const stop = onScroll(run);
    return () => {
      alive = false;
      stop();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, []);

  return (
    <section ref={ref} className="lap pin">
  <div className="stage">
    <div className="lanes" id="lanes">
      <div className="start"><h2>Everything is a victory lap</h2><p className="lead">When a brand idea is strong, it doesn&apos;t have to shout. So we took &quot;only for winners&quot; to seven games and one last lap, and left just a glimpse of Wlue&apos;s in each.</p></div>
      <div className="games" id="games"><article className="game yellow"><figure><img loading="lazy" src={IMG.brandCampaignBadminton} alt="Shuttlecock over a court floor in Wlue's blue, yellow and red" /></figure><div className="say"><h3>Love at first serve</h3><p className="lead">There&apos;s no logo in this one. If blue, yellow and red already say Wlue&apos;s, the colours are doing their job.</p></div></article>
<article className="game green"><figure><img loading="lazy" src={IMG.brandCampaignPickleball} alt="Red pickleball bat with the Wlue's logo, beside a yellow ball and three makhana" /></figure><div className="say"><h3>New court, new crowd</h3><p className="lead">The game is young, and so is the audience we planned for. So the W goes where every rally starts.</p></div></article>
<article className="game red"><figure><img loading="lazy" src={IMG.brandCampaignTennis} alt="Red Wlue's pack spilling makhana on a courtside bench" /></figure><div className="say"><h3>Snack point</h3><p className="lead">We kept the pack for the pause between games. A bench, a bag and a small spill are enough to make you want one.</p></div></article>
<article className="game blue"><figure><img loading="lazy" src={IMG.brandCampaignBasketball} alt="Basketball with the Wlue's logo dropping through a yellow hoop" /></figure><div className="say"><h3>Nothing but W</h3><p className="lead">A mark has to work without its pack. On a moving ball, the W still reads in a second.</p></div></article>
<article className="game yellow"><figure><img loading="lazy" src={IMG.brandCampaignCricket} alt="Batter driving a ball, with Only for winners printed on the leg pad" /></figure><div className="say"><h3>Front foot forward</h3><p className="lead">In India, winning often means cricket. So the line sits on the pad, right behind the shot.</p></div></article>
<article className="game blue"><figure><img loading="lazy" src={IMG.brandCampaignFootball} alt="Footballer balancing a ball that reads Born to win" /></figure><div className="say"><h3>Heads, we win</h3><p className="lead">Three words on a ball, and the brand colours around them. The attitude carries the frame on its own.</p></div></article>
<article className="game red"><figure><img loading="lazy" src={IMG.gamingWButton} alt="Game controller with a glowing yellow W button" /></figure><div className="say"><h3>Press W to win</h3><p className="lead">Winning doesn&apos;t need a field. We changed one button, and the idea belongs to gamers too.</p></div></article>
<article className="game yellow"><figure><img loading="lazy" src={IMG.brandCampaignTrophy} alt="Hand in a yellow sweatband grabbing makhana from a silver trophy on a running track at night" /></figure><div className="say"><h3>Now take your lap</h3><p className="lead">We turned the trophy into a snack bowl. No pack and no logo, just the feeling we planned the whole brand around.</p></div></article>
</div>
    </div>
    <div className="run">
      <div className="rail"><img id="runner" src={IMG.periPeriMakhanaPackaging} alt="" /></div>
      <button id="prev" type="button" aria-label="Back along the track">←</button><button id="next" type="button" aria-label="Forward along the track">→</button>
    </div>
  </div>
    </section>
  );
}
