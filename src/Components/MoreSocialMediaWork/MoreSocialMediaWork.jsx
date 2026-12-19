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
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/one-am-social-media-end-the-trend.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },


   {
    id: 2,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/one-am-video-social-meida-kashmir-hills.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },

   {
    id: 3,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/one-am-social-media--ice-kashmir-img-1.jpg",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/one-am-social-media--ice-kashmir-img-2.jpg",
      },
        {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/one-am-social-media--ice-kashmir-img-3.jpg",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/one-am-social-media--ice-kashmir-img-4.jpg",
      },
        {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/one-am-social-media--ice-kashmir-img-5.jpg",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp",
      },
     
    ],
  },


   {
    id: 4,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/02_naming-and-messaging.webp",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp",
      },
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/Can-2-1.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },
  // Add more posts here
];


const moreReelsNeuzen = [
  {
    id: 1,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/02_naming-and-messaging.webp",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp",
      },
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/Can-2-1.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },


   {
    id: 2,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/one-am-video-social-meida-kashmir-hills.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },

   {
    id: 3,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/02_naming-and-messaging.webp",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp",
      },
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/Can-2-1.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },


   {
    id: 4,
    username: "drink1am",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/drink1am",
    instagramLink: "https://www.instagram.com/drink1am/reels/",

    media: [
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/02_naming-and-messaging.webp",
      },
      {
        type: "image",
        src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp",
      },
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/Can-2-1.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },
  // Add more posts here
];

    return (
        <div>


            <div className="more-social-media-button-div">
      <button onClick={() => setActiveTab(1)}
        className={activeTab === 1 ? "more-social-media-button more-social-media-button-active" : "more-social-media-button"}>1 AM</button>
      <button onClick={() => setActiveTab(2)}
        className={activeTab === 2 ? "more-social-media-button more-social-media-button-active" : "more-social-media-button-btn"}>Been Green</button>
        </div>


        {activeTab === 1 &&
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
                    <MoreTopPostsReels reels={moreReelsOneAm} />
            </div>
         </div>
         }





        </div>
    );
}

export default MoreSocialMediaWork;
