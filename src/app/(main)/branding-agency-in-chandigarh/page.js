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
    seo = await getPageById("branding-agency-in-chandigarh", null, false);
  } catch (error) {
    console.log("Branding Design Agency In Chandigarh", error);
    return {
      title: "Branding Design Agency in Chandigarh",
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
    pageData = await getPageById("branding-agency-in-chandigarh", null, true);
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
  const title = "Branding Agency in Chandigarh: Building Distinctive Brands ";
  const description =
    "As a branding agency in Chandigarh, we help businesses build recognisable, meaningful brands through research, strategic thinking, creative design and consistent communication. ";

  // form section content
  const FormHead = "Ready to Build a Stronger Brand?";
  const FormPara =
    (<>Whether you're developing a new brand, planning a product launch, refreshing your packaging or repositioning an established business, the right branding approach can help you communicate your value and connect with your customers. Tell us about your business, your objectives and the challenges you're looking to address. Let's explore how strategy and creative design can help take your brand forward. Get in touch with DN Designs to discuss your branding project.</>);

  // faqs content
  const leftFaqs = [
    {
      question:
        "Which industries in Chandigarh can benefit from professional branding services?",
      answer: (
        <>
          Businesses in pharmaceuticals, sports nutrition, food processing, agro-based products, bakery, dairy and herbal formulations can benefit from professional branding services in Chandigarh. A recognisable identity, product packaging, and clear communication help them present their offerings effectively to their intended customers.
        </>
      ),
    },
    {
      question:
        "Can a branding agency in Chandigarh help businesses launch new products?",
      answer: (
        <>
          Yes. A branding agency can support product launches through market positioning, brand and packaging design, product messaging and <Link href="/go-to-market-strategy" className="inter-linking-link">go-to-market planning</Link>. Bringing these elements together helps businesses introduce new products with a distinctive identity, clear market positioning and consistent communication across customer touchpoints.
        </>
      ),
    },
    {
      question: "What is the difference between brand identity and brand strategy?",
      answer:
        (<>Brand strategy defines a business's positioning and direction based on its audience, market and competitors. Brand identity translates that strategy into visual and verbal elements, including logos, colours, typography and messaging.</>),
    },
    {
      question:
        "What should businesses consider when choosing a branding agency in Chandigarh?",
      answer:
        (<>Businesses should look for an agency that understands their industry, target audience and business goals. Reviewing its portfolio, <Link href="/case-studies" className="inter-linking-link">case studies</Link>, strategic approach, range of services and project process can help assess the quality of its work and determine whether it is the right fit for their requirements.  </>),
    },
  ];

  const rightFaqs = [
    {
      question:
        "Can a Chandigarh business hire a branding agency for individual design services?",
      answer:
        (<>Yes. Chandigarh businesses can hire a branding agency for support with a specific requirement, such as packaging design, brand identity design or website design, rather than a complete branding project.  </>),
    },
    {
      question: "Can a branding agency in Chandigarh help businesses build brands for global markets?",
      answer:
        (<>Yes. Branding can be developed to suit national and international audiences by considering regional preferences, market expectations, packaging regulations and communication requirements. This helps businesses create a brand that resonates with target audiences while maintaining a consistent identity across markets.</>),
    },
    {
      question:
        "Can an established business update its packaging without changing its entire brand identity?",
      answer: (
        <>
      Yes. Packaging design can be updated while retaining recognisable elements such as the logo, colours and typography. This allows businesses to refresh their product presentation without losing familiarity with existing customers.
        </>
      ),
    },
    {
      question:
        "Why are brand guidelines important for a growing business?",
      answer: (
        <>
          Brand guidelines establish how logos, colours, typography, imagery and messaging should be used across different platforms and materials. They help maintain a consistent identity as businesses introduce new products and expand their communication.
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
        Brand Strategy & Positioning
      </>
    ),
    description: " A clear brand direction aligned with your business goals. ",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh02-Brand-Strategy-and-Positioning.webp",
    alt: "Brand strategy and positioning services in Chandigarh",
    theme: "dark",
  },

  {
    id: 2,
    title: (
      <>
        Naming and Messaging
      </>
    ),
    description: "Memorable names and meaningful brand communication.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh03-Naming-and-Messaging.webp",
    alt: "Brand naming and messaging services for Chandigarh businesses",
    theme: "light",
  },

  {
    id: 3,
    title: (
      <>
       Brand Identity Design
      </>
    ),
    description: "A distinctive and recognisable visual identity.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh04-Brand-Identity-Design.webp",
    alt: "Brand identity design services in Chandigarh",
    theme: "dark",
  },

  {
    id: 4,
    title: (
      <>
        Packaging Design
      </>
    ),
    description: "Packaging that communicates and differentiates your products.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh05-Packaging-Design.webp",
    alt: "Packaging design services for brands in Chandigarh",
    theme: "light",
  },

  {
    id: 5,
    title: (
      <>
       Go-to-Market Strategy
      </>
    ),
    description: "Your product launch, positioning and route-to-market plan.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh06-Go-to-Market-Strategy.webp",
    alt: "Go-to-market strategy for growing businesses in Chandigarh",
    theme: "dark",
  },

  {
    id: 6,
    title: "Photography",
    description: "Engaging visuals for products and brand communication.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh07-Photography.webp",
    alt: "Professional product and brand photography services",
    theme: "light",
  },

  {
    id: 7,
    title: "Animation",
    description: "Brand idea communication through motion and storytelling.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh08-Animation.webp",
    alt: "Brand animation and motion graphics services",
    theme: "dark",
  },

  {
    id: 8,
    title: (
      <>
        Brand Guidelines Design
      </>
    ),
    description:
      "Rulebook for consistency across all brand applications.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh09-Brand-Guidelines-Design.webp",
    alt: "Brand guidelines and visual identity design",
    theme: "light",
  },

  {
    id: 9,
    title: (
      <>
       Digital Presence
      </>
    ),
    description:
      "A cohesive identity across digital platforms.",
    image:
      "https://dndesigns.co.in/uploads/pages/Chandigarh10-Digital-Presence.webp",
    alt: "Digital presence and online brand experience design",
    theme: "dark",
  },

];

  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "branding-agency-in-chandigarh"}`}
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
            Chandigarh: A City of Enterprise   {" "}
            <span className="why-you-should-work-section-head-span">
             and Ambition
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Chandigarh-A-City-of-Enterprise-and-Ambition.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Branding strategies for growing businesses in Chandigarh"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
                  Known for its planned sectors, modernist architecture and tree-lined avenues, Chandigarh has a distinct urban character. Its business landscape extends across Mohali and Panchkula, with companies in pharmaceuticals, sports nutrition, food processing and agro-based products, alongside manufacturers of Ayurvedic and herbal formulations. These businesses serve different markets and customer groups, each with distinct expectations, product requirements, and purchasing preferences.  
                </p>

                 <p className="why-you-should-work-section-para">
                 As a branding studio in Chandigarh, we consider these differences when <Link href="/brand-identity-design-services" className="inter-linking-link">developing brand identities</Link>, taking into account what a business offers, who it wants to reach and how it wants to be perceived. 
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
                          <h2 className='our-packging-design-servics-section-head-row-head'>Branding Services for Businesses  <span className='our-packging-design-servics-section-head-row-head-span'>in Chandigarh</span></h2>
                      </div>
                      <div className='col-12 col-sm-12 col-md-12 col-lg-5'>
                          <p className='our-packging-design-servics-section-head-row-para'>We offer a range of branding services to help businesses build and strengthen their brand.</p>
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
           Branding Across Bakery, Dairy 
            <span className="why-you-should-work-section-head-span">
              {" "} and Nutraceuticals
            </span>
          </h2>
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-2 order-lg-1">
              <div className="why-you-should-work-section-col">
                <p className="why-you-should-work-section-para">
               From breads, cakes, and confectionery to flavoured yoghurt and milk-based drinks, bakery and dairy product brands are prominent across Chandigarh, Mohali, and Panchkula. Nutraceuticals add another dimension to this growing market. Businesses in these segments need branding that helps customers identify their products, communicate quality, establish trust and choose them over competitors. <Link href="/brand-identity-design-services" className="inter-linking-link">Visual identity design</Link> and packaging play an important role here, influencing how products are noticed, understood and remembered. 
                </p>
                 <p className="why-you-should-work-section-para">
               As a branding company in Chandigarh, we build a distinct and credible market presence that helps brands get noticed and chosen.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-lg-2">
              <div className="why-you-should-work-section-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Branding-Across-Bakery-Dairy-and-Nutraceuticals.webp"
                  className="why-you-should-work-section-img img-fluid"
                  alt="Branding for bakery, dairy and nutraceutical businesses"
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
       
      {/* Packaging Design Across Industries */}
      <section className="packaging-design-across-section">
        <div className="container">
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  The Thinking Behind Every   {" "}
                  <span className="packaging-design-across-section-head-span">
                   Brand We Create
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
               A brand's identity goes beyond aesthetics, communicating its values, offerings and the impression it wants to create. We shape these elements into its personality, visual language and communication style.
                </p>
                  <ul className="packaging-design-across-section-para-list">
                    <li className="packaging-design-across-section-para"><b>Brand Positioning:</b> Identifying details that set the brand apart from competitors.</li>

                     <li className="packaging-design-across-section-para"><b>Brand Personality:</b>  Defining the traits and values that give the brand its character.</li>

                      <li className="packaging-design-across-section-para"><b>Visual Language:</b> Selecting colours, typography and imagery that express the brand's values, personality and positioning.</li>

                       <li className="packaging-design-across-section-para"><b>Tone of Voice:</b> Finding a communication style that feels natural and speaks to its audience.</li>

                        <li className="packaging-design-across-section-para"><b>Design Application:</b> Ensuring the identity works across packaging, digital platforms and other brand materials.</li>
                  </ul>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="image-col">
                <img
                  src="https://dndesigns.co.in/uploads/pages/The-Thinking-Behind-Every-Brand-We-Create.webp"
                  className="img-fluid"
                  alt="Brand strategy and identity design for Chandigarh businesses"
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
                  src="https://dndesigns.co.in/uploads/pages/Finding-Your-Brands-Place-in-the-Market.webp"
                  className="img-fluid"
                  alt="Finding the right market position for your brand in Chandigarh"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2">
              <div className="packaging-design-across-section-col">
                <h2 className="packaging-design-across-section-head">
                  Finding Your Brand's Place   {" "}
                  <span className="packaging-design-across-section-head-span">
                     in the Market
                  </span>
                </h2>
                <p className="packaging-design-across-section-para">
                Two businesses can sell similar products, but what makes customers choose one brand over another often goes beyond the product itself. We look at what competing brands offer, how they communicate with customers, and what people value when making a choice. This helps us understand where a business has an advantage and how to communicate its value.
                </p>
                  <p className="packaging-design-across-section-para">
                As a branding studio in Chandigarh, we use these insights to <Link href="/brand-positioning" className="inter-linking-link">develop positioning strategies</Link> based on each business's strengths, audience and objectives. Whether entering an established category or targeting a specific customer group, we help define what the brand should be known for and what sets it apart.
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
            Building a Consistent Brand Experience 
            </h2>
            <p className="key-elements-effective-section-container-para">
            Customers encounter brands across packaging, websites, social media, catalogues and physical stores. Differences in colours, typography, imagery or messaging can make the brand experience feel disconnected. Maintaining a consistent visual identity and communication style across these touchpoints helps customers recognise the brand, wherever they interact with it. 
              </p>
               <p className="key-elements-effective-section-container-para">
            As a <Link className="inter-linking-link" href="/">brand identity design studio</Link>, DN Designs brings this consistency to life through cohesive identity systems, detailed brand guidelines and thoughtful design applications. From packaging and catalogues to websites and social media creatives, we ensure every element reflects the same brand character while adapting to the needs of each platform. 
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
                    src="https://dndesigns.co.in/uploads/pages/Strategic-Branding-for-Business-Growth.webp"
                    className="packaging-design-india-consumers-section-col-img img-fluid"
                    alt="Strategic branding for businesses expanding into new markets"
                  ></img>
                </div>
              </div>

              <div className="col-12 cl-sm-12 col-md-12 col-lg-6 packaging-design-india-consumers-section-row">
                <div className="packaging-design-india-consumers-section-col">
                  <h2 className="packaging-design-india-consumers-section-col-head">
                   Strategic Branding for   {" "}
                    <span className="packaging-design-india-consumers-section-col-head-span">
                      {" "}
                    Business Growth
                    </span>
                  </h2>
                  <p className="packaging-design-india-consumers-section-col-para">
                 As a business grows, its branding needs to keep pace with changing priorities. New product launches, expanding product ranges and evolving customer expectations can influence how a brand communicates its value. 
                  </p>
                  <p className="packaging-design-india-consumers-section-col-para">
                As a <Link href="/brand-strategy" className="inter-linking-link">brand strategy agency</Link>, we create brand systems that allow businesses to expand their offerings, explore new markets and respond to changing needs. From visual identity to messaging and packaging, we build cohesive foundations that support future growth while keeping the brand recognisable and consistent.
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
                  Preparing Your Brand 
                    <span className="packaging-design-india-consumers-section-col-head-span">
                      {" "}
                    for New Markets
                    </span>
                  </h2>
                  <p className="packaging-design-india-consumers-section-col-para">
                  Many businesses based in Chandigarh have ambitions that extend well beyond their home market, targeting customers across India and international destinations. Reaching these audiences requires branding and packaging that consider regional preferences, category expectations, cultural nuances, market-specific requirements, and local legal compliance. 
                  </p>
                   <p className="packaging-design-india-consumers-section-col-para">
                    As a <Link href="/branding" className="inter-linking-link">brand development agency</Link>, we help ambitious businesses build identities that travel well. We research each target market, adapt messaging, visuals, and packaging to local tastes, and keep your core values consistent everywhere. Our team ensures your packaging meets legal labelling and regulatory requirements, keeping your brand compliant. In the end, we create branding that earns trust and drives growth. 
                  </p>
                </div>
              </div>

              <div className="col-12 cl-sm-12 col-md-12 col-lg-6 order-1 order-lg-2">
                <div className="packaging-design-india-consumers-section-col">
                  <img
                    src="https://dndesigns.co.in/uploads/pages/Preparing-Your-Brand-for-New-Markets.webp"
                    className="packaging-design-india-consumers-section-col-img img-fluid"
                    alt="Preparing brands for growth and entry into new markets"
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
                  src="https://dndesigns.co.in/uploads/pages/Rebranding-An-Established-Brand.webp"
                  className="img-fluid"
                  alt="Rebranding strategy and identity design for established businesses"
                ></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="how-we-approach-section-col-content">
                <h2 className="how-we-approach-section-col-head">
                Rebranding An Established Brand
                </h2>
                <p className="how-we-approach-section-col-para">
           As businesses evolve, their original branding may no longer reflect their current values and positioning. New product lines, changing customer expectations, new market entry, evolving business goals and new partnerships can also call for a fresh branding approach. In short, the business may have grown, but its visual identity and communication might still reflect an earlier stage.
                </p>
                 <p className="how-we-approach-section-col-para">
         As a <Link href="/rebranding" className="inter-linking-link">rebranding agency</Link>, we assess what’s still working and what needs updating or work from scratch so the existing identity reflects the business today. This could involve refining the brand's positioning, updating its visual identity or redesigning its packaging. The aim is to reflect the business as it stands today while retaining the recognition it has already built.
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
