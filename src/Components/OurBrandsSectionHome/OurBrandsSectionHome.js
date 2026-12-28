import React from 'react'
import styles from "./OurBrandsSectionHome.module.css"
import Link from 'next/link'
import Image from 'next/image'
// import styles from "../../app/(main)/page.module.css"


function OurBrandsSectionHome({ heading1, heading2 }) {
    const imageUrl = "https://dndesigns.co.in/uploads/pages/";
  return (
    <div>
      <h2
            className={`${styles["our-brand-heading"]} text-center heading-corbert`}
          >
            {heading1} <span className={`${styles["every-pr"]}`}>{heading2}</span>
          </h2>
       {/*.....our brands desktop view...... */}
      <section className={`${styles["our-brand"]}`}>
        <div className="container">
          
          <ul className={`${styles["cards"]}`}>

          
             <Link href="/case-studies/1am" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-5"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-grin"]}`}
                  aria-label="1 AM energy drink can and brand identity designed by DN Designs" role="img"
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">1 AM</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Brand Strategy</button>
                        <button className="para-roboto">Brand Identity</button>
                        <button className="para-roboto">Label Design</button>
                        <button className="para-roboto">Website Design</button>
                      </div>
                      <p className="para-roboto">
                       1 AM is built for an audience that comes alive when the rest of the world sleeps – creators, entrepreneurs, gamers and anyone who refuses to stop just because the clock says so. For the brand, we shaped an entire brand identity from the ground up – the logo, visual language, can and website design – to match the energy of its target audience. In the end, we didn't just design a brand; we turned an hour into one.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link> 



            <Link href="/case-studies/enlite" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-1"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-enlite"]}`}
                  aria-label="Rithm's Enlite sparkling mineral water cans with brand character" role="img"
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Rithm’s Enlite</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Branding</button>
                        <button className="para-roboto">
                          Can Design
                        </button>
                        <button className="para-roboto">
                          Communication Design
                        </button>
                      </div>
                      <p className="para-roboto">
                        For Rithm’s Enlite, a brand with sparkling mineral water
                        and prebiotic drink range, we designed a thoughtful and
                        eye-catching brand identity, including can design, logo
                        design and character design. We created the character
                        and the overall brand design around the brand name to
                        promote the refreshing and calming properties of the
                        product.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link>


             <Link href="/case-studies/letssupp" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-2"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-letssupp"]}`}
                  aria-label="Let's Supp nutraceutical packaging built around an infinity symbol" role="img"
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Let's Supp</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                      <button className="para-roboto">Brand Identity</button>
                        <button className="para-roboto">Packaging Design</button>
                        <button className="para-roboto">UI/UX</button>
                        <button className="para-roboto">Website</button>
                      </div>
                      <p className="para-roboto">
                        Wellness should be simple, joyful and consistent. This is the core belief of the nutraceutical brand Let’s Supp, and to convey this, we created a complete identity and packaging system centred around the ‘continuity’ principle. This principle is expressed through the ‘infinity structure/symbol’, which is embedded in the logo and also governs the packaging design. This identity is also reflected in the interface design and brand communications we created for them. To win customers’ trust, our overall design focus was on clarity, consistency, honesty, and emotional resonance.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link>


            <Link href="/case-studies/wlues" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-3"]}`}>
                <div className={`${styles["card-body"]}`}>
                  <video className="img-fluid" autoPlay muted loop playsInline>
                    <source
                      src="https://dndesigns.co.in/uploads/videos/GIF_1_1.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Wlue's</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Brand Identity</button>
                        <button className="para-roboto">
                          Packaging Design
                        </button>
                        <button className="para-roboto">UI/UX</button>
                        <button className="para-roboto">Website</button>
                      </div>
                      <p className="para-roboto">
                        Makhana brand Wlue’s approached us to launch and promote
                        its product in the market. Their target audience was the
                        youth worldwide. We created its logo and packaging
                        design. In its packaging, we adopted a retro approach
                        with a superhero vibe, while through its logo (with a
                        star integrated in it), we established that the product
                        is meant for winners.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link>


                {/* <Link href="/case-studies/fluke" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-6"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-fluke"]}`}
                  aria-label="Nectarpure FusionMax Whey Protein tub with premium label design" role="img"
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Fluke</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Website Design</button>
                        <button className="para-roboto">Label Design</button>
                        <button className="para-roboto">Brand Identity</button>
                      </div>
                      <p className="para-roboto">
                        Fluke is a functional beverage for a generation that thrives on energy, focus and the unexpected. We built its identity around a simple idea — the sharp turns in life can lead to the biggest wins. From the angular logo to the flavour-led labels and website design, we created a visual language that feels as dynamic as the people it speaks to.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link> */}



            

            <Link href="/case-studies/nectarpure" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-4"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-nectarpure"]}`}
                  aria-label="Nectarpure FusionMax Whey Protein tub with premium label design" role="img"
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Nectarpure</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Brand Identity</button>
                        <button className="para-roboto">Label Design</button>
                        <button className="para-roboto">UI/UX</button>
                      </div>
                      <p className="para-roboto">
                        Nutraceutical brand NECTARPURE partnered with us
                        primarily to establish its FusionMax Whey Protein
                        product as a niche lifestyle protein brand in the
                        market. We shaped their brand identity and crafted their
                        label design to give the product a premium feel. In
                        addition, we also focused on creating a compelling 3D ad
                        for their product and designed their website.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link>

            {/* <Link href="/grincare-case-study" scroll={true}>
              <li className={`${styles["card"]} ${styles["card-5"]}`}>
                <div
                  className={`${styles["card-body"]} ${styles["card-body-grin"]}`}
                >
                  <div className={`${styles["brand-overlay"]}`}>
                    <div className={`${styles["our-brand-content"]}`}>
                      <h3 className="heading-corbert">Grin Care</h3>
                      <div className={`${styles["brand-buttons"]}`}>
                        <button className="para-roboto">Brand Identity</button>
                        <button className="para-roboto">UI/UX</button>
                        <button className="para-roboto">Website</button>
                      </div>
                      <p className="para-roboto">
                        Oral care product brand GrinCare teamed up with us to
                        create a brand presence for itself in the dental
                        healthcare market. We helped design its brand identity,
                        clarify its market positioning, and craft a visually
                        appealing, user-friendly, and conversion-driven website.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </Link> */}




           


          </ul>
        </div>
      </section>
      {/* our brand mobile view */}
      <section className={`${styles["mobile-view-our-brand"]}`}>
        <div className="container">
          <div className="row">
            {/* <h2
              className={`${styles["our-brand-heading"]} text-center heading-corbert`}
            >
              Our{" "}
              <span className={`${styles["every-pr"]}`}>Brand Journals</span>
            </h2> */}
            <div className={`${styles["our-brand-mobile-all-div"]} row`}>



               <Link
                href="/case-studies/1am"
                className={styles["mobile-casestudy-wrapper-link"]}
                scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                  

                    <Image
                      // src={imageUrl + "grin care case study.webp"}

               src="https://dndesigns.co.in/uploads/pages/2ehwrkjd3hjrekfh5iruphone.jpg.jpeg"
                      className={`${styles["responsive-img"]}`}
                      alt="1 AM energy drink can and brand identity designed by DN Designs"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        1 AM
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Strategy
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                         Brand Identity
                        </p>
                      </div>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Label Design
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                         Website Design
                        </p>
                      </div>
                      {/* <div>
                        <h4
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                           Label Design
                        </h4>
                        <h4
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                           Website Design
                        </h4>
                      </div> */}
                      <p className="para-roboto">
                        1 AM is built for an audience that comes alive when the rest of the world sleeps – creators, entrepreneurs, gamers and anyone who refuses to stop just because the clock says so. For the brand, we shaped an entire brand identity from the ground up – the logo, visual language, can and website design – to match the energy of its target audience. In the end, we didn't just design a brand; we turned an hour into one.
                      </p>
                    </div>
                  </div>
                </div>
              </Link> 




              <Link
                href="/case-studies/enlite"
                className={styles["mobile-casestudy-wrapper-link"]}
                scroll={true}
              >
              
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                    {/* <img
                    src={imageUrl + "enlite main graphic.webp"}
                    className="img-fluid"
                  /> */}
                    <Image
                      src={imageUrl + "enlite main graphic.webp"}
                      className={`${styles["responsive-img"]}`}
                      alt="Rithm's Enlite sparkling mineral water cans with brand character"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Rithm’s Enlite
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Branding
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
Can Design
                        </p>
                      </div>
                      <div>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                          Communication Design
                        </p>
                      </div>
                      <p className="para-roboto">
                        For Rithm’s Enlite, a brand with sparkling mineral water
                        and prebiotic drink range, we designed a thoughtful and
                        eye-catching brand identity, including can design, logo
                        design and character design. We created the character
                        and the overall brand design around the brand name to
                        promote the refreshing and calming properties of the
                        product.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              <Link
                href="/case-studies/letssupp"
               className={styles["mobile-casestudy-wrapper-link"]}
               scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                   <Image
                      src="https://dndesigns.co.in/uploads/pages/lestupcase12mobile.jpg.jpeg"
                      className={`${styles["responsive-img"]}`}
                      alt="Let's Supp nutraceutical packaging built around an infinity symbol"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Let's Supp
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Identity
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Packaging Design
                        </p>
                      </div>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          UI/UX
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Website
                        </p>
                      </div>
                      <p className="para-roboto">
                      Wellness should be simple, joyful and consistent. This is the core belief of the nutraceutical brand Let’s Supp, and to convey this, we created a complete identity and packaging system centred around the ‘continuity’ principle. This principle is expressed through the ‘infinity structure/symbol’, which is embedded in the logo and also governs the packaging design. This identity is also reflected in the interface design and brand communications we created for them. To win customers’ trust, our overall design focus was on clarity, consistency, honesty, and emotional resonance.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              

              <Link
                href="/case-studies/wlues"
               className={styles["mobile-casestudy-wrapper-link"]}
               scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                    <video
                      className="img-fluid"
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source
                        src="https://dndesigns.co.in/uploads/videos/GIF_1_1.mp4"
                        type="video/mp4"
                      />
                      Your browser does not support the video tag.
                    </video>
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Wlue's
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Identity
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Packaging Design
                        </p>
                      </div>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          UI/UX
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Website
                        </p>
                      </div>
                      <p className="para-roboto">
                        Makhana brand Wlue’s approached us to launch and promote
                        its product in the market. Their target audience was the
                        youth worldwide. We created its logo and packaging
                        design. In its packaging, we adopted a retro approach
                        with a superhero vibe, while through its logo (with a
                        star integrated in it), we established that the product
                        is meant for winners.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>




              {/* <Link
                href="/case-studies/fluke"
                className={styles["mobile-casestudy-wrapper-link"]}
                scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                   
                    <Image
                      src="https://dndesigns.co.in/uploads/pages/Fluke_Snooker_Cover_v2_case_study_cover.webp"
                      className={`${styles["responsive-img"]}`}
                      alt="Nectarpure FusionMax Whey Protein tub with premium label design"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Nectarpure
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Identity
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto `}
                        >
                          Label Design
                        </p>
                      </div>
                      <div>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                          UI/UX
                        </p>
                      </div>
                      <p className="para-roboto">
                        Nutraceutical brand NECTARPURE partnered with us
                        primarily to establish its FusionMax Whey Protein
                        product as a niche lifestyle protein brand in the
                        market. We shaped their brand identity and crafted their
                        label design to give the product a premium feel. In
                        addition, we also focused on creating a compelling 3D ad
                        for their product and designed their website.
                      </p>
                    </div>
                  </div>
                </div>
              </Link> */}




              <Link
                href="/case-studies/nectarpure"
                className={styles["mobile-casestudy-wrapper-link"]}
                scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                    {/* <img
                      src={imageUrl + "nectarpure case study.webp"}
                      className="img-fluid"
                    /> */}
                    <Image
                      src={imageUrl + "nectarpure case study.webp"}
                      className={`${styles["responsive-img"]}`}
                      alt="Nectarpure FusionMax Whey Protein tub with premium label design"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Nectarpure
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Identity
                        </p>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} para-roboto `}
                        >
                          Label Design
                        </p>
                      </div>
                      <div>
                        <p
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                          UI/UX
                        </p>
                      </div>
                      <p className="para-roboto">
                        Nutraceutical brand NECTARPURE partnered with us
                        primarily to establish its FusionMax Whey Protein
                        product as a niche lifestyle protein brand in the
                        market. We shaped their brand identity and crafted their
                        label design to give the product a premium feel. In
                        addition, we also focused on creating a compelling 3D ad
                        for their product and designed their website.
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              {/* <Link
                href="/grincare-case-study"
                className={styles["mobile-casestudy-wrapper-link"]}
                scroll={true}
              >
                <div
                  className={`${styles["our-brand-mobile-div"]} col-12 col-sm-12 col-lg-6`}
                >
                  <div className={`${styles["our-brand-mobile-div-clield"]}`}>
                  

                    <Image
                      src={imageUrl + "grin care case study.webp"}
                      className={`${styles["responsive-img"]}`}
                      alt="home page image"
                      width={1500}
                      height={1000}
                    />
                    <div
                      className={`${styles["our-brand-mobile-div-content"]}`}
                    >
                      <h3
                        className={`${styles["mobile-view-our-brand-h3"]} heading-corbert`}
                      >
                        Grin Care
                      </h3>
                      <div className={`${styles["our-brand-mobile-btn-up"]}`}>
                        <h4
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          Brand Identity
                        </h4>
                        <h4
                          className={`${styles["our-brand-mobile-btn"]} para-roboto`}
                        >
                          UI/UX
                        </h4>
                      </div>
                      <div>
                        <h4
                          className={`${styles["our-brand-mobile-btn"]} ${styles["our-brand-mobile-btn-bottom"]} text-center para-roboto`}
                        >
                          Website
                        </h4>
                      </div>
                      <p className="para-roboto">
                        Oral care product brand GrinCare teamed up with us to
                        create a brand presence for itself in the dental
                        healthcare market. We helped design its brand identity,
                        clarify its market positioning, and craft a visually
                        appealing, user-friendly, and conversion-driven website.
                      </p>
                    </div>
                  </div>
                </div>
              </Link> */}


            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default OurBrandsSectionHome
