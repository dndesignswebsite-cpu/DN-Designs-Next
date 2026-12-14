
"use client";

import { useState } from "react";
import "./BringingEveryBrandDetailTabs.css";

const BringingEveryBrandDetailTabs = () => {

    const [activeTab, setActiveTab] = useState(0);

    const tabsData = [
        {
            title: "Brand Foundation & Positioning",
            description: "Your brand story, values, audience, personality and place in the market."
        },
        {
            title: "Logo Design & Usage",
            description: "Your logo across different sizes, formats and backgrounds."
        },
        {
            title: "Colour Palette & Typography",
            description: "The colours and typeface details that give your brand its distinct look."
        },
        {
            title: "Visual Language & Iconography",
            description: "Patterns, illustrations, graphics and icons that add character to your brand."
        },
        {
            title: "Brand Voice & Communication",
            description: "The tone and messaging that shape how your brand speaks to people."
        },
        {
            title: "Brand Applications & Packaging",
            description: "Your identity across packaging, marketing materials and digital platforms."
        },
         {
            title: "Brand Dos & Don'ts ",
            description: "What to do and what to avoid, so your brand stays on track. "
        }
    ];

    return (
        <div className="bringing-every-brand-detail-tabs">
            <div className="container">

             

                <div className="bringing-every-brand-detail-tabs-btns">

                    {tabsData.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={
                                activeTab === index
                                    ? "bringing-every-brand-detail-tabs-btn bringing-every-brand-detail-tabs-btn-active"
                                    : "bringing-every-brand-detail-tabs-btn"
                            }
                        >
                            {item.title}
                        </button>
                    ))}

                </div>

                <div className="bringing-every-brand-detail-tabs-content">

                    <h3>
                        {tabsData[activeTab].title}
                    </h3>

                    <p>
                        {tabsData[activeTab].description}
                    </p>

                </div>


            </div>
        </div>
    );
};

export default BringingEveryBrandDetailTabs;
