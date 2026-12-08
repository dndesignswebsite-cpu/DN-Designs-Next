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

            <h2 className="great-coffee-deserves-section-head">Great Coffee Deserves Great Branding and Packaging</h2>

    <div className="great-coffee-deserves-section-tabs">


     <div className="great-coffee-deserves-section-tabs-all-btn">
      <button onClick={() => setActiveTab(1)}
        className={activeTab === 1 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>POURR</button>
      <button onClick={() => setActiveTab(2)}
        className={activeTab === 2 ? "great-coffee-deserves-section-tab-btn great-coffee-deserves-section-tab-btn-active" : "great-coffee-deserves-section-tab-btn"}>1AM</button>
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
                <img src="https://dndesigns.co.in/uploads/pages/Branding_for_Pune_Growing_Business_Landscape.webp" className="img-fluid"></img>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-5 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                    <div>
                    <h3 className="great-coffee-deserves-section-tab-col-head">1AM SLIDESHOW</h3>



                    <div className="great-coffee-deserves-section-sub-tabs-all-btn">
                    <button onClick={() => setActiveSubTab("a")} className={activeSubTab === "a" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE BRIEF</button>
                    <button onClick={() => setActiveSubTab("b")} className={activeSubTab === "b" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE RESULT</button>
                    </div>

                    {activeSubTab === "a" && 
                    <ul className="sub-tab-list">
                        <li className="sub-tab-list-item">Coffee is the medium. Momentum is the mindset. 1AM needed an identity that could capture the spirit of people who work, create and chase ideas long after the day winds down.</li>

                        <li className="sub-tab-list-item">From founders building their next big idea to creators, gamers and thinkers following their own pace, 1AM was created for a generation that doesn't work by the clock.</li>

                        <li className="sub-tab-list-item">The challenge was to make 1AM more than a name. A clock-inspired wordmark, minimal monochrome palette and distinctive graphic elements came together to turn a timestamp into a brand statement.</li>
                    </ul> 
                    }

                    {activeSubTab === "b" && 
                    <ul className="sub-tab-list">

                        <li className="sub-tab-list-item">The challenge was to make 1AM more than a name. A clock-inspired wordmark, minimal monochrome palette and distinctive graphic elements came together to turn a timestamp into a brand statement.</li>

                        <li className="sub-tab-list-item">Coffee is the medium. Momentum is the mindset. 1AM needed an identity that could capture the spirit of people who work, create and chase ideas long after the day winds down.</li>

                        <li className="sub-tab-list-item">From founders building their next big idea to creators, gamers and thinkers following their own pace, 1AM was created for a generation that doesn't work by the clock.</li> 
                    </ul> 
                    }

                    </div>

                   <Link className="view-full-case-study-btn-link" href="/">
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
                <img src="https://dndesigns.co.in/uploads/pages/AStrategicBrandingProcessThatBringsYourVisiontolife.webp" className="img-fluid"></img>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-5 mt-4">
                <div className="great-coffee-deserves-section-tab-col">
                    <div>
                    <h3 className="great-coffee-deserves-section-tab-col-head">Pour</h3>



                    <div className="great-coffee-deserves-section-sub-tabs-all-btn">
                    <button onClick={() => setActiveSubTab("a")} className={activeSubTab === "a" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE BRIEF</button>
                    <button onClick={() => setActiveSubTab("b")} className={activeSubTab === "b" ? "great-coffee-deserves-section-sub-tab-btn great-coffee-deserves-section-sub-tab-btn-active" : "great-coffee-deserves-section-sub-tab-btn"}>THE RESULT</button>
                    </div>

                    {activeSubTab === "a" && 
                    <ul className="sub-tab-list">
                        <li className="sub-tab-list-item">Coffee is the medium. Momentum is the mindset. 1AM needed an identity that could capture the spirit of people who work, create and chase ideas long after the day winds down.</li>

                        <li className="sub-tab-list-item">From founders building their next big idea to creators, gamers and thinkers following their own pace, 1AM was created for a generation that doesn't work by the clock.</li>

                        <li className="sub-tab-list-item">The challenge was to make 1AM more than a name. A clock-inspired wordmark, minimal monochrome palette and distinctive graphic elements came together to turn a timestamp into a brand statement.</li>
                    </ul> 
                    }

                    {activeSubTab === "b" && 
                    <ul className="sub-tab-list">

                        <li className="sub-tab-list-item">The challenge was to make 1AM more than a name. A clock-inspired wordmark, minimal monochrome palette and distinctive graphic elements came together to turn a timestamp into a brand statement.</li>

                        <li className="sub-tab-list-item">Coffee is the medium. Momentum is the mindset. 1AM needed an identity that could capture the spirit of people who work, create and chase ideas long after the day winds down.</li>

                        <li className="sub-tab-list-item">From founders building their next big idea to creators, gamers and thinkers following their own pace, 1AM was created for a generation that doesn't work by the clock.</li> 
                    </ul> 
                    }

                    </div>

                   <Link className="view-full-case-study-btn-link" href="/">
                   <span className="view-full-case-study-btn">
                    VIEW FULL CASE STUDY
                   </span>
                   </Link>
        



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
