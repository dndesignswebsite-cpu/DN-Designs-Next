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
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import BrandAuditSwipperHome from "@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome";


// meta data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("branding-agency-in-pune", null, false);
  } catch (error) {
    console.log("Branding Design Agency In Pune", error);
    return {
      title: "Branding Design Agency in Pune",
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
    pageData = await getPageById("branding-agency-in-pune", null, true);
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
  const title = "Branding Agency in Pune: Driving Your Brand Forward";
  const description =
    "Trust the best branding agency in Pune to transform your business into a unique and attractive brand that earns profit. Let’s join hands to create something great.";

  // form section content
  const FormHead = "Let's Make Your Next Move Count!";
  const FormPara =
    (<>Pune is rapidly emerging as a hub for innovation and entrepreneurship. But a promising business idea is only the beginning. To earn customer recognition and preference, it needs a strong, distinctive brand identity. That's where we come in. We bring research, strategy and creativity together to build brands that communicate your unique selling points and give customers a reason to choose you. As a brand design studio, we develop cohesive identities, compelling brand stories and distinctive visual languages that help businesses stand out in competitive markets. Have an idea in mind? Let's talk!</>);

  // faqs content
  const leftFaqs = [
    {
      question:
        "Why is branding important for startups and established businesses in Pune?",
      answer: (
        <>
          With strong economic growth, a rapidly growing IT and manufacturing sector and a large consumer base, Pune presents a highly competitive environment for businesses. Both startups and established businesses, therefore, need branding services to create a space for themselves in this market and get recognised and appreciated. 
        </>
      ),
    },
    {
      question:
        "How to choose the best branding agency in Pune?",
      answer: (
        <>
          Look for a branding company that understands your category, starts with strategy and has relevant work to show. Its approach should align with your business goals, audience and the kind of brand you want to build. 
        </>
      ),
    },
    {
      question: "What makes DN Designs the best branding agency in Pune?",
      answer:
        (<>DN Designs comes with extensive experience and proven expertise in brand development. We have worked in this space for over 8 years now and have helped build several brands in different verticals. Our talented team members - strategists, designers and editors - are all passionate individuals who work tirelessly to build your brand and make you happy.</>),
    },
    {
      question:
        "What industries does DN Designs specialise in for branding services?",
      answer:
        (<>DN Designs works across industries, be it retail, food & beverage, FMCG, pharmaceuticals, nutraceuticals, education, tourism and <Link className="inter-linking-link" href="/skincare-branding">cosmetics & skincare</Link>.</>),
    },
    {
      question: "Do you provide rebranding services for existing companies in Pune?",
      answer: (
        <>
          Certainly, we help existing brands update their identity, positioning and messaging to stay relevant and attractive to their audience. 
        </>
      ),
    },

    {
      question: "Do you also provide packaging design and brand strategy?",
      answer: (
        <>
          Both <Link className="inter-linking-link" href="/brand-strategy">brand strategy development</Link> and packaging design are part of our branding services in Pune. You can avail of these services as part of our complete branding package, or opt for individual services too. 
        </>
      ),
    },
  ];

  const rightFaqs = [
    {
      question:
        "What branding solutions do you offer for healthcare and pharmaceutical businesses in Pune?",
      answer:
        (<>We offer brand strategy, <Link href="/brand-positioning" className="inter-linking-link">positioning</Link>, visual identity, packaging design and brand communication to help healthcare and pharmaceutical businesses build credible, consistent brands. </>),
    },
    {
      question: "How can food and beverage startups in Pune build a distinctive brand identity?",
      answer:
        (<><Link href="/food-beverage-branding" className="inter-linking-link">Food and beverage startups</Link> can build a distinctive identity by drawing inspiration from Pune's regional flavours, traditional recipes, local culture and food heritage. Bringing these influences into brand storytelling, visual identity and packaging helps create a recognisable brand that stands out both on shelves and online. </>),
    },
    {
      question:
        "What branding services help FMCG and retail brands in Pune attract customers?",
      answer: (
        <>
      Brand strategy, distinctive visual identities, packaging design and consistent brand communication help <Link href="/fmcg-branding" className="inter-linking-link">FMCG and retail businesses</Link> stand out, attract customers and build lasting recognition.
        </>
      ),
    },
    {
      question:
        "Is DN Designs based in Pune? ",
      answer: (
        <>
          No, <Link href="/" className="inter-linking-link">DN Designs is based in Noida</Link>, not Pune. However, as a brand development agency, we work with businesses across India, offering end-to-end branding, packaging and design solutions through remote collaboration. 
        </>
      ),
    },
    {
      question:
        "Does DN Designs offer online consultations for Pune-based clients?",
      answer:
        (<>Yes, DN Designs offers online consultations through video calls, making it easy for Pune-based businesses to discuss their requirements, share feedback and collaborate throughout the project.</>),
    },

    {
      question: "Why should Pune-based businesses work with a brand development agency in Noida? ",
      answer: (
        <>
          A brand development agency's expertise matters more than its location. DN Designs brings strategy, branding, packaging and design expertise together, helping Pune-based businesses build distinctive, market-ready brands through seamless remote collaboration. 
        </>
      ),
    },
  ];

// services swipper slides data
  const brandingSlides = [
  {
    id: 1,
    title: (
      <>
        Brand Strategy and Positioning
      </>
    ),
    description: "Establishing your brand's place in the market.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-01-Brand-Strategy-and-Positioning.jpg",
    alt: "Brand strategy and positioning services in Pune",
    theme: "dark",
  },

  {
    id: 2,
    title: (
      <>
        Naming and Messaging
      </>
    ),
    description: "Giving your brand a name and voice that stays with customers.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-02-Naming-and-Messaging.jpg",
    alt: "Brand naming and messaging services in Pune",
    theme: "light",
  },

  {
    id: 3,
    title: (
      <>
        Visual Identity Design
      </>
    ),
    description: "Making your brand instantly recognisable.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-03-Visual-Identity-Design.jpg",
    alt: "Visual identity design for businesses in Pune",
    theme: "dark",
  },

  {
    id: 4,
    title: (
      <>
        Packaging Design
      </>
    ),
    description: "Making every product shelf-worthy.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-04-Packaging-Design.jpg",
    alt: "Packaging design services for Pune brands",
    theme: "light",
  },

  {
    id: 5,
    title: (
      <>
        Brand Guidelines Design
      </>
    ),
    description: "Keeping your brand consistent everywhere.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-05-Brand-Guidelines-Design.jpg",
    alt: "Brand guidelines and visual identity design",
    theme: "dark",
  },

  {
    id: 6,
    title: "Catalogue and Collateral Design",
    description: "Making every offering count.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-06-Catalogue-and-Collateral-Design.jpg",
    alt: "Catalogue and marketing collateral design services",
    theme: "light",
  },

  {
    id: 7,
    title: "Website Design",
    description: "Turning visitors into customers.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-07-Website-Design.jpg",
    alt: "Website design and digital brand experiences",
    theme: "dark",
  },

  {
    id: 8,
    title: (
      <>
        Social Media Marketing
      </>
    ),
    description:
      "Getting your brand noticed and talked about.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-08-Social-Media-Marketing.jpg",
    alt: "Social media marketing and brand communication services",
    theme: "light",
  },

  {
    id: 9,
    title: (
      <>
       GTM Strategy
      </>
    ),
    description:
      "Taking your brand to the right market.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-09-GTM-Strategy.jpg",
    alt: "Go-to-market strategy for growing businesses",
    theme: "dark",
  },

   {
    id: 10,
    title: (
      <>
       Photography
      </>
    ),
    description:
      "Making your products picture-perfect.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-10-Photography.jpg",
    alt: "Professional product and brand photography",
    theme: "light",
  },

   {
    id: 11,
    title: (
      <>
       Animation
      </>
    ),
    description:
      "Bringing your brand stories to life.",
    image:
      "https://dndesigns.co.in/uploads/pages/Card-11-Animation.jpg",
    alt: "Brand animation and motion graphics services",
    theme: "dark",
  },
];

  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "branding-agency-in-pune"}`}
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
      <section className="why-you-should-work-section mt-lg-4">
        <div className="container why-you-should-work-section-upper">
          <h2 className="why-you-should-work-section-head">
            Branding for Pune's Growing   {" "}
            <span className="why-you-should-work-section-head-span">
             Business Landscape
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Branding_for_Pune_Growing_Business_Landscape.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Branding strategies for growing businesses in Pune"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
                  Pune's business landscape brings together legacy industries, manufacturing businesses, technology companies and a growing consumer market. Alongside established enterprises, new FMCG, D2C, F&B, nutraceutical and supplement brand startups are entering the scene. As businesses explore new markets and customer segments, competition is no longer limited to the product itself. How a brand looks, communicates and presents its offerings can influence whether customers notice and choose it. 
                </p>

                 <p className="why-you-should-work-section-para">
                  As a branding agency in Pune, we help businesses translate their strengths into clear brand identities that build recognition and create a distinct presence across the market.
                </p>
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
                          <h2 className='our-packging-design-servics-section-head-row-head'>End-to-End Branding  <span className='our-packging-design-servics-section-head-row-head-span'>Services in Pune</span></h2>
                      </div>
                      <div className='col-12 col-sm-12 col-md-12 col-lg-5'>
                          <p className='our-packging-design-servics-section-head-row-para'>Your brand needs more than a memorable logo to make its mark. It needs a clear position, a consistent identity and communication that works wherever customers encounter it. As a branding company in Pune, we bring these elements together through <Link className="inter-linking-link" href="/branding">complete branding services</Link>:</p>
                          {/* <p className='our-packging-design-servics-section-head-row-para'>Our services include: </p> */}
                      </div>
                  </div>
      
                  {/* <PackagingDesignSwipper/> */}
                {/* <CityBrandingPagesSwipper/> */}
                <CityBrandingPagesSwipper slides={brandingSlides} />
            
              </div>
            </section>





         {/* Why You Should Work With Us */}
      <section className="why-you-should-work-section">
        <div className="container">
          <h2 className="why-you-should-work-section-head">
           Our Brand Building Process 
            <span className="why-you-should-work-section-head-span">
              {" "} for Pune Businesses 
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-2 order-lg-1">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
               Our process moves from understanding to execution. We start by learning about your business, audience, competitors and market, and use that to set a clear positioning, personality and voice. We then turn that direction into a <Link href="/brand-identity-design-services" className="inter-linking-link">visual identity</Link>, with a logo, colours and typography that express it. Finally, we apply the identity across packaging, digital platforms and sales materials, and document the rules so the brand stays uniform as it grows.
                </p>
                 <p className="why-you-should-work-section-para">
               <span className="why-you-should-work-section-para-span"> Brand Discovery</span> <FaArrowRight /> <span className="why-you-should-work-section-para-span"> Positioning Strategy</span> <FaArrowRight /> <span className="why-you-should-work-section-para-span"> Messaging & Voice </span> <FaArrowRight />  <span className="why-you-should-work-section-para-span"> Visual Identity </span> <FaArrowRight /> <span className="why-you-should-work-section-para-span"> Brand Application </span> <FaArrowRight />  <span className="why-you-should-work-section-para-span"> Brand Guidelines </span> 
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-lg-2">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Our_Brand_Building_Process_for_Pune_Businesses.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Brand-building process for businesses in Pune"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </section>



       



   

      {/* our brand jurnals */}
      <section id="ourworksection">
      <OurBrandsSectionHome heading1="Our " heading2="Brand Journals" />
       </section>



        {/* Key Elements of Effective Packaging Design */}
      <section className="key-elements-effective-section">
        <div className="container">
          <div className="key-elements-effective-section-container">
            <h2 className="key-elements-effective-section-container-heading">
              One Consistent Brand Across Every Touchpoint
            </h2>
            <p className="key-elements-effective-section-container-para">
             Customers rarely experience your brand in just one place. They may discover it on social media, your website, an e-commerce platform or come across its packaging in a store. Each interaction contributes to how they perceive your business. When these experiences feel disconnected, building recognition becomes harder. 
              </p>
               <p className="key-elements-effective-section-container-para">
            At <Link href="/" className="inter-linking-link">DN Designs</Link>, we bring your visual identity, packaging, website, catalogue and digital communication into one cohesive system. From product presentation to online brand experiences, every touchpoint follows a consistent direction. This helps your business communicate more clearly and gives customers a familiar experience wherever they encounter your brand.
              </p>
          </div>
        </div>
      </section>


       
      {/* Packaging Design Across Industries */}
      <section className="packaging-design-across-section">
        <div className="container">
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  Getting Your Brand Ready   {" "}
                  <span className="packaging-design-across-section-head-span">
                   for the Market
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
                Your product may be good, but it still needs to reach the right audience, at the right time, through the right channel. A <Link href="/go-to-market-strategy" className="inter-linking-link">go-to-market strategy</Link> makes that happen by bringing branding and launch planning together, so positioning, messaging and channel choices are settled before launch, not after.
                </p>
                  <p className="packaging-design-across-section-para">
                At DN Designs, we prepare your brand for the places where customers will find it. From retail stores and supermarkets to e-commerce and quick commerce, we align packaging, messaging, and launch communication with the way your product will reach and engage its audience, from shoppers to distributors.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="image-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Getting_Your_Brand_Ready_for_the_Market.webp"
                  className="img-fluid"
                  alt="	Brand strategy and market positioning for Pune businesses"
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
                  src="https://dndesigns.co.in/uploads/pages/Local_Understanding_Wider_Ambitions.webp"
                  className="img-fluid"
                  alt="Building scalable brand identities for Pune businesses"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  Local Understanding.   {" "}
                  <span className="packaging-design-across-section-head-span">
                     Wider Ambitions.
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
                  Your business may begin in Pune, but its ambitions can extend across India and beyond. As your brand grows, it often need to reach new audiences, enter different markets or introduce new products. That calls for a brand system that can adapt without losing its character.  
                </p>
                  <p className="packaging-design-across-section-para">
                We work with emerging ventures and established businesses to create brand systems that support these changing ambitions. From understanding local customer preferences to preparing brands for wider markets, our approach brings strategy and creative execution together. Our team helps businesses build a consistent presence that can grow with their next opportunity.
                </p>
              </div>
            </div>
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
      {/* <div className="packaging-design-india-consumers-section-parent">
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
        </section> */}

        {/* Packaging Design for Indian & International Consumers */}
        {/* <section className="packaging-design-india-consumers-section">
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
      </div> */}



      {/* How We Approach Packaging Design */}
      <section className="how-we-approach-section">
        <div className="container">
          <div className="row how-we-approach-section-row g-0">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="how-we-approach-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Rebranding_in_Pune_When_Your_Brand_Needs_to_Evolve.webp"
                  className="img-fluid"
                  alt="Rebranding services for growing businesses in Pune"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="how-we-approach-section-col-content">
                <h2 className="how-we-approach-section-col-head">
                 Rebranding in Pune: When Your Brand Needs to Evolve
                </h2>
                <p className="how-we-approach-section-col-para">
            As your business grows, it may need a fresh direction. Your audience may have shifted, your product range may have expanded, or your existing identity may no longer reflect what your business has become. <Link className="inter-linking-link" href="/rebranding">Rebranding</Link> gives you the opportunity to address these changes while retaining the value customers already associate with your name. 
                </p>
                 <p className="how-we-approach-section-col-para">
          At DN Designs, we look at what is working, what needs refining and where a different direction could make a difference. From updating brand positioning and visual identity to refreshing packaging and communication, we help businesses create an identity that reflects their next phase of growth.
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
