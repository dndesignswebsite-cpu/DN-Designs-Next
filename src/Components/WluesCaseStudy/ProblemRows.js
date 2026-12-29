'use client';

/* eslint-disable @next/next/no-img-element */
import { IMG } from './data';
import { useEffect, useRef } from 'react';
import { wakeOnTouch } from './utils';

// The three problems (before) and the same three crossed out (after).
export default function ProblemRows({ won = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const rows = ref.current.querySelectorAll('.row');
    const stopWake = wakeOnTouch(rows);
    if (!won) return stopWake;
    // Each beaten problem gets crossed out as you reach it
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('hit');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -30% 0px' }
    );
    rows.forEach((r) => io.observe(r));
    return () => {
      stopWake();
      io.disconnect();
    };
  }, [won]);

  if (won) {
    return (
      <section ref={ref} className="beat won band" id="won">
  <h2>Three branding problems, beaten</h2>
  <div className="row" style={{ '--c': 'var(--yellow)' }}><h3><s>The old image</s></h3><p className="lead">Makhana now wears a superhero&apos;s emblem. It looks like something you show your friends, not something you&apos;re told to eat.</p><img src={IMG.m5} alt="" /></div>
  <div className="row" style={{ '--c': 'var(--red)', '--on': '#fff' }}><h3><s>The crowded aisle</s></h3><p className="lead">One flavour, one colour, one huge word. Each pack is easy to spot and hard to ignore, and the can gives the range a premium step up.</p><img src={IMG.chilli} alt="" /></div>
  <div className="row" style={{ '--c': 'var(--green)' }}><h3><s>The fine balance</s></h3><p className="lead">The big type sells the fun and the small type states the facts, so the clean ingredients are always there without taking over.</p><img src={IMG.jalapeno} alt="" /></div>
  <p className="big">Wlue&apos;s now has a makhana brand that belongs in a young room, and a packaging system that is ready for whatever it launches next.</p>
      </section>
    );
  }
  return (
    <section ref={ref} className="beat band" id="problems">
  <h2>Three branding problems to beat</h2>
  <div className="row" style={{ '--c': 'var(--yellow)' }}><h3>The old image</h3><p className="lead">Makhana was filed under fasting, health advice and grandparents. We had to break that picture before we could sell a single flavour.</p><img src={IMG.m5} alt="" /></div>
  <div className="row" style={{ '--c': 'var(--red)', '--on': '#fff' }}><h3>The crowded aisle</h3><p className="lead">Chips and nachos already own the snack shelf with loud colours and big names. Polite snack packaging would disappear between them.</p><img src={IMG.chilli} alt="" /></div>
  <div className="row" style={{ '--c': 'var(--green)' }}><h3>The fine balance</h3><p className="lead">Too healthy, and it looks boring. Too loud, and nobody believes it&apos;s good for you. The brand identity had to hold both.</p><img src={IMG.jalapeno} alt="" /></div>
    </section>
  );
}
