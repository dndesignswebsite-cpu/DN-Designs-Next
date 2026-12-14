"use client";

import { useState } from "react";
import "./GreatCoffeeDeservesSection.css"
import Link from "next/link";

const GreatCoffeeDeservesSection = () => {
     const [activeTab, setActiveTab] = useState(1);
     const [activeSubTab, setActiveSubTab] = useState("a");
    return (
         <div className="great-coffee-deserves-section">
        <div className="container">

            <h2 className="great-coffee-deserves-section-head">OUR SELECTED WORK: COFFEE BRANDING & PACKAGING</h2>

    <div className="great-coffee-deserves-section-tabs">


     <div className="great-coffee-deserves-section-tabs-all-btn">
      <button onClick={() => setActiveTab(1)}
        className={activeTab === 1 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>1 AM</button>
      <button onClick={() => setActiveTab(2)}
        className={activeTab === 2 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>Been Green</button>
      {/* <button onClick={() => setActiveTab(3)}
        className={activeTab === 3 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>INVRS</button>

        <button onClick={() => setActiveTab(4)}
        className={activeTab === 4 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>INVRS</button>

        <button onClick={() => setActiveTab(5)}
        className={activeTab === 5 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>INVRS</button>

        <button onClick={() => setActiveTab(6)}
        className={activeTab === 6 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>INVRS</button> */}
        </div>

      
        
        {activeTab === 1 &&
         <div className="row great-coffee-deserves-section-tab-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-7 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Selected-Work-1AM.webp" className="img-fluid" alt="	1AM coffee brand identity and packaging design"></img>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-5 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                    <div>
                    <h3 className="great-coffee-deserves-section-tab-col-head">1AM</h3>



                    <div className="great-coffee-deserves-section-sub-tabs-all-btn">
                    <button onClick={() => setActiveSubTab("a")} className={activeSubTab === "a" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE BRIEF</button>
                    <button onClick={() => setActiveSubTab("b")} className={activeSubTab === "b" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE DESIGN</button>
                    </div>

                    {activeSubTab === "a" && 
                    <ul className="sub-tab-list">
                        <li className="sub-tab-list-item"><b>The Brand:</b> 1 AM is a cold coffee brand for people whose best work begins when the world goes quiet. Coffee is the medium, but the real product is momentum.</li>

                        <li className="sub-tab-list-item"><b>The Idea:</b> 1 AM isn't a time on the clock; it's a state of mind. It speaks to founders, creators, gamers and coders who don't wait for inspiration; they chase it.</li>

                        <li className="sub-tab-list-item"><b>The Challenge:</b> While other cold coffee brands stayed functional and familiar, 1 AM had to turn an hour into an identity, one that stands out on a crowded chiller shelf.</li>
                    </ul> 
                    }

                    {activeSubTab === "b" && 
                    <ul className="sub-tab-list">

                        <li className="sub-tab-list-item"><b>Logo:</b> A clock-cue wordmark that reads like a timestamp and a statement. Radiating strokes add energy, suggesting a ticking clock, a spark of inspiration and a mind switched on.</li>

                        <li className="sub-tab-list-item"><b>Visual Identity:</b> Bold condensed typography, a handwritten "Coffee" accent and a high-impact colour palette, built to be loud, not messy. The same design language runs across the website, social and merchandise.</li>

                        <li className="sub-tab-list-item"><b>Packaging:</b> We didn't design a can; we designed a mini billboard. Five SKUs follow one system, with the flavour name dominant and one distinct colour per variant. Minimal design, maximum shelf presence.</li> 
                    </ul> 
                    }

                    </div>

                   <Link className="view-full-case-study-btn-link" href="/case-studies/1am">
                   <span className="view-full-case-study-btn">
                    VIEW FULL CASE STUDY
                   </span>
                   </Link>
        



                </div>
            </div>
         </div>
         }




         {/* 2 */}
                 {activeTab === 2 &&
         <div className="row great-coffee-deserves-section-tab-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-7 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Selected-Work-Been-Green.webp" className="img-fluid" alt="Been Green coffee brand identity and packaging design"></img>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-5 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                    <div>
                    <h3 className="great-coffee-deserves-section-tab-col-head">Been Green</h3>



                    <div className="great-coffee-deserves-section-sub-tabs-all-btn">
                    <button onClick={() => setActiveSubTab("a")} className={activeSubTab === "a" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE BRIEF</button>
                    <button onClick={() => setActiveSubTab("b")} className={activeSubTab === "b" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE DESIGN </button>
                    </div>

                    {activeSubTab === "a" && 
                    <ul className="sub-tab-list">
                        <li className="sub-tab-list-item"><b>The Brand:</b> Been Green is a functional green coffee brand for people who want their daily cup to do more than wake them up. It turns a familiar habit into a healthier choice, one cup at a time. </li>

                        <li className="sub-tab-list-item"><b>The Challenge:</b> Been Green needed an identity that could carry more than one product. It had to feel premium to urban, health-conscious adults, stay affordable for Indian homes, and stretch easily across the future healthy range. </li>

                        <li className="sub-tab-list-item"><b>The Idea:</b> For Been Green, green is a mindset, not just a colour or an ingredient. The brand stands for choosing better without making a fuss about it, and the name carries that promise into everything it does. </li>
                    </ul> 
                    }

                    {activeSubTab === "b" && 
                    <ul className="sub-tab-list">

                        <li className="sub-tab-list-item"><b>Logo:</b> A stacked serif wordmark paired with a steaming cup with plant stems running through it, plus leaves tucked into the "G" and the "N". It's premium and understated, and it ties coffee to nature at a glance. </li>

                        <li className="sub-tab-list-item"><b>Visual Identity:</b> Earthy colours, hand-drawn plantation hills and an illustrated coffee picker give the brand a premium yet approachable feel. That warmth runs through the website and all brand collateral. </li>

                        <li className="sub-tab-list-item"><b>Packaging:</b> Made for everyday Indian homes, the packaging pairs single-serve sachets with a compact carton, so it's easy to use and kind on the pocket. Three SKUs follow one system, each with its own colour and a benefit grid on the front that reads at a glance. </li> 
                    </ul> 
                    }

                    </div>

                   {/* <Link className="view-full-case-study-btn-link" href="/">
                   <span className="view-full-case-study-btn">
                    VIEW FULL CASE STUDY
                   </span>
                   </Link> */}
        



                </div>
            </div>
         </div>
         }

         </div>
      

        </div>
      

    </div>
    );
}

export default GreatCoffeeDeservesSection;
