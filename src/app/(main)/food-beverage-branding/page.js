export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import "./fnb.css";
import TalkToUs from "@/Components/TalkToUs/TalkToUs";
import ContactUsBtn from "@/Components/ContactUsBtn/ContactUsBtn";
import Image from "next/image";
import Link from "next/link";
import StandAlonePackaging from "@/Components/StandAlonePackaging/StandAlonePackaging";
import Faqs from "@/Components/Faqs/Faqs";
import Breadcrumb from '@/Components/BreadCrumb/BreadCrumb';
import Form from "@/Components/Form/Form";
import StrategicFrameworkFNB from "@/Components/StrategicFrameworkFNB/StrategicFrameworkFNB";
import AOSProvider from "@/Components/AosProvider/AosProvider";

// import Script from "next/script";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import IndustriesPageHero from "@/Components/IndustriesPageHero/IndustriesPageHero";
import CTAMarqueSwipper from "@/Components/CTAMarqueSwipper/CTAMarqueSwipper";
import BookDirectCTABtn from "@/Components/BookDirectCTABtn/BookDirectCTABtn";
import BookDirectCallCTA from "@/Components/BookDirectCallCTA/BookDirectCallCTA";
import OurBrandsSectionHome from "@/Components/OurBrandsSectionHome/OurBrandsSectionHome";
import BookADirectCallNewCTASection from "@/Components/BookADirectCallNewCTASection/BookADirectCallNewCTASection";
import BrandAuditSwipperHome from "@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome";



// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("food-beverage-branding", null, false);
  } catch (error) {
    console.log("Food Beverage Branding", error);
    return {
      title: "Food Beverage Branding",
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


async function page() {
    let imageUrl = "https://dndesigns.co.in/uploads/pages/";

    // ---
        await connectDB();
        let pageData;
        try {
          pageData = await getPageById("food-beverage-branding", null, true);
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

        // hero banner data
        let heroLabel = "Turning Recipes and Formulas Into Brands People Trust";
        let heroHead = "Food And Beverage Branding Agency";
        let heroParaDesc = " A food or beverage brand gets judged in seconds, on a shelf, in a delivery app, or on a scroll, much before anyone actually tastes the product itself. Packaging, logo, messaging, colour, and other elements do the convincing first. And with D2C brands and legacy FMCG names, all fighting for the same eyeballs, that first impression has never mattered more. DN Designs works as a food and beverage branding agency, crafting strategy, identities, packaging, and go‑to‑market systems that turn products into brands people remember and buy from.";
        let pageHeroimgurl = "https://dndesigns.co.in/uploads/pages/foodandbaveragesherobannerimagerevised.webp.jpeg"

        const phases = [
  {
    number: "01",
    label: "PHASE ONE",
    title: "Discovery & Category Audit",
    desc: "We start by understanding your product and studying competitors, shelf context, consumer behaviour, and regulatory constraints. Everything is researched and clarified before a single design concept is proposed, so each recommendation is grounded in how the market actually works. ",
    // points: [
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
      
    // ],
  },
  {
    number: "02",
    label: "PHASE TWO",
    title: "Strategy & Positioning Planning",
    desc: "Next comes a defined brand territory, not a mood board but a clear point of view on what the brand stands for, who it's for and why it deserves shelf or app space.",
    // points: [
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    // ],
  },

    {
    number: "03",
    label: "PHASE THREE",
    title: "The Design Implementation",
    desc: "This is where design takes centre stage. Brand identity, packaging and websites are designed and developed with your vision and feedback integrated at every step. ",
    // points: [
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    // ],
  },

    {
    number: "04",
    label: "PHASE FOUR",
    title: "Go-to-Market Planning ",
    desc: "At this stage, we build your GTM strategy: where to sell, who to sell to, as well as how to price and distribute products and acquire and retain customers. This strategy ensures your business launches strong and grows consistently across physical and digital platforms. ",
    // points: [
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    // ],
  },

    {
    number: "05",
    label: "PHASE FIVE",
    title: "Launch & Monitoring",
    desc: "Once a brand is live, we track the response and refine messaging, packaging, or positioning if needed.  ",
    // points: [
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    //   "COMPETITIVE LANDSCAPE MAPPING",
    // ],
  },
];

 let phaseLabel = "Our Process";
 let phaseHead = "How We Take a Brand From Idea to Shelf ";

      
    // standalone
      const cards = [
        {
          id: 1,
          point: "01",
          title: "Visibility",
          description:
            "A brand that looks different and says something clear gets noticed faster, whether it's sitting on a shelf or showing up in someone's feed.",
          image: "https://dndesigns.co.in/uploads/pages/desktopfoodandbaverageshoverimageone.jpg",
        },
        {
          id: 2,
          point: "02",
          title: "Conversion",
          description:
            "When the messaging actually speaks to why someone should buy, more people follow through. Online carts fill up, and so do baskets at launch. ",
          image: "https://dndesigns.co.in/uploads/pages/desktopfoodandbaverageshoverimagefour.jpg",
        },
        {
          id: 3,
          point: "03",
          title: "Margin ",
          description:
            "Great F&B branding improves not just sales, but overall profitability by reducing price sensitivity and encouraging consistent repeat purchases. ",
          image: "https://dndesigns.co.in/uploads/pages/desktopfoodandbaverageshoverimagethree.jpg",
        },
        {
          id: 4,
          point: "04",
          title: "Loyalty",
          description:
            "A brand that feels captivating, credible and consistent is what brings a customer back a second and third time. It wins long-term loyalty.",
          image: "https://dndesigns.co.in/uploads/pages/desktopfoodandbaverageshoverimagetwo.jpg",
        },
      ];
    
      const mobileCrads = [
        {
          mobileImage: "https://dndesigns.co.in/uploads/pages/mobilefoodandbaverageshoverimageone.jpg",
        },
        {
          mobileImage: "https://dndesigns.co.in/uploads/pages/mobilefoodandbaverageshoverimagefour.jpg",
        },
        {
          mobileImage:
            "https://dndesigns.co.in/uploads/pages/mobilefoodandbaverageshoverimagethree.jpg",
        },
        {
          mobileImage: "https://dndesigns.co.in/uploads/pages/mobilefoodandbaverageshoverimagetwo.jpg",
        },
      ];
    
      const leftFaqs = [
        {
          question: "What does a food and beverage branding agency actually do?",
          answer:
            "A food and beverage branding agency helps create brands that stand out amidst tough competition and drive purchase. It's less about making things 'look pretty' and more about making decisions: what a brand says, how it looks, what its values and promises are, how it is different from competitors and why customers should choose it. A good F&B branding agency makes your brand recognisable, memorable and scalable through identity, packaging and website design as well as a strong GTM strategy.",
        },
        {
          question: "Do you work with startup food & beverage brands or only established companies?",
          answer:
            "Both, and honestly we enjoy the contrast. Startups need someone to help shape an idea into something sellable. Legacy brands usually need someone to help them stop looking dated without losing what people already trust them for.",
        },
        {
          question:
            "What's the difference between food branding and food packaging design?",
          answer:
            (<> Food branding is all about defining how the brand appears and communicates; what it stands for, what its promise is and how it is different from competitors. Packaging is where all these show up physically, on a product, in someone's hand. Strong branding gives your customers a reason to choose you, while strong packaging ensures customers notice, trust and choose your product.</>)
        },
    
        {
          question: "Can your food and beverage branding studio build a brand from scratch?",
          answer:
            "Yes, definitely. If you’re planning to launch a new food or beverage product in the market, we can handle the branding process at our brand design studio. Our experts can ensure your product launches confidently with strong branding backing it.",
        },
    
        {
          question:
            "What does a food & drinks branding package include?",
          answer:
            "A food & drinks branding package includes end-to-end branding services, including strategy, positioning, visual identity design and packaging design. As per customers’ needs, a food branding agency can also design a catalogue, website, digital marketing strategy and animation. At DN Designs, we understand the founder’s requirements and build a customised food & drinks branding package.",
        },

         {
          question:
            "Why is food and beverage packaging design so important?",
          answer:
            "Because for most products, packaging is the pitch. No salesperson exists to explain why it's worth buying (think of online stores and big retail stores). The pack has to do that job, fast, before someone's hand moves to a competitor's product instead.",
        },

         {
          question:
            "How do you approach packaging as part of a food and beverage branding process?",
          answer:
            "At our creative brand design studio, packaging is not designed in isolation. For us, it’s not a simple container; it’s a brand touchpoint. That’s why we design packaging that works across retail and e-commerce. Our approach brings together consistent brand identity, clear information hierarchy, strong SKU differentiation, cohesive pack architecture and purposeful front-of-pack communication. ",
        },

         {
          question:
            "Do your food and beverage packaging designs adhere to food labelling regulations?",
          answer:
            "Yes, as a food packaging design company, we ensure that our packaging designs effectively integrate legally required information on the label.",
        },

         {
          question:
            "Can you help launch my food & beverage brand?",
          answer:
            "Surely, our GTM services are designed specifically for this. We help your brand prepare for the launch and expansion into different areas, regions and channels.",
        },
      ];
    
      const rightFaqs = [
        {
          question: "What specific industries within the larger food and beverage category do you work in?",
          answer:
            "As a food & beverage branding agency, we work across the entire sector, be it packaged food, popular beverages, functional beverages, dairy, snacks, bakery, confectionery, frozen foods, health foods, spices, condiments, ready-to-eat meals, and more. ",
        },
        {
          question: "Do you work with D2C food and beverage brands? ",
          answer:
            "Yes, we build D2C F&B brands that stand out and grow in the competitive online space. We keep retail expansion in mind while designing so the brand easily transitions from digital to physical shelves when the time comes. ",
        },
    
        {
          question:
            "Do you work with functional beverage and wellness brands? ",
          answer:
            "Yes, at our F&B branding company, we have worked with multiple functional beverage and wellness brands. Branding for both these segments needs to strike a balance between creative design and conveying complex information (or benefits) clearly and simply. We help build functional beverage and wellness brands that have a distinctive identity, communicate clearly and work across physical and digital spaces.",
        },
    
        {
          question:
            "What makes food and beverage branding different in the Indian market?",
          answer:
            "Indian F&B market is vast and diverse. Consumer preferences vary and regional influences are significant. Add an intensely competitive online and offline market, price-conscious consumers and regulatory requirements, and food & beverage branding becomes a complex space to navigate. An F&B branding agency excels in creating identities and packaging design with these realities in mind so the product caters to the target audience and works across both traditional and modern market formats.",
        },
    
        {
          question: "Do you work with international food and beverage brands? ",
          answer:
            (<>Yes, absolutely. We are a Noida-based food and beverage branding firm, but we work with brands globally. We adapt our strategy, design and communication to suit the target audience and market so the brand creates an impact and earns profit. </>)
        },

         {
          question:
            "Can you help rebrand an existing food or beverage product?",
          answer:
            "Yes, we can certainly help rebrand an existing food or beverage product. And the tricky part here isn't the redesign; it's ensuring your customers who already know and buy the product aren’t confused and alienated. A rebrand done carelessly can lose trust faster than it built it.",
        },

         {
          question:
            "Can a food branding agency help with both packaging and digital marketing?",
          answer:
            "Yes, definitely. At DN Designs, we offer both as part of our branding and marketing services.",
        },

         {
          question:
            "Can you create visual content for our food and beverage brand? ",
          answer:
            "Yes, of course. Our range of branding and design services also includes visual content creation such as photography, video and animation. These services help bring your brand to life across websites, social media and ad campaigns.",
        },

         {
          question:
            "How long does a typical food and beverage branding project take?",
          answer:
            "It completely depends on the scope of work and the revisions required. ",
        },
      ];
    
      // form section content
      const FormHead = "Let's Talk Over a Cup of Coffee";
      const FormPara =
        "Every brand on a shelf right now started as someone's bet on an idea. We've spent years sitting with founders at exactly that stage, turning a product they believe in into something people actually reach for. If you're picturing your brand as the one shoppers grab without a second thought, that's a conversation worth having. No pitch deck required: just coffee and an honest look at where this could go.";
    
  return (
    <div>

     {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "food-beverage-branding"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

       {/*Breadcrumb*/}
      <section>
        <Breadcrumb />
      </section>

       {/* fnb page hero */}
       <IndustriesPageHero heroLabel={heroLabel} heroHead={heroHead} heroParaDesc={heroParaDesc} pageHeroimgurl={pageHeroimgurl}/>

      {/* fnb page hero */}
      {/* <section className="fnb-page-hero">
        <div className="container">
          <div className="row">

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="fnb-page-hero-content-col">
                <p className="fnb-page-hero-content-col-label-para">Turning Recipes and Formulas Into Brands People Trust </p>
                <h1 className="fnb-page-hero-content-col-head">Food And Beverage Branding Agency </h1>
                <p className="fnb-page-hero-content-col-desc-para">
                  A food or beverage brand gets judged in seconds, on a shelf, in a delivery app, or on a scroll, much before anyone actually tastes the product itself. Packaging, logo, messaging, colour, and other elements do the convincing first. And with D2C brands and legacy FMCG names, all fighting for the same eyeballs, that first impression has never mattered more. DN Designs works as a food and beverage branding agency, crafting strategy, identities, packaging, and go‑to‑market systems that turn products into brands people remember and buy from. 
                </p>
                <div className="fnb-page-hero-content-cta-div">
                    <TalkToUs/>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                <div className="fnb-page-hero-img-col">
                    <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesherobannerimagerevised.webp.jpeg" className="img-fluid fnb-page-hero-img-col-img"></img>
                </div>
            </div>

          </div>
        </div>
      </section> */}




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
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Label Design</h4>
                            <h4 className="our-port-btn">Brand Identity</h4>
                          </div> */}
                        </div>
      
                        <p>
                          Sparkling Mineral Water & Prebiotic Drinks Brand. We gave it a vibrant yet calming identity: a logo, a character and a can that fizzes with personality and freshness.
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
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Packaging</h4>
                            <h4 className="our-port-btn">Web Design</h4>
                          </div> */}
                        </div>
      
                        <p>
                        Cocktail bomb brand. From identity and packaging to website and social media strategy, we designed a brand as fun and explosive as the product itself.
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
                      <img src="https://dndesigns.co.in/uploads/pages/nwjkebhdn.webp" className="img-fluid" alt="Wlue's Makhana brand identity and packaging design"/>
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
                         Makhana brand. With a retro superhero-inspired identity and packaging, we gave it main-character energy, making it a Gen Z favourite and the snack aisle hero.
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
            src="https://dndesigns.co.in/uploads/videos/fmcg3sistersvideo.mp4"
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
                            <h3>3Sisters</h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Packaging</h4>
                            <h4 className="our-port-btn">Web Design</h4>
                          </div> */}
                        </div>
      
                        <p>
                        Premium Non-Alcoholic Drinks Brand. We built the digital home for a full lineup of their non-alcoholic beverages that are anything but ordinary.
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
                      <img src="https://dndesigns.co.in/uploads/pages/Untitled-sunny-singh.webp" className="img-fluid" alt="Food and beverage brand identity and packaging design by DN Designs"/>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Pureluxe</h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Brand Identity</h4>
                            <h4 className="our-port-btn">Label Design</h4>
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
                            <h3>1:AM </h3>
                          </div>
                          {/* <div className="our-port-btn-up">
                            <h4 className="our-port-btn">Web Design</h4>
                            <h4 className="our-port-btn">Brand Identity</h4>
                          </div> */}
                        </div>
      
                        <p>
                          Canned Cold Coffee Brand. From logo and identity to website and social media, we brewed a bold and pretty cool brand that Gen Z love vibing with. 
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* why f and b */}
            <section className="why-fandb-section">
              <div className="container">
              <div className="why-fandb-section-head-div">
              <h2 className="why-fandb-section-head">Why Food & Beverage Businesses <span className="why-fandb-section-head-span">Need A Branding Agency</span></h2>
              <TalkToUs/>
              </div>

              {/* WHY F&B NEW PARA */}
              <p className="why-fandb-new-para">
                An f&b branding agency helps your business stand out in a crowded market, in both D2C and retail spaces. Food branding experts define positioning that creates a distinctive market space; craft visual identity that works across SKUs; and build a packaging system (not just packaging) that balances design with compliance. The aim is to build recognition and trust, and drive quick purchase decisions.
              </p>
                <div className="row">
                  <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                    <div className="why-fandb-section-col">
                      <p className="why-fandb-section-col-para">Food and beverage brands don't compete on logic alone. They compete on instinct, trust and split-second shelf appeal. A shopper scanning a quick-commerce grid or a retail aisle decides in seconds whether a pack deserves a second look. Most brands lose that moment before they even get a chance to explain why their product is better. And trust, that’s paramount. Unlike clothing or tech brands, F&B products call for a different level of consumer trust because they’re all about health. A brand that feels unfamiliar and untrustworthy is rarely chosen and stands the risk of being forgotten quickly.</p>
                    </div>
                  </div>

                   <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                    <div className="why-fandb-section-col">
                      <p className="why-fandb-section-col-para">This is why food and beverage branding needs a different approach, one that not only creates desire, but also inspires confidence. A food and beverage branding agency understands this category. It therefore builds strategy, identity, packaging and messaging that win at first glance, communicate key information and differentiation efficiently and create instant trust. It ensures consistency across all touchpoints like signage, packaging, and digital presence. That consistency is what brings in the first purchase and then converts it into lasting trust and growing business profit.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>


             

            {/* everything-a-food */}
            <section className="everything-a-food-section">
              <div className="container">
              <div className="everything-a-food-section-head-div">
                <h2 className="everything-a-food-section-head">Everything a Food Brand Needs, <span className="everything-a-food-section-head-span"> Under One Roof</span></h2>
                <TalkToUs/>
                </div>

                <div className="row">
                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/brand-strategy">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">01 / STRATEGY</p>
                        <h2 className="everything-a-food-section-col-content-div-head">Brand Strategy</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">Before any design work begins, we define what a food or beverage brand stands for: its positioning, values and the promise it can actually keep. This foundation shapes every decision that follows, from naming to packaging to campaign tone.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedstrategy.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="	Food and beverage brand strategy and positioning"></img>
                    </div>
                    </Link>
                  </div>

                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/brand-identity-design-services">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">02 / Identity</p>
                        <h2 className="everything-a-food-section-col-content-div-head">Brand Identity</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">A brand's identity is more than a logo; it's the visual and verbal language that makes a product recognisable across a shelf, a delivery app and a social feed. As a food branding and design agency, we build identity systems that scale as SKUs and categories expand.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedidentity.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="Food and beverage brand identity design"></img>
                    </div>
                    </Link>
                  </div>

                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/packaging-design">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">03 / Design</p>
                        <h2 className="everything-a-food-section-col-content-div-head">Packaging Design</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">As a food and drink branding agency, we build packaging that wins attention first, and trust next. Together, they win customers. Our designs meet regulatory requirements and perform equally well on physical retail shelves, quick commerce, and marketplaces.  </p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedpackaging-design.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="Food and beverage packaging design for retail and ecommerce"></img>
                    </div>
                    </Link>
                  </div>
                  
                </div>


                
                <div className="row">
                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/branding">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">04 / Communication</p>
                        <h2 className="everything-a-food-section-col-content-div-head">Brand Communication</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">From product copy to social posts, brand communication is where a food brand's personality either lands or falls flat. We build communication that speaks with clarity and confidence, so a brand connects emotionally with its target audience and appears credible.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedbrand-communication.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="	Food and beverage brand communication and visual design"></img>
                    </div>
                    </Link>
                  </div>

                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/web-designing-services-in-india">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">05 / Website</p>
                        <h2 className="everything-a-food-section-col-content-div-head">Website Design</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">In the digital space, a website is often a food or beverage brand's first real storefront, and it needs to build trust as fast as a shelf pack does in a store. We designs and develop websites that convert browsers into buyers, with SEO built in from day one.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedwebsite-design.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="Food and beverage website design and digital brand experience"></img>
                    </div>
                    </Link>
                  </div>

                  <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                  <Link href="/go-to-market-strategy">
                    <div className="everything-a-food-section-col">
                      <div className="everything-a-food-section-col-content-div">
                        <p className="everything-a-food-section-col-content-div-para-label">06 / GTM</p>
                        <h2 className="everything-a-food-section-col-content-div-head">GTM Strategy</h2>
                        <p className="everything-a-food-section-col-content-div-para-desc">Launching a food or beverage product takes more than a good recipe: it takes the right launch and expansion strategy, listing strategy, and retail approach. Our GTM strategy maps how a brand actually reaches its first customers and builds momentum.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/foodandbaveragesupdatedgtm.jpg" className="img-fluid everything-a-food-section-col-img"
                      alt="Food and beverage go-to-market strategy and product launch planning"></img>
                    </div>
                    </Link>
                  </div>
                </div>
              </div>
            </section>



            
      {/* Retail Shelf screen */}

      <section className="retail-screen-shelf-section">
        <div className="container">

          <div className="row retail-screen-shelf-section-head-row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="retail-screen-shelf-section-head-col">
                <h2 className="retail-screen-shelf-section-head-col-heading">Food & Beverage Packaging Design - Built for Shelf, Screen & Everywhere Else</h2>
              </div>
                </div>

                 <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="retail-screen-shelf-section-head-col">
                <p className="retail-screen-shelf-section-head-col-para">As a food & beverage packaging design agency, we make sure your packaging gets noticed and creates an impact on shelves, in apps, on feeds and at home. We design complete packaging systems with consistent colour, typography, hierarchy and product information that work across SKUs and adapt to platforms without losing the core identity.</p>
              </div>
            </div>
          </div>

          {/* second row */}
          <div className="row retail-screen-shelf-section-second-row">

            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
              <div className="retail-screen-shelf-section-second-row-col-black">
                <h2 className="retail-screen-shelf-section-second-row-col-black-head">
                  Retail Shelf 
                </h2>
                <p className="retail-screen-shelf-section-second-row-col-black-para">
               Great shelf presence makes customers stop, notice and choose your product amidst a sea of competitors. Experts at our food packaging design agency combine category knowledge, shopper insights and sharp design craft to make sure your pack is impossible to ignore and easy to choose.
                </p>
              </div>
            </div>


              <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
              <div className="retail-screen-shelf-section-second-row-col-white">
                <h2 className="retail-screen-shelf-section-second-row-col-white-head">
                  Screen
                </h2>
                <p className="retail-screen-shelf-section-second-row-col-white-para">
              Customers may discover and purchase your products on a marketplace quick-commerce app, your own D2C site, or on a social media platform. As an experienced food packaging design company, we design packaging to pass that 100-pixel thumbnail test, so customers notice and tap on your product even before they have actually touched it.
                </p>
              </div>
            </div>


              <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
              <div className="retail-screen-shelf-section-second-row-col-black">
                <h2 className="retail-screen-shelf-section-second-row-col-black-head">
                 Elsewhere
                </h2>
                <p className="retail-screen-shelf-section-second-row-col-black-para">
                 Your F&B brand appears beyond the shelf and screen. It shows up at an event, a café counter, in a gifting box, on a delivery doorstep, and even in a vending machine, performing different jobs at different places. We build a flexible packaging design that adapts to the space it shows up at. It conveys your brand identity everywhere so you stay recognisable and memorable.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


        {/* FMCG Industries We Brand */}
      <section className="fmcg-industries-we-section">
        <div className="container">
        <div className="fmcg-industries-head-content">
          <h2 className="fmcg-industries-head">
            Food and Beverage{" "}
            <span className="fmcg-industries-head-span">Categories We Brand</span>
          </h2>
          </div>

          <div className="fmcg-industries-row-div">
          {/* 1 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/fmcgfoodandfirsticon.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/packagedsnackshoverredimage.svg" className="fmcg-industries-icon"
              alt="Packaged snacks branding and packaging design"></img>
              </div>

              <p className="fmcg-industries-para">Packaged Snacks</p>
            </div>
            {/* 2 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/bevargegesfmcgbraningicon.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/confectionnaryhoverimagered.svg" className="fmcg-industries-icon"
              alt="confectionnaryhoverimagered.svg"></img>
              </div>
              <p className="fmcg-industries-para">Confectionery</p>
            </div>
            {/* 3 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/fmcgbraningicondaiiry.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/dairyandfrozenfoodhoverimagered.svg" className="fmcg-industries-icon"
              alt="Dairy and frozen food branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Dairy & Frozen Foods</p>
            </div>
            {/* 4 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/fmcgbraningiconconfectinary.svg" className="fmcg-industries-icon"></img> */}

              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/readytoeatreadytocookhoverred.svg" className="fmcg-industries-icon"
              alt="	Ready-to-eat and ready-to-cook food branding"></img>
              </div>
              <p className="fmcg-industries-para">Ready-to-eat and Ready-to-cook</p>
            </div>
            {/* 5 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/groceryfmcgbraningicon.svg" className="fmcg-industries-icon"></img> */}

              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/juicesandsoftdrinkswedjf.svg" className="fmcg-industries-icon"
              alt="Juice and soft drink branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Juices & Soft Drinks</p>
            </div>
            {/* 6 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/personalcasrefmcgbraningicon.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/teaandcoffeeehoverimage.svg" className="fmcg-industries-icon"
              alt="	Tea and coffee brand packaging and identity design"></img>
              </div>
              <p className="fmcg-industries-para">Tea & Coffee</p>
            </div>
            {/* 7 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/fmcgbraningiconhomecare.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/juicesandsoftdrinkswedjf.svg" className="fmcg-industries-icon"
              alt="Juice and soft drink branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Caffeinated Drinks</p>
            </div>
            {/* 8 */}
            <div className="fmcg-industries-single-col-div">
              {/* <img src="https://dndesigns.co.in/uploads/pages/fmcgbraningiconbabycare.svg" className="fmcg-industries-icon"></img> */}
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/packagedwatrhoverimage.svg" className="fmcg-industries-icon"
              alt="Packaged water branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Packaged Water</p>
            </div>
            {/* 9 */}
            <div className="fmcg-industries-single-col-div">
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/functinalbevaragesekhfkhover.svg" className="fmcg-industries-icon"
              alt="	Functional beverage branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Functional Beverages</p>
            </div>
            {/* 10 */}
            <div className="fmcg-industries-single-col-div">
              <div className="fmcg-industries-icon-div">
              <img src="https://dndesigns.co.in/uploads/pages/nutracuticalhealthewd.svg" className="fmcg-industries-icon"
              alt="	Nutraceutical and health food branding and packaging design"></img>
              </div>
              <p className="fmcg-industries-para">Nutraceuticals & Health Foods</p>
            </div>
          </div>
        </div>
      </section>



       {/* Businesses We Brand For */}

      <section className="bussiness-we-brand-section">
        <div className="container">
          <h2 className="bussiness-we-brand-section-head">Businesses We Brand For</h2>
          <div className="row">

            <div className="col-12 col-sm-12 col-md-12 col-lg-3 mt-4">
              <div className="bussiness-we-brand-section-col-div-black">
                <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesevenimage.png" className="img-fluid foodandbevaragesevenimage"
                alt="	Food and beverage brand illustration"></img>
                 <h2 className="bussiness-we-brand-section-col-div-number-black">01</h2>
                 <div className="bussiness-we-brand-section-col-div-bottom-black">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-black">Food & Beverage Startups</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-black">
                    Launch your new brand into the market with confidence. As a startup food & beverage branding agency, we build your brand from scratch. From brand strategy, naming, and positioning to visual identity and packaging designs, we craft a powerful brand that earns both attention and revenue. 
                  </p>
                 </div>
              </div>
            </div>


             <div className="col-12 col-sm-12 col-md-12 col-lg-3 mt-4">
              <div className="bussiness-we-brand-section-col-div-black-white">
                 <div className="bussiness-we-brand-section-col-div-bottom-white">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-white">Established Businesses Ready to Rebrand</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-white">
                    Give your brand a new identity so it stays relevant as times change. Introduce new SKUs and expand into new markets with clarity and conviction. We redesign your identity, packaging, and communication while ensuring the recognition you’ve built over the years stays intact.
                  </p>
                 </div>
                  <h2 className="bussiness-we-brand-section-col-div-number-white">02</h2>
                  <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesoddimage.png" className="img-fluid foodandbevaragesoddimage"
                  alt="Food and beverage brand growth illustration"></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-3 mt-4">
              <div className="bussiness-we-brand-section-col-div-black">
                <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesevenimage.png" className="img-fluid foodandbevaragesevenimage"></img>
                 <h2 className="bussiness-we-brand-section-col-div-number-black">03</h2>
                 <div className="bussiness-we-brand-section-col-div-bottom-black">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-black">CPG & FMCG Brands</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-black">
                   Whether it’s a day-to-day product or a new category in the food and beverage industry, CPG and FMCG brands must ensure they capture attention and give customers a reason to choose them. At our food branding company, we craft brands that achieve exactly that in the fast-moving consumer market. 
                  </p>
                 </div>
              </div>
            </div>


              <div className="col-12 col-sm-12 col-md-12 col-lg-3 mt-4">
              <div className="bussiness-we-brand-section-col-div-black-white">
                 <div className="bussiness-we-brand-section-col-div-bottom-white">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-white">D2C Brands</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-white">
                   Online competition for D2C food and beverage brands is fierce. Within a few seconds, they have to attract attention, communicate value and earn a place in the cart. We build D2C food and beverage brands that cut through the digital clutter and get chosen, repeatedly. Planning to move to the retail space? Our brand designs adapt to physical retail environments effortlessly.
                  </p>
                 </div>
                  <h2 className="bussiness-we-brand-section-col-div-number-white">04</h2>
                   <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesoddimage.png" className="img-fluid foodandbevaragesoddimage"></img>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* Book a call directly with our founders */}
      <div className="BookADirectCallNewCTASection-padding">
      <BookADirectCallNewCTASection/>
      </div>





            


      {/* OUR STRATEGIC FRAMEWORK desktop*/}
      <div className="fnb-our-framework-dektop">
      <StrategicFrameworkFNB phases={phases} phaseLabel={phaseLabel} phaseHead={phaseHead}/>
      </div>

      {/* OUR STRATEGIC FRAMEWORK mobile*/}
       <section className="our-stregetic-framework fnb-our-framework-mobile">
        <div className="container">
        <div className="our-stregetic-framework-head-content-div">
        <p className="our-stregetic-framework-label-para">Our Process</p>
        <h2 className="our-stregetic-framework-head">How We Take a Brand From <span className="our-stregetic-framework-head-span">Idea to Shelf </span></h2>
        </div>

         {/* phase 1 */}
         <AOSProvider>
         <div data-aos="fade-right" data-aos-duration="1500">
          <div className="row our-stregetic-framework-row" >
          <div className="col">
            <div className="our-stregetic-framework-col-content-div">
            <p className="our-stregetic-framework-col-content-div-label-para">PHASE ONE</p>
            <h2 className="our-stregetic-framework-col-content-div-head">Discovery & Category Audit</h2>
            <p className="our-stregetic-framework-col-content-div-desc-para">We start by understanding your product and studying competitors, shelf context, consumer behaviour, and regulatory constraints. Everything is researched and clarified before a single design concept is proposed, so each recommendation is grounded in how the market actually works.</p>
            {/* <ul className="our-stregetic-framework-col-content-div-unorderd-list">
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
            </ul> */}
            </div>
          </div>
          </div>
          </div>
          </AOSProvider>

           {/* phase 2 */}
           <AOSProvider>
            <div data-aos="fade-left" data-aos-duration="1500">
          <div className="row our-stregetic-framework-row">
          <div className="col">
            <div className="our-stregetic-framework-col-content-div">
            <p className="our-stregetic-framework-col-content-div-label-para">PHASE TWO</p>
            <h2 className="our-stregetic-framework-col-content-div-head">Strategy & Positioning Planning</h2>
            <p className="our-stregetic-framework-col-content-div-desc-para">Next comes a defined brand territory, not a mood board but a clear point of view on what the brand stands for, who it's for and why it deserves shelf or app space.</p>
            {/* <ul className="our-stregetic-framework-col-content-div-unorderd-list">
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
            </ul> */}
            </div>
          </div>
          </div>
          </div>
          </AOSProvider>
        {/* phase 3 */}
        <AOSProvider>
         <div data-aos="fade-right" data-aos-duration="1500">
          <div className="row our-stregetic-framework-row">
          <div className="col">
            <div className="our-stregetic-framework-col-content-div">
            <p className="our-stregetic-framework-col-content-div-label-para">PHASE THREE</p>
            <h2 className="our-stregetic-framework-col-content-div-head">The Design Implementation</h2>
            <p className="our-stregetic-framework-col-content-div-desc-para">This is where design takes centre stage. Brand identity, packaging and websites are designed and developed with your vision and feedback integrated at every step. </p>
            {/* <ul className="our-stregetic-framework-col-content-div-unorderd-list">
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
            </ul> */}
            </div>
          </div>
          </div>
          </div>
          </AOSProvider>


           {/* phase 4 */}
        <AOSProvider>
         <div data-aos="fade-left" data-aos-duration="1500">
          <div className="row our-stregetic-framework-row">
          <div className="col">
            <div className="our-stregetic-framework-col-content-div">
            <p className="our-stregetic-framework-col-content-div-label-para">PHASE FOUR</p>
            <h2 className="our-stregetic-framework-col-content-div-head">Go-to-Market Planning</h2>
            <p className="our-stregetic-framework-col-content-div-desc-para">At this stage, we build your GTM strategy: where to sell, who to sell to, as well as how to price and distribute products and acquire and retain customers. This strategy ensures your business launches strong and grows consistently across physical and digital platforms. </p>
            {/* <ul className="our-stregetic-framework-col-content-div-unorderd-list">
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
            </ul> */}
            </div>
          </div>
          </div>
          </div>
          </AOSProvider>


 {/* phase 5 */}
        <AOSProvider>
         <div data-aos="fade-right" data-aos-duration="1500">
          <div className="row our-stregetic-framework-row">
          <div className="col">
            <div className="our-stregetic-framework-col-content-div">
            <p className="our-stregetic-framework-col-content-div-label-para">PHASE FIVE</p>
            <h2 className="our-stregetic-framework-col-content-div-head">Launch & Monitoring</h2>
            <p className="our-stregetic-framework-col-content-div-desc-para">Once a brand is live, we track the response and refine messaging, packaging, or positioning if needed.  </p>
            {/* <ul className="our-stregetic-framework-col-content-div-unorderd-list">
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
              <li className="our-stregetic-framework-col-content-div-list-item">COMPETITIVE LANDSCAPE MAPPING</li>
            </ul> */}
            </div>
          </div>
          </div>
          </div>
          </AOSProvider>


        </div>
      </section> 


      {/* case studies section */}
            {/* case studies our brands section */}
        <OurBrandsSectionHome heading1="Our " heading2="Brand Journals"/> 






      {/* stand alone hover section */}
            <section className="standalone-sec-pac">
        <div className="container">
          <div className="row headg-row-div">
            <h2 className="text-center headg">
              What Actually Changes {" "}
              <span className="every-pr"> When Branding's Done Right </span>{" "}
            </h2>
          </div>
        </div>
        <StandAlonePackaging cards={cards} mobileCrads={mobileCrads} />
      </section>





     

    



      {/* Looking for something */}

      {/* Looking for something */}
{/*       
            <section className="looking-for-someone">
              <div className="container">
                <div className="looking-for-someone-container">
                  <p className="looking-for-someone-para">Ready to Bring Your Brand       <br></br> to Life? Get on a call with us. </p>
                  <TalkToUs/>
                </div>
              </div>
            </section> */}

       <BookDirectCallCTA/>



      {/* Book a call directly with our founders */}
      {/* <section className="book-a-call-section">
        <div className="container">
          <div className="book-a-call-section-container">
            <div className="row">
              <div className="col-12 col-sm-12 col-md-12 col-lg-6">
              <div className="book-a-call-section-col">
                <h2 className="book-a-call-section-col-head">Book a call directly with our founders</h2>
                <p className="book-a-call-section-col-para-desc">A food or beverage brand gets judged in seconds. We craft strategy, identities, packaging, and GTM systems that turn products into brands people remember and buy from.</p>
                <TalkToUs/>
              </div>
              </div>

              <div className="col-12 col-sm-12 col-md-12 col-lg-6">
                <div className="book-a-call-section-col">
                  <img src="https://dndesigns.co.in/uploads/pages/2-3.webp" className="img-fluid book-a-call-section-col-img"></img>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}



      


       {/* Why DN Designs? desktop*/}
                  {/* <section className="why-dn-designs">
                    <div className="container">
                      <div className="row">
                       
                        <div className="div-of-abs-img">
                             <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_5.jpg"}
                          alt="why-dn-designs"
                          className="abs-img abs-img-1"
                        />
            
                        <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_1.jpeg"}
                          alt="why-dn-designs"
                          className="abs-img abs-img-2"
                        />
            
                        <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_2.jpg"}
                          alt="why-dn-designs"
                          className="abs-img abs-img-3"
                        />
            
                        <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_3.jpg"}
                          alt="why-dn-designs"
                          className="abs-img abs-img-4"
                        />
            
                        <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_4.jpg"}
                          alt="why-dn-designs"
                          className="abs-img abs-img-5"
                        />
                        </div>
            
                      </div>
            
                      <div className="row why-dn-sec-content-row">
                        <div className="col-12 col-lg-6">
                          <h2 className="why-dn-head">Why DN Designs? </h2>
                          <p className="why-dn-para">
                           Strong branding helps F&B businesses stand out, build loyalty, lower the CAC and increase profitability. At DN Designs, we work across positioning, strategy, packaging and design to make the brand impossible to ignore. We help food startups, D2C businesses, FMCG, snack and beverage brands build an identity and shelf presence that survive tough competition and achieve success. Businesses show up with an idea and leave with a brand built to compete from day one. Whatever the brand needs to take on its market (strategy, packaging, a website that actually converts), our food branding experts build it, and build it to win.
                          </p>
                        </div>
            
                        <div className="col-12 col-lg-6 why-dn-sec-content-btn-col">
                          <TalkToUs/>
                        </div>
                      </div>
                    </div>
                  </section>
             */}
                  {/* Why DN Designs? mobile*/}
            
                  {/* <div className="why-dn-designs-mobile">
                    <div className="container">
                    <div className="why-dn-designs-mobile-content">
                    <h2 className="why-dn-designs-mobile-head">Why DN Designs?</h2>
                      <p className="why-dn-designs-mobile-para">Strong branding helps F&B businesses stand out, build loyalty, lower the CAC and increase profitability. At DN Designs, we work across positioning, strategy, packaging and design to make the brand impossible to ignore. We help food startups, D2C businesses, FMCG, snack and beverage brands build an identity and shelf presence that survive tough competition and achieve success. Businesses show up with an idea and leave with a brand built to compete from day one. Whatever the brand needs to take on its market (strategy, packaging, a website that actually converts), our food branding experts build it, and build it to win.</p>
                      <TalkToUs/>
                      </div>
            
                      <div className="row">
                        <div className="col-6">
                           <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_5.jpg"}
                          alt="why-dn-designs"
                          className="img-fluid"
                        />
                        </div>
                        <div className="col-6">
                           <img
                          src={"https://dndesigns.co.in/uploads/pages/2_mob.jpg"}
                          alt="why-dn-designs"
                          className="img-fluid"
                        />
                        </div>
                      </div>
            
                       <div className="row why-dn-designs-mobile-mid-div">
                        <div className="col-12">
                           <img
                          src={"https://dndesigns.co.in/uploads/pages/creative_agency_1.jpeg"}
                          alt="why-dn-designs"
                          className="img-fluid"
                        />
                        </div>
                      </div>
            
                      <div className="row">
                        <div className="col-6">
                           <img
                          src={"https://dndesigns.co.in/uploads/pages/3_mob.jpg"}
                          alt="why-dn-designs"
                          className="img-fluid"
                        />
                        </div>
                        <div className="col-6">
                           <img
                          src={"https://dndesigns.co.in/uploads/pages/4_mob.jpg"}
                          alt="why-dn-designs"
                          className="img-fluid"
                        />
                        </div>
                      </div>
            
                    </div>
                  </div>
            */}

            <CTAMarqueSwipper/>

             {/* brand audit */}
                    <section className="dman-brand-audit-for-margin">
                        <BrandAuditSwipperHome/>
                    </section>

           



       {/* faqs */}
            <section className="faqs">
              <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
            </section>
      
            {/* Form */}
            <Form
              FormHead={FormHead}
              FormPara={FormPara}  
            />
            
                </div>
  );
}

export default page;
