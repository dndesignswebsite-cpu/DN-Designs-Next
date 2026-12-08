
"use client";

import { useState } from "react";
import "./OurCoffeeBranding.css";

const OurCoffeeBranding = ({accordionData}) => {
  const [activeItem, setActiveItem] = useState(0);

//   const accordionData = [
//     {
//       title: "Brand Strategy & Positioning",
//       content: "We start with the big questions: Who you're for, where you fit in the market and what makes your coffee brand different from the one next to it."
//     },
//     {
//       title: "Brand Naming & Taglines",
//       content: "We create memorable brand names and taglines that communicate your coffee brand's personality."
//     },
//     {
//       title: "Coffee Brand Identity Design",
//       content: "We build distinctive visual identities that make your coffee brand recognizable."
//     },
//   ];

  return (
    <div className="our-coffee-branding">
      <div className="">

        {accordionData.map((item, index) => (

          <div
            className={`our-coffee-branding-item ${
              activeItem === index ? "active" : ""
            }`}
            key={index}
          >

            <button
              className="our-coffee-branding-question"
              onClick={() =>
                setActiveItem(activeItem === index ? null : index)
              }
            >
              {item.title}

              <span>
                {activeItem === index ? "−" : "+"}
              </span>
            </button>

            <div className="our-coffee-branding-answer">
              <div className="our-coffee-branding-answer-inner">
                {item.content}
              </div>
            </div>

          </div>

        ))}

      </div>
    </div>
  );
};

export default OurCoffeeBranding;
