

import OurWorkToggle from "./OurWorkToggle";
import "./OurWorkHomeSection.css";
import Image from "next/image";
import PureluxVideo from "./PureluxVideo";


export default function OurWorkHomeSection() {
  const imageUrl = "https://dndesigns.co.in/uploads/pages/";


  return (
    <section className="our-work">
      <div className="container-fluid">
        <h2 className="text-center mb-4">
          Brands  <span className="every-pr">We’ve Built</span>
        </h2>

        <div id="always-visible">
          <div className="row our-work-row">
            <div className="col-sm-12 col-md-6 our-work-div-unit">
              <div className="imag-cont">
                

                {/* <Image
                  src={imageUrl + "enlite graphic.webp"}
                  alt="blog"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                /> */}
                <video src="https://dndesigns.co.in/uploads/videos/Can-2-1.mp4" playsInline loop muted autoPlay></video>

                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">Rithm's Enlite</div>
                  <p className="Pras">Bubbles with benefits</p>
                </div>
              </div>
            </div>



           

             <div className="col-sm-12 col-md-3 col-lg-3 our-work-div-unit mt-lg-0">
                <div className="imag-cont">
                {/* <img src={imageUrl + "kalprishi.webp"} alt="demo" /> */}
                 <Image
                  src="https://dndesigns.co.in/uploads/pages/newrowshowmoresectionmiatra.jpg.jpeg"
                  alt="Miatra Mithila makhana snack packaging"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title"> Miatra</div>
                  <p className="Pras">Mithila’s Makhana, Made for Modern Snacking</p>
                </div>
              </div>
              </div>


            <div className="col-sm-12 col-md-3 our-work-div-unit">
              <div className="imag-cont">
                

                <Image
                  src={imageUrl + "brrat.jpg"}
                  alt="BRRAT beverage branding and packaging"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">BRRAT</div>
                  <p className="Pras">Sip the Chaos. Stay a Brrat</p>
                </div>
              </div>
            </div>
          </div>

          <div className="row our-work-row">
            <div className="col-sm-12 col-md-3">
              <div className="imag-cont">
                {/* <video className="img-fluid" autoPlay muted loop playsInline>
                  <source
                    src="https://dndesigns.co.in/uploads/videos/the bobalist video.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video> */}
                <img src="https://dndesigns.co.in/uploads/pages/fecchi-protien-in-jelly-form.jpg.jpeg" className="img-fluid"></img>
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">Feechi</div>
                  <p className="Pras">Rip. Squeeze. Eat.</p>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-6 our-work-div-unit">
              <div className="imag-cont">
                {/* <img src={imageUrl + "nature-balance (1).webp"} alt="demo" /> */}

                 {/* <Image
                  src={imageUrl + "nature-balance (1).webp"}
                  alt="blog"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                /> */}
                <video className="img-fluid" autoPlay muted loop playsInline>
                    <source
                      src="https://dndesigns.co.in/uploads/videos/threeSistersVideo.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">3 sisters</div>
                  <p className="Pras">Taste the Freedom to Celebrate
</p>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-3 our-work-div-unit">
              <div className="imag-cont">
                {/* <img src={imageUrl + "VEIKK.webp"} alt="demo" /> */}

                 <Image
                  src={imageUrl + "VEIKK.webp"}
                  alt="Veikk product photography by DN Designs"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">Veikk</div>
                  <p className="Pras">Photography</p>
                </div>
              </div>
            </div>
          </div>

          <div className="row our-work-row">
            <div className="col-sm-12 col-md-12 col-lg-6">
<div className="purelux-video-component">
{/* <PureluxVideo/> */}
<PureluxVideo vidoeUrl="https://dndesigns.co.in/uploads/videos/IMG_1884.mp4" title="Pureluxe" desc="Where Purity Meets Power"/>
</div>
            </div>
            <div className="col-sm-12 col-md-12 col-lg-6 our-work-div-unit our-work-div-unit-purelux">
             <div className="imag-cont">
                  {/* <img src={imageUrl + "i orgainc gif.gif"} alt="demo" /> */}

                    <Image
                 src={imageUrl + "lets (1).webp"}
                  alt="Let's Supp wellness supplement range packaging"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Let's Supp</div>
                    <p className="Pras">Complete Wellness, Simplified</p>
                  </div>
                </div>
            </div>
          </div>
        </div>

        {/* Hidden content (SEO-rendered but hidden by default) */}
        <div id="more-content" style={{ display: "none" }}>
          {/*  Still server-rendered for SEO */}
          <div>
            <div className="row our-work-row">

            

                 <div className="col-sm-12 col-md-6 col-lg-6  mt-lg-0">
                <div className="imag-cont">
                 
                   <Image
                  src="https://dndesigns.co.in/uploads/pages/showmoresectionkozu-home.jpg.jpeg"
                  alt="Kozu hydration and energy drink packaging"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Kozu</div>
                    <p className="Pras">Hydration Meets Energy</p>
                  </div>
                </div>

          
              </div>



              <div className="col-sm-12 col-md-3 our-work-div-unit">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "i organic.webp"} alt="demo" /> */}
                   <Image
                  src={imageUrl + "i organic.webp"}
                  alt="iOrganic food product packaging"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">iOrganic</div>
                    <p className="Pras">Ideal food for you</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 our-work-div-unit">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "koshish.webp"} alt="demo" /> */}
                    <Image
                 src={imageUrl + "koshish.webp"}
                  alt="Koshish brand design themed on 'Vasudhaiva Kutumbakam'"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Koshish</div>
                    <p className="Pras">Vasudhaiva Kutumvakam</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="row our-work-row">

             


              {/* <div className="col-sm-12 col-md-3 col-lg-3 our-work-div-unit  mt-lg-0">
                
                    <div className="purelux-video-component">
<PureluxVideo vidoeUrl="https://dndesigns.co.in/uploads/videos/homepageshowmoresectionnewrowForwebsite2.mp4" title="Doodh Soda" desc="India's First Milk-Based Soda"/>
</div>
              </div> */}

              <div className="col-sm-12 col-md-3 our-work-div-unit">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "smartyums graphic.webp"} alt="demo" /> */}

                   <Image
                 src={imageUrl + "smartyums graphic.webp"}
                  alt="Smart Yums food packaging design"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Smart Yums</div>
                    <p className="Pras">Food of the Future</p>
                  </div>
                </div>
              </div>


              <div className="col-sm-12 col-md-6 our-work-div-unit">
                <div className="imag-cont">
                  <video className="img-fluid" autoPlay muted loop playsInline>
                    <source
                      src="https://dndesigns.co.in/uploads/videos/qualiteq website.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Qualiteq</div>
                    <p className="Pras">Because your vision needs precision</p>
                  </div>
                </div>
              </div>


              

              <div className="col-sm-12 col-md-3 col-lg-3 our-work-div-unit  mt-lg-0">
                
                    <div className="purelux-video-component">
<PureluxVideo vidoeUrl="https://dndesigns.co.in/uploads/videos/homepageshowmoresectionnewrowForwebsite2.mp4" title="Doodh Soda" desc="India's First Milk-Based Soda"/>
</div>
              </div>
            </div>

            <div className="row our-work-row">
              <div className="col-sm-12 col-md-6">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "Wlues graphic.webp"} alt="demo" /> */}
                    <Image
                 src={imageUrl + "Wlues graphic.webp"}
                  alt="Wlue's makhana packs with retro superhero design"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Wlue's</div>
                    <p className="Pras">Only for winners</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 our-work-div-unit">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "i orgainc gif.gif"} alt="demo" /> */}

                    <Image
                 src={imageUrl + "i orgainc gif.gif"}
                  alt="Animated showcase of iOrganic product packaging"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">iOrganic</div>
                    <p className="Pras">Ideal food for you</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="row our-work-row">
              <div className="col-sm-12 col-md-6">
                <div className="imag-cont">
                  <video className="img-fluid" autoPlay muted loop playsInline>
                    <source
                      src="https://dndesigns.co.in/uploads/videos/finaljhhh.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Fluke</div>
                    <p className="Pras">Energy With Purpose</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 our-work-div-unit">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "DAVID graphic.webp"} alt="demo" /> */}

                      <Image
                 src={imageUrl + "DAVID graphic.webp"} 
                  alt="David Morris, The London Jeweller, brand creative"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">David Morris</div>
                    <p className="Pras">The London Jeweller</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 our-work-div-unit">
                <div className="imag-cont">
                  <video className="img-fluid" autoPlay muted loop playsInline>
                    <source
                      src="https://dndesigns.co.in/uploads/videos/Mr bomzy video.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Mr.Bomzy</div>
                    <p className="Pras">Drop Fizz Chill Spik</p>
                  </div>
                </div>
              </div>
            </div>




            <div className="row our-work-row">
              <div className="col-sm-12 col-md-6">
                <div className="imag-cont">
                  {/* <img src={imageUrl + "Wlues graphic.webp"} alt="demo" /> */}
                   <Image
                  src={imageUrl + "nature-balance (1).webp"}
                  alt="Nature's Balance green nutrition product packaging"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Nature's Balance</div>
                    <p className="Pras">Fuel your day the green way</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 our-work-div-unit">
                <div className="imag-cont">
                {/* <img src={imageUrl + "kalprishi.webp"} alt="demo" /> */}
                 <Image
                  src={imageUrl + "kalprishi.webp"}
                  alt="Kalprishi food brand packaging design"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">Kalprishi</div>
                  <p className="Pras">Flavours that celebrate</p>
                </div>
              </div>
              </div>
            </div>



            {/* new row */}

               {/* <div className="row our-work-row">
               <div className="col-sm-12 col-md-6">
                <div className="imag-cont">
                  

                   <Image
                  src={imageUrl + "the bobalist website.webp"}
                  alt="blog"
                  width={1500}
                  height={1000}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">The Bobalist</div>
                    <p className="Pras">Pop the boba, feel the Fun</p>
                  </div>
                </div>
              </div>

             <div className="col-sm-12 col-md-3 our-work-div-unit">
              <div className="imag-cont ">
                

                 <Image
                  src={imageUrl + "nectarpure graphic.webp"}
                  alt="blog"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                <div className="overlay"></div>
                <div className="overlay-box">
                  <div className="overlay-title">NectarPure</div>
                  <p className="Pras">A Revolution in Nutritional Absorption</p>
                </div>
              </div>
            </div>


              <div className="col-sm-12 col-md-3">
                <div className="imag-cont">
                 

                   <Image
                 src={imageUrl + "Deeproot logo.webp"}
                  alt="blog"
                  width={750}
                  height={1050}
                  className="responsive-img image-cont-img"
                />
                  <div className="overlay"></div>
                  <div className="overlay-box">
                    <div className="overlay-title">Deeproot</div>
                    <p className="Pras">One crunch, many flavours</p>
                  </div>
                </div>
              </div>
            </div> */}



          </div>
        </div>

        {/* Client toggle button */}
        <OurWorkToggle />
      </div>
    </section>
  );
}
