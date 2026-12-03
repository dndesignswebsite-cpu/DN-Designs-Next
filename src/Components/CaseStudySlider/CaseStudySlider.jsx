"use client";

import { useState } from "react";
import "./CaseStudySlider.css";

const caseStudies = [
  {
    id: 1,
    title: "Case Study 01",
    image:
      "https://images.unsplash.com/photo-1569228488691-3e94a47d8f5d?auto=format&fit=crop&w=1170&q=80",
    link: "/case-study/case-study-01",
  },
  {
    id: 2,
    title: "Case Study 02",
    image:
      "https://images.unsplash.com/photo-1554098415-788601c80aef?auto=format&fit=crop&w=1170&q=80",
    link: "/case-study/case-study-02",
  },
  {
    id: 3,
    title: "Case Study 03",
    image:
      "https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=1170&q=80",
    link: "/case-study/case-study-03",
  },
  {
    id: 4,
    title: "Case Study 04",
    image:
      "https://images.unsplash.com/photo-1625297672303-64bf96394e10?auto=format&fit=crop&w=1170&q=80",
    link: "/case-study/case-study-04",
  },
  {
    id: 5,
    title: "Case Study 05",
    image:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1170&q=80",
    link: "/case-study/case-study-05",
  },
];

export default function CaseStudySlider() {
  const [activeSlide, setActiveSlide] = useState(2);

  const handleSlideClick = (index) => {
    setActiveSlide(index);
  };

  return (
    <section className="case-study-section container">
      <div className="case-study-container">
        {caseStudies.map((caseStudy, index) => {
          const isActive = activeSlide === index;

          return (
            <div
              key={caseStudy.id}
              className={`case-study-slide ${
                isActive ? "active" : ""
              }`}
              onClick={() => handleSlideClick(index)}
            >
              <div className="case-study-image-wrapper">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="case-study-image"
                />
              </div>

              <div className="case-study-number">
                <span>#</span>
                <span>{caseStudy.id}</span>
              </div>

              <div className="case-study-content">
                <div>
                  <p className="case-study-label">CASE STUDY</p>

                  <h2>{caseStudy.title}</h2>
                </div>

                <a
                  href={caseStudy.link}
                  className="case-study-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  View Case Study
                  <span>↗</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}