import React from 'react';
import TalkToUs from '../TalkToUs/TalkToUs';
import "./SocialMediaPageHero.css"

const SocialMediaPageHero = ({heroLabel,heroHead, heroParaDesc, pageHeroimgurl}) => {
    return (
        <div>
             {/* fnb page hero */}
      <section className="fnb-page-hero">
        <div className="container">
          <div className="row">

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="fnb-page-hero-content-col">
                <p className="fnb-page-hero-content-col-label-para">{heroLabel}</p>
                <h1 className="fnb-page-hero-content-col-head">{heroHead} </h1>
                <p className="fnb-page-hero-content-col-desc-para">
                  {heroParaDesc}
                </p>
                <div className="fnb-page-hero-content-cta-div">
                    <TalkToUs/>
                    
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                {/* <div className="fnb-page-hero-img-col">
                    <img src={pageHeroimgurl} className="img-fluid fnb-page-hero-img-col-img" alt="DN Designs served industries"></img>
                </div> */}
                 <div className="row g-2">
                    <div className="col">
                        <img src={pageHeroimgurl[0]} className="img-fluid" alt="DN Designs served industries"></img>

                        <img src={pageHeroimgurl[1]} className="img-fluid mt-2" alt="DN Designs served industries"></img>
                    </div>
                    <div className="col">
                        {/* <img src={pageHeroimgurl[2]} className="img-fluid" alt="DN Designs served industries"></img> */}

                         {pageHeroimgurl[2][0] === "video" ? (
        <video
            src={pageHeroimgurl[2][1]}
            className="img-fluid"
            autoPlay
            muted
            loop
            playsInline
        />
    ) : pageHeroimgurl[2][0] === "img" ? (
        <img
            src={pageHeroimgurl[2][1]}
            className="img-fluid"
            alt="DN Designs served industries"
        />
    ) : null}




                        <img src={pageHeroimgurl[3]} className="img-fluid mt-2" alt="DN Designs served industries"></img>
                    </div>
                    <div className="col">
                        <img src={pageHeroimgurl[4]} className="img-fluid" alt="DN Designs served industries"></img>
                        <img src={pageHeroimgurl[5]} className="img-fluid mt-2" alt="DN Designs served industries"></img>
                    </div>
                </div>

            </div>

          </div>
        </div>
      </section>
        </div>
    );
}

export default SocialMediaPageHero;
