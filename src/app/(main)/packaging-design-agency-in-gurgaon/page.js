export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from 'react';
import "./packaging-design-agency-in-noida.css"
import HomePageHeroNew from '@/Components/HomePageHeroNew/HomePageHeroNew';
import PackagingDesignSwipper from '@/Components/PackagingDesignSwipper/PackagingDesignSwipper';
import OurBrandsSectionHome from '@/Components/OurBrandsSectionHome/OurBrandsSectionHome';
import BookADirectCallNewCTASection from '@/Components/BookADirectCallNewCTASection/BookADirectCallNewCTASection';
import BookDirectCallCTA from '@/Components/BookDirectCallCTA/BookDirectCallCTA';
import IndustriesSectionNewLayout from '@/Components/IndustriesSectionNewLayout/IndustriesSectionNewLayout';
import CTAMarqueSwipper from '@/Components/CTAMarqueSwipper/CTAMarqueSwipper';
import Link from 'next/link';
import Faqs from '@/Components/Faqs/Faqs';
import Form from '@/Components/Form/Form';

import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import CityBrandingPagesSwipper from '@/Components/CityBrandingPagesSwipper/CityBrandingPagesSwipper';
import BrandAuditSwipperHome from '@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome';


// meta data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("packaging-design-agency-in-gurgaon", null, false);
  } catch (error) {
    console.log("Packaging Design Agency In Gurgaon", error);
    return {
      title: "Packaging Design Agency in Gurgaon",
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
      pageData = await getPageById("packaging-design-agency-in-gurgaon", null, true);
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
  const title = "Packaging Design Company in Gurgaon: Creative Ideas, Distinctive Packaging";
  const description =
    "As a packaging design company in Gurgaon, we create strategy-led label designs that stand out and turn glances into sales, on shelf and screen. ";


    // form section content
      const FormHead = "Ready to Give Your Product a Fresh Look?";
      const FormPara =
        "Whether you're launching a new product, expanding your range or refreshing existing packaging, the right design can help your brand make a stronger impression. At DN Designs, we work with businesses across different categories to develop packaging that reflects their identity and speaks to their audience. Get in touch with our team to discuss your project and explore what's possible.";
    
      // faqs content
      const leftFaqs = [
        {
          question:
            "How do I find the right packaging design partner in Gurugram?",
          answer:
            (<>Look at the <Link href="/case-studies" className="inter-linking-link">agency's portfolio</Link>, the range of industries it has worked with and how it approaches each project. Check that the team brings strategy and creative depth, and that it understands how material and finish can shape the look and feel of a pack, so the design suits the product and the brand. It also helps to ask early about budget, timelines and revision policy, so you know what to expect before the project begins.</>),
        },
        {
          question: "Which product categories can you work with?",
          answer:
            (<>Our work covers F&B, FMCG, spices, health and wellness, cosmetics and beauty, fashion, jewellery and electronics, among others. Each project is approached according to the product, its audience and the market it serves. </>),
        },
        {
          question: "Can you create designs for different types of product packaging?",
          answer:
            "Yes. We design artwork for different pack formats, including boxes, bottles, cans, jars, cartons, pouches, packets, sachets and labels. The pack itself comes from your manufacturer or supplier, and we design what goes on it: brand, visuals and product information. The design is shaped by the format, how the product will be sold and where it will be seen.",
        },
        {
          question: "Can you design packaging for pouch-based food products?",
          answer:
            "Yes. Pouch packaging design is a big part of what we do for snacks, spices, dry foods and other packaged goods. We create the artwork, including brand elements, visuals and product information, and fit it to the print area your manufacturer provides. We also plan how the pack will look on retail shelves and in online listings.",
        },
        {
          question: "Do you offer packaging design services for startups and new brands?",
          answer:
            (<>Yes. As a creative packaging design studio, we work with startups and new brands on packaging that introduces the brand, makes the product easy to understand and gives it a clear place on the shelf or screen. We begin with the target audience, product category and <Link href="/brand-positioning" className="inter-linking-link">brand positioning</Link>, and design with future range extensions in mind, so new variants fit in without a redesign.</>),
        },
      ];

      const rightFaqs = [
          {
            question: "How does packaging design differ for online stores and quick-commerce platforms?",
            answer:
              "Packaging for online retail needs to work across product listings, delivery and the customer's unboxing experience. For brands selling through D2C websites or quick-commerce platforms such as Blinkit and Zepto, product visibility, clear information and suitable packaging formats are important considerations.",
          },
          {
            question: "Do you design product labels with mandatory information?",
            answer:
              "Yes, this is part of our design work from the beginning. We plan the layout to leave space for licences, ingredient declarations, manufacturer and marketer details, the nutritional value table and safety information. We place each one in a clear hierarchy that is easy to read and does not crowd the brand package design.",
          },
          {
            question: "Can you redesign the packaging of an existing product?",
            answer:
              (<>Yes. Our packaging redesign work can include refreshing the visual identity, improving how the product is communicated or making an existing range more consistent. We begin by reviewing the current packaging to understand what should change and what should stay, so the redesign builds on the brand equity you already have.</>),
          },
          {
            question: "Can you design packaging for a range with several SKUs?",
            answer:
              (<>Yes. We design packaging for single products and for full ranges with multiple variants, flavours or sizes. We create a common design system first, with shared layouts, colours and brand elements, then give each SKU its own cue so shoppers can tell variants apart at a glance. This keeps the range consistent on shelf and screen, and makes it easier to add new variants later.</>),
          },
          {
            question: "How long does a packaging design project take, and what does it cost?",
            answer:
              (<>Timelines and budgets depend on the number of SKUs, the pack formats, the depth of research and strategy involved, and how many rounds of feedback the design needs. A single pack usually moves faster than a full range. Share your brief, product category and launch date, and we will outline a clear timeline and cost before the project begins. </>),
          }
        ];


  // services swipper slides data
  const brandingSlides = [
  {
    id: 1,
    title: (
      <>
        FMCG
      </>
    ),
    description: "Packaging that wins attention on crowded, fast-moving shelves.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-1-FMCG.webp",
    alt: "Brand strategy for businesses in Calicut",
    theme: "dark",
  },

  {
    id: 2,
    title: (
      <>
        Food & Beverage (F&B)
      </>
    ),
    description: "Visuals that show flavour, freshness and appetite appeal.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-2-Food-and-Beverage.webp",
    alt: "Brand positioning strategy for Calicut businesses",
    theme: "light",
  },

  {
    id: 3,
    title: (
      <>
        Health & Wellness
      </>
    ),
    description: "Clear product communication that builds trust.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-3-Health-and-Wellness.webp",
    alt: "Brand naming and messaging strategy for Calicut businesses",
    theme: "dark",
  },

  {
    id: 4,
    title: (
      <>
        Skincare, Cosmetic & Beauty
      </>
    ),
    description: "A refined look, texture and finish that signal quality.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-4-Skincare-Cosmetic-and-Beauty.webp",
    alt: "Brand identity design for Calicut businesses",
    theme: "light",
  },

  {
    id: 5,
    title: (
      <>
        Jewellery
      </>
    ),
    description: "A premium, gift-worthy first impression.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-5-Jewellery.webp",
    alt: "Packaging design for Calicut brands",
    theme: "dark",
  },

  {
    id: 6,
    title: "Fashion, Lifestyle and Clothing",
    description: "Styling that reflects the brand's personality.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-6-Fashion-Lifestyle-and-Clothing.webp",
    alt: "Go-to-market strategy for Calicut businesses",
    theme: "light",
  },

  {
    id: 7,
    title: "Electronics & Consumer Durables",
    description: "A clear hierarchy that presents features and product information.",
    image:
      "https://dndesigns.co.in/uploads/pages/packging-gurgoan-7-Electronics-and-Consumer-Durables.webp",
    alt: "Brand and product photography for Calicut businesses",
    theme: "dark",
  },

];

      
    

      
    return (
        <div>

          {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "packaging-design-agency-in-gurgaon"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}
      
             {/*.....hero...... */}
                 {/* <HomePageHero title={title} description={description} /> */}
                 <HomePageHeroNew title={title} description={description}/>
                 


    {/* work portfolio */}
      <section className="portfolio">
        <div className="container">
          <h2 className="text-center">
            Our<span className="every-pr"> Work Portfolio</span>
          </h2>

          <div className="row port-row">
            {/* <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                      <img src="https://dndesigns.co.in/uploads/pages/Untitled-sunny-singh.webp" className="img-fluid" />
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Pureluxe</h3>
                          </div>
                          <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Brand Identity</h4>
                            <h4 className="our-port-btn">Label Design</h4>
                          </div>
                        </div>
      
                        <p>
                          For the protein bar brand ‘Pureluxe’, we crafted a premium packaging design to appeal to its health-conscious and taste-driven consumers. The design captures the essence of indulgence and sophistication while balancing nutrition and flavour appeal. Each of the three variants reflects a modern and premium identity and creates a strong shelf presence.
                        </p>
                      </div>
                    </div>
                  </div> */}

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                {/* <video
                  src="https://dndesigns.co.in/uploads/videos/enli.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                /> */}
                <img src="https://dndesigns.co.in/uploads/pages/fmcgnectarpure.jpg.jpeg" className="img-fluid" alt="Nectarpure whey protein brand packaging designed by DN Designs"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Nectarpure</h3>
                    </div>
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Label Design</h4>
                      <h4 className="our-port-btn">Brand Identity</h4>
                    </div> */}
                  </div>

                  <p>
                    Whey protein brand. We crafted a clean, minimal identity and
                    label design to position it as a lifestyle product, not
                    another gym supplement.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                {/* <video
                  src="https://dndesigns.co.in/uploads/videos/3ewhbhfderbj.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                /> */}
                <img src="https://dndesigns.co.in/uploads/pages/let.jpg" className="img-fluid" alt="Let's Supp nutraceutical brand identity and packaging design"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Let’s Supp</h3>
                    </div>
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Packaging</h4>
                      <h4 className="our-port-btn">Web Design</h4>
                    </div> */}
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

            {/* <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                      <img src="https://dndesigns.co.in/uploads/pages/fluke.webp" className="img-fluid" />
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Fluke</h3>
                          </div>
                          <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Brand Identity</h4>
                            <h4 className="our-port-btn">Label Design</h4>
                          </div>
                        </div>
      
                        <p>
                          For Fluke, a functional beverage brand, we created a clean, premium can design to resonate with its young & health-conscious audience. Through our design, we clearly highlighted key elements such as logo, functional benefits & flavour cues (accent colours behind the logo). With a white background, we created space for every element to shine.
                        </p>
                      </div>
                    </div>
                  </div> */}

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/nwjkebhdn.webp"
                  className="img-fluid"
                 alt="Wlue's makhana snack packaging with retro superhero branding"/>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Wlue's</h3>
                    </div>
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Brand Identity</h4>
                      <h4 className="our-port-btn">Packaging</h4>
                    </div> */}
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
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                {/* <img src="https://dndesigns.co.in/uploads/pages/thames-5.webp" className="img-fluid" /> */}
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
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Brand Identity</h4>
                      <h4 className="our-port-btn">Label Design</h4>
                    </div> */}
                  </div>

                  <p>
                    Canned Cold Coffee Brand. From logo and identity to website
                    and social media, we brewed a bold and pretty cool brand
                    that Gen Z love vibing with.
                  </p>
                </div>
              </div>
            </div>

            {/* <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                      <img src="https://dndesigns.co.in/uploads/pages/nwjkebhdn.webp" className="img-fluid" />
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Wlue's</h3>
                          </div>
                          <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Brand Identity</h4>
                            <h4 className="our-port-btn">Packaging</h4>
                          </div>
                        </div>
      
                        <p>
                          Makhana brand Wlue’s wanted to establish itself as a premium snacking brand globally. Its target audience were Gen Zers. Accordingly, we created colourful and eye-catching packaging designs for all its variants to appeal to its young and fun-loving audience.
                        </p>
                      </div>
                    </div>
                  </div> */}

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
               {/* <video
                  src="https://dndesigns.co.in/uploads/videos/fmcg3sistersvideo.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                /> */}
                <img src="https://dndesigns.co.in/uploads/pages/Untitled-sunny-singh.webp" className="img-fluid" alt="Pureluxe premium protein bar packaging and brand identity"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Pureluxe</h3>
                    </div>
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Label Design</h4>
                      <h4 className="our-port-btn">Web Design</h4>
                    </div> */}
                  </div>

                  <p>
                   Premium Protein Bar Brand. We designed the packaging and digital experience that celebrates indulgence and taste while balancing nutrition and health.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                {/* <video
                  src="https://at1am.com/wp-content/uploads/2026/03/IMG_5792_1.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                /> */}
                <img src="https://dndesigns.co.in/uploads/pages/egwdjjbjhewFLUKE.jpg.jpeg" className="img-fluid" alt="Fluke functional energy drink can and brand identity design"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Fluke</h3>
                    </div>
                    {/* <div className="our-port-btn-up">
                      <h4 className="our-port-btn">Label Design</h4>
                      <h4 className="our-port-btn">Packaging</h4>
                    </div> */}
                  </div>

                  <p>
                    For this functional beverage brand, we crafted a complete brand identity, including a minimal, premium logo and can design that communicates clarity, focus and functional energy at a glance.
                  </p>
                </div>
              </div>
            </div>
          </div>

           <div className="row port-row">
                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                        <img src="https://dndesigns.co.in/uploads/pages/newupdatednbrendKozu.jpg.jpeg" className="img-fluid" alt="Kozu caffeinated water bottle branding and packaging design"></img>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Kozu</h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Logo Design</h4>
                            <h4 className="our-port-btn">Label Design</h4>
                          </div> */}
                        </div>
      
                        <p>
                        Caffeinated water brand. For this first-of-its-kind beverage in India, we designed a bold and minimal brand identity and packaging to help it stand out, build trust and boost recall.
                        </p>
                      </div>
                    </div>
                  </div>

              
                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                      <img src="https://dndesigns.co.in/uploads/pages/rekwhrfdjbrrat_03.jpg.jpeg" className="img-fluid" alt="Brrat energy drink can packaging and visual identity"/>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Brrat</h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Logo Design</h4>
                            <h4 className="our-port-btn">Label Design</h4>
                          </div> */}
                        </div>
      
                        <p>
                         For Brrat Energy drink, our work spanned brand identity, logo, can packaging and website design - each built to hit as hard and be as unapologetic as the drink itself.
                        </p>
                      </div>
                    </div>
                  </div>


                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
                    <div className="port-div">
                      
           {/* <img src="https://dndesigns.co.in/uploads/pages/cta-swipperrewbdfjdoodh-soda.jpg.jpeg" className='img-fluid'></img> */}
            <video src="https://dndesigns.co.in/uploads/videos/doodhsodavideoforindustrypageswjendewjdb.mp4" playsInline autoPlay muted loop className="img-fluid"></video>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Doodh Soda</h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Web Design</h4>
                            <h4 className="our-port-btn">Brand Identity</h4>
                          </div> */}
                        </div>
      
                        <p>
                          A category first: India’s first milk-based soda brand. We built a brand identity and label design that felt just as unexpected, bold, expressive, confident and fun as the product itself. 
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
        </div>
      </section>


      {/* Why You Should Work With Us */}
      <section className='why-you-should-work-section'>
        <div className='container'>
            <h2 className='why-you-should-work-section-head'>Gurgaon's Expanding <span className='why-you-should-work-section-head-span'>Commercial Landscape</span></h2>
            <div className='row'>

                <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
                    <div className='why-you-should-work-section-col'>
                        <img src="https://dndesigns.co.in/uploads/pages/Gurgaons-Expanding-Commercial-Landscape.webp" className='why-you-should-work-section-img img-fluid' alt="Creative packaging design solutions for brands by DN Designs in Noida"></img>
                    </div>
                </div>

                <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
                    <div className="why-you-should-work-section-col">
                        <p className='why-you-should-work-section-para'>Gurugram has grown into an important business centre, with a strong presence of corporate offices, technology companies, startups and retail businesses. The city has also seen a rise in food, beverage, lifestyle and consumer brands, including direct-to-consumer (D2C) businesses selling through their own websites, e-commerce stores and quick-commerce platforms such as Blinkit and Zepto. Each caters to a different audience and has its own product and packaging requirements.</p>
                        <p className='why-you-should-work-section-para'>As a packaging design agency in Gurugram, we see this every day. Brands here compete on crowded shelves and smaller screens, so thoughtful packaging design in Gurgaon has to consider brand identity, product presentation and shelf appeal together.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Our Packaging Design Services */}
      <section className='our-packging-design-servics-section'>
        <div className='container'>
            <div className='row our-packging-design-servics-section-head-row'>
                <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                    <h2 className='our-packging-design-servics-section-head-row-head'>Packaging Design for a   <span className='our-packging-design-servics-section-head-row-head-span'>Range of Industries</span></h2>
                </div>
                <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                    <p className='our-packging-design-servics-section-head-row-para'>Gurgaon's business landscape includes brands across food and beverage, FMCG, clothing, healthcare and beauty. Each category has its own packaging requirements, whether it's pouch packaging design for packaged food or a label for a skincare product. Our work spans several industries, including:</p>
                    {/* <p className='our-packging-design-servics-section-head-row-para'>Our services include: </p> */}
                </div>
            </div>

            {/* <PackagingDesignSwipper/> */}
             <CityBrandingPagesSwipper slides={brandingSlides} />
             
        </div>
      </section>





      {/* our brand jurnals */}
      <section id="ourworksection">
      <OurBrandsSectionHome heading1="Our " heading2="Brand Journals"/>
       </section>


         {/* How We Approach Packaging Design */}
       <section className='how-we-approach-section'>
        <div className='container'>
          <div className='row how-we-approach-section-row g-0'>
            <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
              <div className='how-we-approach-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Key-Considerations-in-Packaging-Design.webp" className='img-fluid' alt="DN Designs strategic approach to product packaging design"></img>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
              <div className='how-we-approach-section-col-content'>
                
                <h2 className='how-we-approach-section-col-head'>Key Considerations in Packaging Design</h2>
                <p className='how-we-approach-section-col-para'>Good packaging design balances visual appeal with practical requirements. Every element on a pack shapes how customers see, understand and remember a product, so each one needs a deliberate answer. Here are the questions we ask at DN Designs before a design moves forward:</p>
                <ul className='how-we-approach-section-col-list'>
                  <li className='how-we-approach-section-col-list-item'>How should the brand identity and logo sit on the pack?</li>
                  <li className='how-we-approach-section-col-list-item'>Which colours and typography reflect the brand's personality?</li>
                  <li className='how-we-approach-section-col-list-item'>What product information and messaging should customers see first?</li>
                  <li className='how-we-approach-section-col-list-item'>Does the visual hierarchy guide the eye in a few seconds?</li>
                   <li className='how-we-approach-section-col-list-item'>What texture, finish and feel suit the look the brand wants?</li>
                    <li className='how-we-approach-section-col-list-item'>Does the label design leave clear space for mandatory information?</li>
                     <li className='how-we-approach-section-col-list-item'>Will the pack stand out on the shelf and work in everyday use?</li>
                </ul>

                {/* <img src="https://dndesigns.co.in/uploads/pages/packgingdesignagecyswipperladder.png" className='img-fluid how-we-approach-section-ladder-image'></img> */}
              </div>
            </div>

          </div>
        </div>
       </section>


         {/* How We Approach Packaging Design */}
       <section className='how-we-approach-section'>
        <div className='container'>
          <div className='row how-we-approach-section-row g-0'>
            

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-2 order-lg-1'>
              <div className='how-we-approach-section-col-content'>
                
                <h2 className='how-we-approach-section-col-head'>How We Take a Packaging Project Forward</h2>
                <p className='how-we-approach-section-col-para'>Every packaging project begins with understanding the product, its audience and the market it will enter. Our approach as a packaging design agency in Gurgaon takes these factors into account, from researching the category and defining the strategy to developing the visual design and preparing the final artwork. The process involves the following stages:</p>
                <ul className='how-we-approach-section-col-list'>
                  <li className='how-we-approach-section-col-list-item'><b>Understanding the Brief:</b> goals, product and audience</li>
                  <li className='how-we-approach-section-col-list-item'><b>Researching the Category:</b> competitors and shelf context</li>
                  <li className='how-we-approach-section-col-list-item'><b>Defining Strategy:</b> positioning before visuals</li>
                  <li className='how-we-approach-section-col-list-item'><b>Exploring Visual Directions:</b> colour, type and texture</li>
                   <li className='how-we-approach-section-col-list-item'><b>Finalising Concept and Designing:</b> bringing the chosen direction to life</li>
                    <li className='how-we-approach-section-col-list-item'><b>Reviewing and Refining:</b> collaborative, with unlimited revisions</li>
                     <li className='how-we-approach-section-col-list-item'><b>Preparing Final Artwork:</b> print-ready files</li>
                </ul>

                {/* <img src="https://dndesigns.co.in/uploads/pages/packgingdesignagecyswipperladder.png" className='img-fluid how-we-approach-section-ladder-image'></img> */}
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2'>
              <div className='how-we-approach-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/How-We-Take-a-Packaging-Project-Forward.webp" className='img-fluid' alt="DN Designs strategic approach to product packaging design"></img>
              </div>
            </div>

          </div>
        </div>
       </section>





   


      {/* book a call with founder */}
       <BookDirectCallCTA/>

       {/* Packaging Design for Indian & International Consumers */}
       <section className='packaging-design-india-consumers-section'>
        <div className='container-fl'>
          <div className='row g-0'>

            <div className='col-12 cl-sm-12 col-md-12 col-lg-6'>
              <div className='packaging-design-india-consumers-section-col'>
                   <img src="https://dndesigns.co.in/uploads/pages/Packaging-Design-for-Shelf-Screen-and-Events.webp" className='packaging-design-india-consumers-section-col-img img-fluid' alt="Indian product packaging design and brand identity portfolio"></img>
              </div>
            </div>

            <div className='col-12 cl-sm-12 col-md-12 col-lg-6 packaging-design-india-consumers-section-row'>
              <div className='packaging-design-india-consumers-section-col'>
                <h2 className='packaging-design-india-consumers-section-col-head'>Packaging Design <span className='packaging-design-india-consumers-section-col-head-span'> for Shelf, Screen and Events </span></h2>
                <p className='packaging-design-india-consumers-section-col-para'>Great packaging has to work in more than one place. As a packaging design company in Gurgaon, we design packs that hold attention on the shelf, where a shopper decides in seconds, and stay clear and recognisable on the screen, from e-commerce listings to quick-commerce thumbnails on Blinkit and Zepto.</p>

                  <p className='packaging-design-india-consumers-section-col-para'>The same design also needs to perform at events and trade shows, where products are displayed, handled and compared up close. We plan hierarchy, colour and finish so a pack makes an impact from a distance and rewards a closer look. Whether you need packaging design for startups or a full range for an established name, every design is built to work wherever customers meet it.</p>
              </div>
            </div>

          </div>
        </div>
       </section>

          {/* Packaging Design Across Industries */}
      <section className='packaging-design-across-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
              <div className='packaging-design-across-section-col'>
                <h2 className='packaging-design-across-section-head'>
                  Building a Consistent Brand <span className='packaging-design-across-section-head-span'>Identity Through Packaging</span>
                </h2>
                <p className='packaging-design-across-section-para'>Packaging is often one of the first ways customers encounter a brand, so it should feel connected to the business's wider identity. The logo, colours, typography and tone of communication need to work together across product packaging, label design, shipping boxes, websites and social media.</p>

                <p className='packaging-design-across-section-para'>This matters most when a business has several products or sells through different channels. As a <Link className="inter-linking-link" href="/packaging-design">creative packaging design studio</Link> working on product packaging design in Gurgaon, we plan shared cues, then give each product room to stand out. The result is an identity customers recognise, whether they discover the brand in a store or on an online platform.</p>
                {/* <div className='packaging-design-across-section-col-points-div'>
                  <span className='packaging-design-across-section-col-points'>FMCG</span>
                  <span className='packaging-design-across-section-col-points'>Food & Beverage</span>
                  <span className='packaging-design-across-section-col-points'>Health & Wellness</span>
                  <span className='packaging-design-across-section-col-points'>Jewellery</span>
                  <span className='packaging-design-across-section-col-points'>Skincare & Beauty</span>
                  <span className='packaging-design-across-section-col-points'>Fashion & Lifestyle</span>
                  <span className='packaging-design-across-section-col-points'>Electronics & Consumer Durables</span>
                </div> */}
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
              <div className='image-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Building-a-Consistent-Brand-Identity-Through-Packaging.webp" className='img-fluid' alt="Packaging design projects and creative product branding by DN Designs"></img>
              </div>
            </div>

          </div>
        </div>
      </section>


         {/* Packaging Design Across Industries */}
      <section className='packaging-design-across-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-2 order-lg-1'>
              <div className='image-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Designing-Packaging-for-Indian-and-International-Markets.webp" className='img-fluid' alt="Packaging design projects and creative product branding by DN Designs"></img>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2'>
              <div className='packaging-design-across-section-col'>
                <h2 className='packaging-design-across-section-head'>
                  Designing  for Indian and  <span className='packaging-design-across-section-head-span'>International Markets</span>
                </h2>
                <p className='packaging-design-across-section-para'>Packaging design for Indian and international markets differs because audiences read packs differently. Language and script, colour associations, cultural symbols, pack sizes, design sensibilities and legal requirements all shift by region. A colour that signals celebration in one market may carry another meaning elsewhere, and a pack size that suits Indian households may not suit overseas shelves.</p>

                <p className='packaging-design-across-section-para'>We design packaging that works for its intended audience and market. We study how the target audience shops, then adapt typography, imagery, tone and layout to match. We incorporate legally required information and key product details into a clear hierarchy, keeping every pack readable, true to the brand, and tailored to the target audience.</p>
                {/* <div className='packaging-design-across-section-col-points-div'>
                  <span className='packaging-design-across-section-col-points'>FMCG</span>
                  <span className='packaging-design-across-section-col-points'>Food & Beverage</span>
                  <span className='packaging-design-across-section-col-points'>Health & Wellness</span>
                  <span className='packaging-design-across-section-col-points'>Jewellery</span>
                  <span className='packaging-design-across-section-col-points'>Skincare & Beauty</span>
                  <span className='packaging-design-across-section-col-points'>Fashion & Lifestyle</span>
                  <span className='packaging-design-across-section-col-points'>Electronics & Consumer Durables</span>
                </div> */}
              </div>
            </div>

            

          </div>
        </div>
      </section>


       


     
             {/* IndustriesSectionNewLayout */}       
              <IndustriesSectionNewLayout/>

              {/* Your Packaging Design Partner in Noida */}
              <section className='your-packaging-design-noida-section'>
                <div className='container'>
                  <h2 className='your-packaging-design-noida-section-heading'>What Makes DN Designs the Right <span className='your-packaging-design-noida-section-heading-span'>Packaging Design Partner?</span></h2>

                   <div className='row'>
                  <div className='col-12 col-sm-12 col-md-12 col-lg-5 mt-4'>
                    <div className='your-packaging-design-noida-section-img-col'>
                    <img src="https://dndesigns.co.in/uploads/pages/What-Makes-DN-Designs-the-Right-Packaging-Design-Partner.webp" className='your-packaging-design-noida-section-img img-fluid' alt="Creative packaging design collaboration between DN Designs and brands"></img>
                    </div>
                  </div>

                  <div className='col-12 col-sm-12 col-md-12 col-lg-7 mt-4'>
                    <div  className='your-packaging-design-noida-section-ewdjhe'>
                      <div>
                      <p className='your-packaging-design-noida-section-content-col'>Finding the right packaging design company in Gurugram means working with a team that understands both the creative and practical sides of packaging. <Link href="/" className='inter-linking-link'>DN Designs</Link> brings 8+ years of experience across food and beverage, FMCG, healthcare, beauty and lifestyle, with expert designers who put strategy before visuals, so every pack has a clear idea behind it.</p>
                      <p className='your-packaging-design-noida-section-content-col'>We work collaboratively and offer unlimited revisions until the design feels right. We take a considered approach to texture, finish and feel, so premium and distinctive packs leave the right tactile impression. Whether you're launching a new product or updating an existing range, you get a dedicated partner from first concept to final artwork.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/What-Makes-DN-Designs-the-Right-Packaging-Design-Partner-Banner.webp" className='your-packaging-design-noida-section-content-col-img img-fluid' alt="DN Designs partnering with businesses for strategic packaging design"></img>
                    </div>
                  </div>
                </div>
                </div>
              </section>


              {/* Key Elements of Effective Packaging Design */}
       <section className='key-elements-effective-section'>
        <div className='container'>
          <div className='key-elements-effective-section-container'>
            <h2 className='key-elements-effective-section-container-heading'>Beyond Packaging Design</h2>
            <p className='key-elements-effective-section-container-para'>Packaging is one part of what we do. As a design agency in Gurgaon, DN Designs offers a range of branding, design and marketing services that help businesses build a presence well beyond the pack. Our services include:</p>
            <div className='key-elements-effective-section-span-div'>
              <span className='key-elements-effective-section-span'>Brand Strategy & Positioning</span>
              <span className='key-elements-effective-section-span'>Brand Identity Design</span>
              <span className='key-elements-effective-section-span'>GTM Strategy</span>
              <span className='key-elements-effective-section-span'>Website Design</span>
              <span className='key-elements-effective-section-span'>Digital Marketing</span>
              <span className='key-elements-effective-section-span'>Social Media Marketing</span>
              <span className='key-elements-effective-section-span'>Photography</span>
              <span className='key-elements-effective-section-span'>Animation</span>
            </div>
          </div>
        </div>
       </section>


       {/* brand audit */}
       <BrandAuditSwipperHome/>


              {/* what brewing in dn */}
              <CTAMarqueSwipper/>




               {/* faqs */}
              
                    <section className="faqs">
                      <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
                    </section>

                    
              
                    {/* Form */}
                    <Form FormHead={FormHead} FormPara={FormPara}  />
                    








        </div>
    );
}

export default Page;
