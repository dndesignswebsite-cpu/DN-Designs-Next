export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import "./branding-agency-in-noida-v1.css";
import HomePageHeroNew from "@/Components/HomePageHeroNew/HomePageHeroNew";
import OurBrandsSectionHome from "@/Components/OurBrandsSectionHome/OurBrandsSectionHome";
import BookDirectCallCTA from "@/Components/BookDirectCallCTA/BookDirectCallCTA";
import IndustriesSectionNewLayout from "@/Components/IndustriesSectionNewLayout/IndustriesSectionNewLayout";
import CTAMarqueSwipper from "@/Components/CTAMarqueSwipper/CTAMarqueSwipper";
import Link from "next/link";
import Faqs from "@/Components/Faqs/Faqs";
import Form from "@/Components/Form/Form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import CityBrandingPagesSwipper from "@/Components/CityBrandingPagesSwipper/CityBrandingPagesSwipper";
import BrandAuditSwipperHome from "@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome";


// meta data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("branding-agency-in-calicut", null, false);
  } catch (error) {
    console.log("Branding Design Agency In Calicut", error);
    return {
      title: "Branding Design Agency in Calicut",
      robots: "noindex, nofollow",
    };
  }
  // console.log(seo.content)

  return {
    title: seo.metaTitle || seo.title,
    description: seo.metaDescription || seo.description,

    robots: seo.robotsTag || "index, follow",

    alternates: {
      canonical: seo.alternates?.canonical,
    },

    openGraph: {
      type: seo.openGraph?.type || "website",
      title: seo.openGraph?.title || seo.metaTitle,
      description: seo.openGraph?.description || seo.metaDescription,
      url: seo.openGraph?.url || seo.alternates?.canonical,
      images: seo.openGraph?.images?.length
        ? seo.openGraph.images.map((img) => ({
            url: img.url,
            alt: img.alt || seo.title,
            width: img.width || 1200,
            height: img.height || 630,
          }))
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.twitter?.title || seo.metaTitle,
      description: seo.twitter?.description || seo.metaDescription,
      images: seo.twitter?.images?.length
        ? seo.twitter.images.map((img) => img.url)
        : [],
    },
  };
}
// ends here

const Page = async () => {
  // ---
  await connectDB();
  let pageData;
  try {
    pageData = await getPageById("branding-agency-in-calicut", null, true);
  } catch (error) {
    notFound();
  }

  if (!pageData) {
    notFound();
  }

  // ---  SCHEMA CLEANING LOGIC START ---
  let cleanSchema = "";
  if (pageData.headCode) {
    // Script tags remove karke raw JSON nikalna
    cleanSchema = pageData.headCode
      .replace(/<script.*?>/gi, "")
      .replace(/<\/script>/gi, "")
      .trim();
    if (cleanSchema.includes('""')) {
      cleanSchema = cleanSchema.replace(/""/g, '"');
    }
  }
  // --- SCHEMA CLEANING LOGIC END ---

  // home page hero content
  const title = "Branding Agency in Calicut: Building Brands for Business Growth";
  const description =
    "As a branding agency in Calicut, we create distinctive brand identities that strengthen market presence, connect with audiences and drive business growth.";

  // form section content
  const FormHead = "Ready to Build Your Brand in Calicut?";
  const FormPara =
    (<>Calicut has always been a place of trade, ideas and enterprise. Whether you're building a new business, developing a product range or taking an established brand into new markets, experts at our branding company in Calicut can help you create an identity that reflects your business and connects with your audience. Get in touch with us to build a strong brand that's ready for what's next.</>);

  // faqs content
  const leftFaqs = [
    {
      question:
        "Can Calicut's local culture and heritage be incorporated into a brand identity? ",
      answer: (
        <>
          Yes. Local influences such as Malabar's art, architecture, cuisine, textiles and traditions can add character to a brand identity. We incorporate these elements thoughtfully, ensuring the brand feels rooted in its heritage while appealing to contemporary audiences. 
        </>
      ),
    },
    {
      question:
        "What branding services does DN Designs offer in Calicut?",
      answer: (
        <>
          We offer end-to-end branding solutions, from <Link href="/brand-strategy" className="inter-linking-link">brand strategy</Link> and positioning to visual identity, packaging, communication and brand guidelines design. In addition, we also offer photography, animation, website design and go-to-market strategy support.
        </>
      ),
    },
    {
      question: "Can you help food and beverage businesses in Calicut with branding and packaging?",
      answer:
        (<>Yes. <Link href="/food-beverage-branding" className="inter-linking-link">We work with food and beverage businesses</Link> in Calicut to build powerful brand identities and packaging that reflect their products, appeal to their target customers and stand out across retail and online channels. </>),
    },
    {
      question:
        "How can branding help jewellery, textile, fashion and footwear businesses in Kozhikode?",
      answer:
        (<>In jewellery, textile, fashion and footwear, customers buy on look, feel and trust. Branding gives your business a clear identity that shapes those first impressions. We build it through <Link href="/brand-positioning" className="inter-linking-link">positioning</Link>, visual identity, packaging, photography and a website, so your brand stands out, feels credible and is remembered. </>),
    },
    {
      question: "Do you work with Ayurveda, wellness, nutraceutical and skincare brands in Calicut?",
      answer: (
        <>
          Yes. We work with Ayurveda, wellness, nutraceutical and skincare businesses to develop branding that communicates their product proposition, reflects their category and speaks to the right audience. 
        </>
      ),
    },
  ];

  const rightFaqs = [
    {
      question:
        "Can DN Designs help start-ups in Calicut build their brands from scratch?",
      answer:
        (<>Absolutely. <Link className="inter-linking-link" href="/startup-branding-agency">We work with start-ups</Link> from the early stages of brand development, helping them define their market direction and establish a clear and impactful identity for a strong market entry. </>),
    },
    {
      question: "How important is branding for direct-to-consumer (D2C) businesses in Kozhikode?",
      answer:
        (<>Very important. <Link href="/d2c-branding" className="inter-linking-link">D2C brands</Link> have no retailer to vouch for them, so the branding does that job. It shapes how customers discover, perceive and remember a brand, influencing their confidence in the product and purchase decisions. A consistent identity across packaging, websites, social media and digital campaigns helps build familiarity as the business grows.</>),
    },
    {
      question:
        "Can you help businesses in Calicut expand into markets outside Kerala?",
      answer: (
        <>
      Yes. We help businesses prepare for new markets by aligning their brand strategy, positioning and communication with the audiences they want to reach. From adapting visual identities and packaging to considering local preferences, competition and labelling requirements, we create branding that helps businesses connect with customers across India and international markets. 
        </>
      ),
    },
    {
      question:
        "When should a Kozhikode business consider rebranding?",
      answer: (
        <>
          A business should consider rebranding when its identity no longer reflects its offerings, values or market position. Expansion, new audiences or changes in business direction may signal the need for a refresh. A branding agency in Kozhikode can help refresh or rebrand a brand as needed.
        </>
      ),
    },
    {
      question:
        "How do I choose the best branding agency in Calicut for my business?",
      answer:
        (<>Look for an agency with relevant industry experience, a strong portfolio and a strategic approach. Choose a partner who understands your business goals and can build a brand identity that supports them.</>),
    },
  ];

// services swipper slides data
  const brandingSlides = [
  {
    id: 1,
    title: (
      <>
        Brand Strategy
      </>
    ),
    description: " A clear brand direction aligned with your business goals. ",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-01-brand-strategy-calicut.webp",
    alt: "Brand strategy for businesses in Calicut",
    theme: "dark",
  },

  {
    id: 2,
    title: (
      <>
        Brand Positioning
      </>
    ),
    description: "A clear market position that sets your brand apart.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-02-brand-positioning-calicut.webp",
    alt: "Brand positioning strategy for Calicut businesses",
    theme: "light",
  },

  {
    id: 3,
    title: (
      <>
        Naming and Messaging
      </>
    ),
    description: "Memorable brand names and messaging that connect with audiences.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-03-naming-and-messaging-calicut.webp",
    alt: "Brand naming and messaging strategy for Calicut businesses",
    theme: "dark",
  },

  {
    id: 4,
    title: (
      <>
        Brand Identity Design
      </>
    ),
    description: "Cohesive visual identities that build brand recognition.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-04-brand-identity-design-calicut.webp",
    alt: "Brand identity design for Calicut businesses",
    theme: "light",
  },

  {
    id: 5,
    title: (
      <>
        Packaging Design
      </>
    ),
    description: "Impactful packaging that attracts attention and drives sales.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-05-packaging-design-calicut.webp",
    alt: "Packaging design for Calicut brands",
    theme: "dark",
  },

  {
    id: 6,
    title: "Go-to-Market Strategy",
    description: "Strategic market entry plan to reach the right audience.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-06-go-to-market-strategy-calicut.webp",
    alt: "Go-to-market strategy for Calicut businesses",
    theme: "light",
  },

  {
    id: 7,
    title: "Photography",
    description: "Compelling brand and product visuals that enhance appeal.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-07-photography-calicut.webp",
    alt: "Brand and product photography for Calicut businesses",
    theme: "dark",
  },

  {
    id: 8,
    title: (
      <>
        Animation
      </>
    ),
    description:
      "Engaging animations that bring your brand stories to life.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-08-animation-calicut.webp",
    alt: "Brand animation and motion design",
    theme: "light",
  },

  {
    id: 9,
    title: (
      <>
       Brand Guidelines
      </>
    ),
    description:
      "Clear guidelines for consistent brand presentation & communication.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-09-brand-guidelines-calicut.webp",
    alt: "Brand guidelines and visual identity system",
    theme: "dark",
  },

   {
    id: 10,
    title: (
      <>
       Website Design
      </>
    ),
    description:
      "User-friendly websites that strengthen your digital presence.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-10-website-design-calicut.webp",
    alt: "Website design and digital brand experience for Calicut businesses",
    theme: "light",
  },

   {
    id: 11,
    title: (
      <>
       Digital Marketing
      </>
    ),
    description:
      "Targeted campaigns that increase reach and generate engagement.",
    image:
      "https://dndesigns.co.in/uploads/pages/calicut-11-digital-marketing-calicut.webp",
    alt: "Digital marketing for Calicut businesses",
    theme: "dark",
  },
];

  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "branding-agency-in-calicut"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      {/*.....hero...... */}
      <HomePageHeroNew title={title} description={description} />

      {/* work portfolio */}
      <section className="portfolio">
        <div className="container">
          <h2 className="text-center">
            Our<span className="every-pr"> Work Portfolio</span>
          </h2>

          <div className="row port-row">
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <video
                  src="https://dndesigns.co.in/uploads/videos/enli.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                />
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Enlite</h3>
                    </div>
                  </div>

                  <p>
                    Sparkling Mineral Water & Prebiotic Drinks Brand. We gave it
                    a vibrant yet calming identity: a logo, a character and a
                    can that fizzes with personality and freshness.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <video
                  src="https://dndesigns.co.in/uploads/videos/doodhsodavideoforindustrypageswjendewjdb.mp4"
                  playsInline
                  autoPlay
                  muted
                  loop
                  className="img-fluid"
                ></video>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Doodh Soda</h3>
                    </div>
                  </div>

                  <p>
                    A category first: India’s first milk-based soda brand. We
                    built a brand identity and label design that felt just as
                    unexpected, bold, expressive, confident and fun as the
                    product itself.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/newupdatednbrendKozu.jpg.jpeg"
                  className="img-fluid"
                  alt="Kozu caffeinated water bottle branding and packaging design"
                ></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Kozu</h3>
                    </div>
                  </div>

                  <p>
                    Caffeinated water brand. For this first-of-its-kind beverage
                    in India, we designed a bold and minimal brand identity and
                    packaging to help it stand out, build trust and boost
                    recall.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row port-row">
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <video
                  src="https://dndesigns.co.in/uploads/videos/fmcgatoneamvideo.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                />
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>1 AM</h3>
                    </div>
                  </div>

                  <p>
                    Canned Cold Coffee Brand. From logo and identity to website
                    and social media, we brewed a bold and pretty cool brand
                    that Gen Z love vibing with.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <video
                  src="https://dndesigns.co.in/uploads/videos/3ewhbhfderbj.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                />
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Mr. Bomzy</h3>
                    </div>
                  </div>
                  <p>
                    Cocktail bomb brand. From identity and packaging to website
                    and social media strategy, we designed a brand as fun and
                    explosive as the product itself.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/nwjkebhdn.webp"
                  className="img-fluid"
                  alt="Wlue's makhana snack packaging with retro superhero branding"
                />
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Wlue's</h3>
                    </div>
                  </div>

                  <p>
                    Makhana brand. With a retro superhero-inspired identity and
                    packaging, we gave it main-character energy, making it a Gen
                    Z favourite and the snack aisle hero.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row port-row">
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/let.jpg"
                  className="img-fluid"
                  alt="Let's Supp nutraceutical brand identity and packaging design"
                ></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Let’s Supp</h3>
                    </div>
                  </div>
                  <p>
                    Nutraceutical Brand. We built a cohesive identity,
                    packaging, and digital design to reflect simplicity,
                    consistency, and care - inspiring trust and making wellness
                    a daily ritual.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/egwdjjbjhewFLUKE.jpg.jpeg"
                  className="img-fluid"
                  alt="Fluke functional energy drink can and brand identity design"
                ></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Fluke</h3>
                    </div>
                  </div>

                  <p>
                    For this functional beverage brand, we crafted a complete
                    brand identity, including a minimal, premium logo and can
                    design that communicates clarity, focus and functional
                    energy at a glance.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/rekwhrfdjbrrat_03.jpg.jpeg"
                  className="img-fluid"
                  alt="Brrat energy drink can packaging and visual identity"
                />
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Brrat</h3>
                    </div>
                  </div>

                  <p>
                    For Brrat Energy drink, our work spanned brand identity,
                    logo, can packaging and website design - each built to hit
                    as hard and be as unapologetic as the drink itself.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="like-what-you-see-section">
        <div className="container">
          <div className="like-what-you-see-section-container">
            <h2 className="like-what-you-see-section-heading">
              Want to Be Our Next Big Brand Success{" "}
              <span className="like-what-you-see-section-heading-span">
                {" "}
                Story? Let's Make It Happen.
              </span>
            </h2>
            <Link href="/contact-us">
              <span className="like-what-you-see-section-button">
                Get in Touch
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="fontAwesomeIcon-right-arrow"
                />{" "}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why You Should Work With Us */}
      <section className="why-you-should-work-section ">
        <div className="container why-you-should-work-section-upper">
          <h2 className="why-you-should-work-section-head">
            A Legacy of Trade, A  {" "}
            <span className="why-you-should-work-section-head-span">
             Future of Business
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/A_Legacy_of_Trade__A_Future_of_Business_updated_new.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Branding strategy for businesses in Calicut"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
                  Calicut, officially Kozhikode, has long been an important centre for trade and commerce, with its historic spice trade connecting the Malabar Coast to markets across the world. That entrepreneurial spirit continues today through its thriving food, retail, textile, hospitality and manufacturing sectors. As businesses evolve and reach new markets, the need to establish a distinct identity has become increasingly important.  
                </p>

                 <p className="why-you-should-work-section-para">
                  Strategic branding helps businesses in Calicut build on their legacy, communicate their value and stand out in an increasingly competitive marketplace. As a branding company in Kozhikode, we help local businesses turn that heritage into brands that earn trust with new audiences. 
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


         {/* Why You Should Work With Us */}
      <section className="why-you-should-work-section">
        <div className="container">
          <h2 className="why-you-should-work-section-head">
           Branding for Businesses at 
            <span className="why-you-should-work-section-head-span">
              {" "} Every Stage
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-2 order-lg-1">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
               Every business has different branding needs depending on where it stands and where it aims to go. A start-up entering the market needs to establish what it stands for, who it wants to reach and how it wants to be recognised. This may involve developing its name, positioning, visual identity and first product packaging. An established business may have different priorities, such as expanding its product range, reaching a new audience or updating an identity that no longer reflects its values.
                </p>
                 <p className="why-you-should-work-section-para">
                We work with businesses at both stages, shaping our <Link className="inter-linking-link" href="/branding">branding services</Link> around their requirements and helping them build a recognisable presence in their respective markets.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-lg-2">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Branding_for_Businesses_at_Every_Stage.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Branding for businesses at different stages of growth"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </section>



       {/* Our Packaging Design Services */}
            <section className='our-packging-design-servics-section'>
              <div className='container'>
                  <div className='row our-packging-design-servics-section-head-row'>
                      <div className='col-12 col-sm-12 col-md-12 col-lg-7'>
                          <h2 className='our-packging-design-servics-section-head-row-head'>Branding Services for <span className='our-packging-design-servics-section-head-row-head-span'>Businesses in Calicut</span></h2>
                      </div>
                      <div className='col-12 col-sm-12 col-md-12 col-lg-5'>
                          <p className='our-packging-design-servics-section-head-row-para'>We offer a range of branding services to help businesses build a distinct identity, communicate their value and maintain a consistent brand presence.</p>
                          {/* <p className='our-packging-design-servics-section-head-row-para'>Our services include: </p> */}
                      </div>
                  </div>
      
                  {/* <PackagingDesignSwipper/> */}
                {/* <CityBrandingPagesSwipper/> */}
                <CityBrandingPagesSwipper slides={brandingSlides} />
            
              </div>
            </section>



   

      {/* our brand jurnals */}
      <section id="ourworksection">
      <OurBrandsSectionHome heading1="Our " heading2="Brand Journals" />
       </section>
       
      {/* Packaging Design Across Industries */}
      <section className="packaging-design-across-section">
        <div className="container">
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  Our Approach to Building  {" "}
                  <span className="packaging-design-across-section-head-span">
                   Strong Brands
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
                Our approach to branding goes beyond creating visuals. It starts with understanding the business, its audience, the market and the category it operates in. We study its existing identity and long-term goals to identify what the brand needs to communicate and how it can differentiate itself.
                </p>
                  <p className="packaging-design-across-section-para">
                As a brand identity agency in Calicut, we use this understanding to shape identities that are relevant to the business, meaningful to its audience and adaptable to its future growth.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="image-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Our_Approach_to_Building_Strong_Brands_updated_new.webp"
                  className="img-fluid"
                  alt="Brand strategy and identity design for Calicut businesses"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </section>

            

      {/* Packaging Design Across Industries */}
      <section className="packaging-design-across-section">
        <div className="container">
          <div className="row ">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 order-2 order-lg-1">
              <div className="image-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Calicut_s_Evolving_Business_Landscape_updated_new.webp"
                  className="img-fluid"
                  alt="Branding opportunities in Calicut's evolving business landscape"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  Calicut's Evolving  {" "}
                  <span className="packaging-design-across-section-head-span">
                     Business Landscape
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
                  Calicut's business landscape draws strength from its rich food and textile heritage, with both sectors continuing to create opportunities for local enterprises. From Kozhikode Halwa, banana chips and Malabar biryani to spice blends and packaged foods, the city's food businesses have strong regional associations that can be built into standout brand identities. Similarly, its textile industry, spanning handloom fabrics, Kasavu sarees and traditional clothing, offers scope for brands to reach wider markets. 
                </p>
                  <p className="packaging-design-across-section-para">
                At <Link className="inter-linking-link" href="/">DN Designs</Link>, we help businesses translate their strengths into clear brand positioning, impactful visual identities and compelling messaging that build recognition and market relevance. Alongside food and textile brands, we also work with wellness, jewellery, fashion, footwear, retail, hospitality and manufacturing businesses. 
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Key Elements of Effective Packaging Design */}
      <section className="key-elements-effective-section">
        <div className="container">
          <div className="key-elements-effective-section-container">
            <h2 className="key-elements-effective-section-container-heading">
              Building a Cohesive Brand Across Product Ranges 
            </h2>
            <p className="key-elements-effective-section-container-para">
             As a business grows, its product range often grows with it. A spice blend, a snack and a ready-to-eat meal are bought by different customers for different reasons, so they rarely suit the same packaging approach.
              </p>
               <p className="key-elements-effective-section-container-para">
            As a branding agency in Calicut, we <Link href="/brand-identity-design-services" className="inter-linking-link">develop a core brand identity</Link> that can adapt across product ranges. Key brand elements maintain a recognisable connection, while colours, graphics and layouts can vary by category. This gives each product its own character on the shelf while keeping it recognisably part of the same brand.
              </p>
          </div>
        </div>
      </section>


      {/* Like what you see? Let’s design packaging that gets your product picked. */}

      <section className="like-what-you-see-section">
        <div className="container">
          <div className="like-what-you-see-section-container">
            <h2 className="like-what-you-see-section-heading">
              Let's Talk About Building{" "}
              <span className="like-what-you-see-section-heading-span">
                {" "}
                a Brand That Stands Out.
              </span>
            </h2>
            <Link href="/contact-us">
              <span className="like-what-you-see-section-button">
                Contact Us
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="fontAwesomeIcon-right-arrow"
                />{" "}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Packaging Design for Indian & International Consumers */}
      <div className="packaging-design-india-consumers-section-parent">
        <section className="packaging-design-india-consumers-section">
          <div className="container-fl">
            <div className="row g-0">
              <div className="col-12 cl-sm-12 col-md-12 col-lg-6">
                <div className="packaging-design-india-consumers-section-col">
                  <img
                    src="https://dndesigns.co.in/uploads/pages/From_Local_Roots_to_Wider_Markets_1.webp"
                    className="packaging-design-india-consumers-section-col-img img-fluid"
                    alt="Branding strategy for expanding Calicut businesses into wider markets"
                  ></img>
                </div>
              </div>

              <div className="col-12 cl-sm-12 col-md-12 col-lg-6 packaging-design-india-consumers-section-row">
                <div className="packaging-design-india-consumers-section-col">
                  <h2 className="packaging-design-india-consumers-section-col-head">
                    From Local Roots to  {" "}
                    <span className="packaging-design-india-consumers-section-col-head-span">
                      {" "}
                     Wider Markets
                    </span>
                  </h2>
                  <p className="packaging-design-india-consumers-section-col-para">
                 A business rooted in Calicut may want to reach customers across Kerala, enter retail markets elsewhere in India or explore international opportunities. Each step brings the brand before new audiences who may be unfamiliar with its products. These shoppers decide on what they can see and read in the first few seconds.  
                  </p>
                  <p className="packaging-design-india-consumers-section-col-para">
                 At our branding company in Calicut, we build brands around the markets and audiences you aim to reach. Whether entering a Bengaluru supermarket, a Dubai retail store or an online marketplace, we consider buyer preferences, competition, cultural nuances, language and labelling requirements to create relevant brand identities and packaging. This helps your business connect with new customers while retaining your local cultural roots.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Packaging Design for Indian & International Consumers */}
        <section className="packaging-design-india-consumers-section">
          <div className="container-fl">
            <div className="row g-0">
              <div className="col-12 cl-sm-12 col-md-12 col-lg-6 packaging-design-india-consumers-section-row order-2 order-lg-1">
                <div className="packaging-design-india-consumers-section-col">
                  <h2 className="packaging-design-india-consumers-section-col-head">
                    {" "}
                   Launching Your Brand and 
                    <span className="packaging-design-india-consumers-section-col-head-span">
                      {" "}
                     Taking It to Market
                    </span>
                  </h2>
                  <p className="packaging-design-india-consumers-section-col-para">
                   A strong identity is only the beginning. Customers need to discover the brand, understand its value and have a reason to try it. This takes a clear launch plan and marketing activities that work together from day one.
                  </p>
                   <p className="packaging-design-india-consumers-section-col-para">
                    As a creative agency in Calicut, we <Link className="inter-linking-link" href="/go-to-market-strategy">develop go-to-market strategies for new brands and product ranges</Link>, identifying launch channels and priority audiences. We support these plans with photography, animation and digital marketing campaigns. Whether introducing a food, wellness or D2C brand across retail and online channels, or taking a new range to existing customers, we align activities with its specific launch goals.
                  </p>
                </div>
              </div>

              <div className="col-12 cl-sm-12 col-md-12 col-lg-6 order-1 order-lg-2">
                <div className="packaging-design-india-consumers-section-col">
                  <img
                    src="https://dndesigns.co.in/uploads/pages/Launching_Your_Brand_and_Taking_It_to_Market_updated_new.webp"
                    className="packaging-design-india-consumers-section-col-img img-fluid"
                    alt="Rebranding and brand identity design for growing businesses"
                  ></img>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>



      {/* How We Approach Packaging Design */}
      <section className="how-we-approach-section">
        <div className="container">
          <div className="row how-we-approach-section-row g-0">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="how-we-approach-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Taking_Your_Brand_in_a_New_Direction_updated_new.webp"
                  className="img-fluid"
                  alt="Rebranding strategy for growing businesses"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="how-we-approach-section-col-content">
                <h2 className="how-we-approach-section-col-head">
                 Taking Your Brand in a New Direction
                </h2>
                <p className="how-we-approach-section-col-para">
            Over time, a business's products, audiences and market position can change, and its existing branding may no longer reflect what it offers or how it wants to be perceived. At DN Designs, our <Link className="inter-linking-link" href="/rebranding">rebranding services</Link> help businesses in Calicut move forward with branding that better represents their present offerings and ambitions. 
                </p>
                 <p className="how-we-approach-section-col-para">
          We begin by looking at the brand's current identity, understanding what needs to change and identifying the elements worth retaining. Years of recognition and customer trust should not be lost in a rebrand, so we build on what already works. This could mean refreshing the logo, redesigning packaging, updating brand messaging or creating a more cohesive identity across product ranges. 
                </p>
                <img
                  src="https://dndesigns.co.in/uploads/pages/packgingdesignagecyswipperladder.png"
                  className="img-fluid how-we-approach-section-ladder-image"
                  alt="Brand growth and packaging design strategy illustration"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IndustriesSectionNewLayout */}
      <IndustriesSectionNewLayout />

      {/* book a call with founder */}
      <BookDirectCallCTA />

      {/* what brewing in dn */}
      <CTAMarqueSwipper />

      {/* brand audit */}
        <section className="baic-brand-audit-for-margin">
            <BrandAuditSwipperHome/>
        </section>

      {/* faqs */}

      <section className="faqs">
        <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
      </section>

      {/* Form */}
      <Form FormHead={FormHead} FormPara={FormPara} />
    </div>
  );
};

export default Page;
