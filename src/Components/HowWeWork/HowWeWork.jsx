"use client";

import { useEffect, useRef, useState } from "react";
import "./HowWeWork.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const TEXT =
  ["Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
    "Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
    "Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
    "Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
    "Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
    "Every project begins with understanding your business objectives, marketing priorities and what you want social media to achieve every project begins with understanding your business objectives, marketing priorities.",
  ];

const STEPS = [
  { id: "01", title: "Goals", text: TEXT[0] },
  { id: "02", title: "Audience", text: TEXT[1] },
  { id: "03", title: "Strategy", text: TEXT[2] },
  { id: "04", title: "Calendar", text: TEXT[3] },
  { id: "05", title: "Launch", text: TEXT[4] },
  { id: "06", title: "Report", text: TEXT[5] },
];

/* where (fraction of viewport height, from the top) a step becomes "active".
   smaller number = step activates LATER (it has to scroll higher first) */
const READ_LINE =0.23;

/* how long the black line takes to grow (ms) and the small wait before it starts */
const GROW_MS = 1500;
const GROW_DELAY_MS = 150;

export default function HowWeWork() {
  const listRef = useRef(null);
  const barRef = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);

  /* 1. find which step is active while scrolling */
  useEffect(() => {
    let raf = null;

    const measure = () => {
      raf = null;
      const line = window.innerHeight * READ_LINE;
      let next = 0;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* 2. black line: jump to the active step, then grow small -> full */
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = null;

    const place = (animate) => {
      const item = itemRefs.current[active];
      if (!item) return;
      const top = item.offsetTop;
      const full = item.offsetHeight;

      // start: no transition, zero height at the new step's top
      bar.style.transition = "none";
      bar.style.transform = `translateY(${top}px)`;

      if (!animate || reduce) {
        bar.style.height = `${full}px`;
        return;
      }

      bar.style.height = "0px";
      void bar.offsetHeight; // force reflow so the next change animates

      // grow: top stays fixed, height goes 0 -> full
      timer = setTimeout(() => {
        bar.style.transition = `height ${GROW_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        bar.style.height = `${full}px`;
      }, GROW_DELAY_MS);
    };

    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return (
    <section className="hww" id="how-we-work">
      <div className="hww__inner">
        {/* LEFT: sticky on desktop */}
        <div className="hww__left">
          <div className="hww__sticky">
            <h2 className="hww__heading">How we work</h2>
            <p className="hww__intro">
              Building a brand from scratch takes more than a great product. At
              DN Designs, we bring branding, creative content and social media
              marketing together to create a consistent brand presence from day
              one.
            </p>

            <a href="#contact" className="hww__btn">
              <span>Start Your Project <FontAwesomeIcon
          icon={faArrowRight}
          className="fontAwesomeIcon-right-arrow"
        /></span>
              
            </a>
          </div>
        </div>

        {/* RIGHT: scrolling steps */}
        <div className="hww__right" ref={listRef}>
          <span className="hww__track" aria-hidden="true">
            <span className="hww__bar" ref={barRef} />
          </span>

          <ol className="hww__list">
            {STEPS.map((step, i) => (
            <li
              key={step.id}
              ref={(el) => (itemRefs.current[i] = el)}
              className={`hww__item${i === active ? " is-active" : ""}`}
            >
              <span className="hww__num">{step.id}</span>
              <div className="hww__body">
                <h3 className="hww__title">{step.title}</h3>
                <p className="hww__text">{step.text}</p>
              </div>
            </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}