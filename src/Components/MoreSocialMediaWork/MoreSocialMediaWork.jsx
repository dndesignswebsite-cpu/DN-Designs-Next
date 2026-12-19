"use client"

import { useState } from "react";
import "./MoreSocialMediaWork.css"
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import MoreTopPostsReels from "./MoreTopPostsReelsMoreSocial/MoreTopPostsReels";

const MoreSocialMediaWork = () => {
     const [activeTab, setActiveTab] = useState(1);

    
const moreReelsOneAm = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/DaffIqYOe4l/",
  },
  {
    id: 2,
    url: "https://www.instagram.com/reel/DgpgkPENPna/",
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/DaptmeJGXHC/",
  },
  {
    id: 4,
    url: "https://www.instagram.com/p/De_wOdaGalz/",
  }
];


const moreReelsNeuzen = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/Dg2faiEyLbI/",
  },
  {
    id: 2,
    url: "https://www.instagram.com/p/DgXoQYYTuI_/",
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/Dguvaj3MfbL/",
  },
  {
    id: 4,
    url: "https://www.instagram.com/p/Dg7npd1Ss9G/",
  }
];


const moreReelsEven = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/Dgpr2_shLRS/",
  },
  {
    id: 2,
    url: "https://www.instagram.com/reel/Dgz5OKxzEUI/",
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/DgXlnSCTjFY/",
  },
  {
    id: 4,
    url: "https://www.instagram.com/p/DgcuAuuk97Q/",
  }
];


const moreReelsOxpiz = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/DgSObWVT1PO/",
  },
  {
    id: 2,
    url: "https://www.instagram.com/reel/DgPxqwfzAGc/",
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/DgpfSxDk5V0/",
  },
  {
    id: 4,
    url: "https://www.instagram.com/p/Dgcod5Fkzct/",
  }
];


const moreReelsLetsSupp = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/DVN4IgIE2_1/",
  },
  {
    id: 2,
    url: "https://www.instagram.com/p/DYhWP6gTkFP/",
  },
  {
    id: 3,
    url: "https://www.instagram.com/p/DgUyVPkk9uF/",
  },
  {
    id: 4,
    url: "https://www.instagram.com/p/DevthpLk-2p/",
  }
];



    return (
        <div>


        
<div className="more-social-media-button-div">

  <button
    type="button"
    onClick={() => setActiveTab(1)}
    className={`more-social-media-button ${
      activeTab === 1 ? "more-social-media-button-active" : ""
    }`}
  >
    1 AM
  </button>

  <button
    type="button"
    onClick={() => setActiveTab(2)}
    className={`more-social-media-button ${
      activeTab === 2 ? "more-social-media-button-active" : ""
    }`}
  >
    NEUZEN
  </button>

  <button
    type="button"
    onClick={() => setActiveTab(3)}
    className={`more-social-media-button ${
      activeTab === 3 ? "more-social-media-button-active" : ""
    }`}
  >
    EVEN
  </button>

  <button
    type="button"
    onClick={() => setActiveTab(4)}
    className={`more-social-media-button ${
      activeTab === 4 ? "more-social-media-button-active" : ""
    }`}
  >
    OXPIZ
  </button>

  <button
    type="button"
    onClick={() => setActiveTab(5)}
    className={`more-social-media-button ${
      activeTab === 5 ? "more-social-media-button-active" : ""
    }`}
  >
    LET'S SUPP
  </button>

</div>



        {activeTab === 1 &&
         <div className="row more-social-media-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                <div className="more-social-media-row-col">
                    <div className="more-social-media-row-col-logo-div">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="img-fluid more-social-media-row-col-logo"></img>
                        <p className="more-social-media-row-col-logo-div-para">1AM <br></br><span className="more-social-media-row-col-logo-div-para-span">wellness drink  |  since 2021</span></p>
                    </div>
                    <h3 className="what-we-do-head">What we did</h3>
                    <p className="what-we-do-para">Bringing a fresh perspective to functional drinks, focus and mental clarity.</p>
                    <div className="what-we-do-points-div">
                        <span className="what-we-do-point">Reels</span>
                        <span className="what-we-do-point">Creative</span>
                        <span className="what-we-do-point">Strategy</span>
                    </div>
                    <div className="what-we-do-cta-div">
                        <Link className="what-we-do-cta-div-link" href="/">
                        <span className="what-we-do-cta-div-link-span">View on Instagram <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            /></span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4">
                  <MoreTopPostsReels reels={moreReelsOneAm} />
            </div>
         </div>
         }


          {activeTab === 2 &&
         <div className="row more-social-media-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                <div className="more-social-media-row-col">
                    <div className="more-social-media-row-col-logo-div">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="img-fluid more-social-media-row-col-logo"></img>
                        <p className="more-social-media-row-col-logo-div-para">NEUZEN <br></br><span className="more-social-media-row-col-logo-div-para-span">wellness drink  |  since 2021</span></p>
                    </div>
                    <h3 className="what-we-do-head">What we did</h3>
                    <p className="what-we-do-para">Bringing a fresh perspective to functional drinks, focus and mental clarity.</p>
                    <div className="what-we-do-points-div">
                        <span className="what-we-do-point">Reels</span>
                        <span className="what-we-do-point">Creative</span>
                        <span className="what-we-do-point">Strategy</span>
                    </div>
                    <div className="what-we-do-cta-div">
                        <Link className="what-we-do-cta-div-link" href="/">
                        <span className="what-we-do-cta-div-link-span">View on Instagram <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            /></span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4">
                    <MoreTopPostsReels reels={moreReelsNeuzen} />
            </div>
         </div>
         }



           {activeTab === 3 &&
         <div className="row more-social-media-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                <div className="more-social-media-row-col">
                    <div className="more-social-media-row-col-logo-div">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="img-fluid more-social-media-row-col-logo"></img>
                        <p className="more-social-media-row-col-logo-div-para">EVEN<br></br><span className="more-social-media-row-col-logo-div-para-span">wellness drink  |  since 2021</span></p>
                    </div>
                    <h3 className="what-we-do-head">What we did</h3>
                    <p className="what-we-do-para">Bringing a fresh perspective to functional drinks, focus and mental clarity.</p>
                    <div className="what-we-do-points-div">
                        <span className="what-we-do-point">Reels</span>
                        <span className="what-we-do-point">Creative</span>
                        <span className="what-we-do-point">Strategy</span>
                    </div>
                    <div className="what-we-do-cta-div">
                        <Link className="what-we-do-cta-div-link" href="/">
                        <span className="what-we-do-cta-div-link-span">View on Instagram <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            /></span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4">
                    <MoreTopPostsReels reels={moreReelsEven} />
            </div>
         </div>
         }



          {/* oxpiz */}
           {activeTab === 4 &&
         <div className="row more-social-media-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                <div className="more-social-media-row-col">
                    <div className="more-social-media-row-col-logo-div">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="img-fluid more-social-media-row-col-logo"></img>
                        <p className="more-social-media-row-col-logo-div-para">OXPIZ <br></br><span className="more-social-media-row-col-logo-div-para-span">wellness drink  |  since 2021</span></p>
                    </div>
                    <h3 className="what-we-do-head">What we did</h3>
                    <p className="what-we-do-para">Bringing a fresh perspective to functional drinks, focus and mental clarity.</p>
                    <div className="what-we-do-points-div">
                        <span className="what-we-do-point">Reels</span>
                        <span className="what-we-do-point">Creative</span>
                        <span className="what-we-do-point">Strategy</span>
                    </div>
                    <div className="what-we-do-cta-div">
                        <Link className="what-we-do-cta-div-link" href="/">
                        <span className="what-we-do-cta-div-link-span">View on Instagram <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            /></span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4">
                    <MoreTopPostsReels reels={moreReelsOxpiz} />
            </div>
         </div>
         }


 {/* lets supp */}
           {activeTab === 5 &&
         <div className="row more-social-media-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                <div className="more-social-media-row-col">
                    <div className="more-social-media-row-col-logo-div">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="img-fluid more-social-media-row-col-logo"></img>
                        <p className="more-social-media-row-col-logo-div-para">Let's Supp <br></br><span className="more-social-media-row-col-logo-div-para-span">wellness drink  |  since 2021</span></p>
                    </div>
                    <h3 className="what-we-do-head">What we did</h3>
                    <p className="what-we-do-para">Bringing a fresh perspective to functional drinks, focus and mental clarity.</p>
                    <div className="what-we-do-points-div">
                        <span className="what-we-do-point">Reels</span>
                        <span className="what-we-do-point">Creative</span>
                        <span className="what-we-do-point">Strategy</span>
                    </div>
                    <div className="what-we-do-cta-div">
                        <Link className="what-we-do-cta-div-link" href="/">
                        <span className="what-we-do-cta-div-link-span">View on Instagram <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            /></span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4">
                    <MoreTopPostsReels reels={moreReelsLetsSupp} />
            </div>
         </div>
         }







        </div>
    );
}

export default MoreSocialMediaWork;
