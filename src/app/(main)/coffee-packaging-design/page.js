export const dynamic = "force-dynamic";
export const revalidate = 0;


import React from 'react';
import IndustriesPageHero from "@/Components/IndustriesPageHero/IndustriesPageHero";
import "./coffe-branding.css"
// import Script from "next/script";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import Breadcrumb from '@/Components/BreadCrumb/BreadCrumb';
import GreatCoffeeDeservesSection from '@/Components/GreatCoffeeDeservesSection/GreatCoffeeDeservesSection';
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import OurCoffeeBranding from '@/Components/OurCoffeeBranding/OurCoffeeBranding';
import BringingEveryBrandDetailTabs from '@/Components/BringingEveryBrandDetailTabs/BringingEveryBrandDetailTabs';
import BookDirectCallCTA from '@/Components/BookDirectCallCTA/BookDirectCallCTA';
import Faqs from '@/Components/Faqs/Faqs';
import Form from '@/Components/Form/Form';
import BrandAuditSwipperHome from '@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome';
import CTAMarqueSwipper from '@/Components/CTAMarqueSwipper/CTAMarqueSwipper';
import SocialMediaPageHero from '@/Components/SocialMediaPageHero/SocialMediaPageHero';




// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("coffee-packaging-design", null, false);
  } catch (error) {
    console.log("Coffee Packaging Design", error);
    return {
      title: "Coffee Packaging Design",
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


const Page = async() => {

     // ---
              await connectDB();
              let pageData;
              try {
                pageData = await getPageById("coffee-packaging-design", null, true);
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
  let heroLabel = "Let's Brew Something Good Beyond the Cup ";
  let heroHead = "Coffee Branding & Packaging Design Agency";
  let heroParaDesc =
    "A crowded coffee aisle calls for a brand with character. We build that character into every detail, from the logo to the packaging, so your brand is unmistakable on the shelf. ";
  let pageHeroimgurl = [
    "https://dndesigns.co.in/uploads/pages/coffee-A-1AM-Classic-Cold.jpg",
    "https://dndesigns.co.in/uploads/pages/coffee-C-Been-Green-Classic.jpg",

    // "https://dndesigns.co.in/uploads/pages/coffee-B-POURR-Original.jpg",
    ["img","https://dndesigns.co.in/uploads/pages/coffee-B-POURR-Original.jpg"],




    "https://dndesigns.co.in/uploads/pages/coffee-E-1AM-Range.jpg",
     "https://dndesigns.co.in/uploads/pages/coffee-F-Been-Green-Range.jpg",
    "https://dndesigns.co.in/uploads/pages/coffee-D-POURR-Range.jpg",
  ]


    const accordionData = [
    {
      title: "Brand Strategy & Positioning",
      content: "We start with the big questions: who your coffee brand is for, where it fits in the market and what makes it different from the one next to it."
    },
    {
      title: "Brand Identity Design",
      content: "From memorable names and meaningful taglines to distinctive logos, typography and colours, we build a cohesive identity that captures your coffee brand's personality. "
    },
    {
      title: "Brand Messaging & Tone of Voice",
      content: "How you speak to your customers matters as much as how you look. We craft the messaging and tone behind your brand, so every caption, label and conversation sounds like the same person. "
    },
    {
      title: "Brand Guidelines",
      content: "Your brand will have many hands on it. We build one practical rulebook that holds every visual and verbal detail together, so your brand stays consistent as it grows. "
    },
     {
      title: "Brand Collateral & Environment Design ",
      content: "From menus and takeaway cups to signage and interiors, we carry your coffee brand into every space and touchpoint, so customers feel it long before they taste it.  "
    },
     {
      title: "Go-to-Market Strategy",
      content: "We help you plan your brand's market entry, from identifying the right audience and positioning your offerings to choosing channels that connect with potential customers. "
    },
  ];


  const accordionData2 = [
    {
      title: "Packaging Visual Identity Design",
      content: "We give your pack a visual identity that feels like your brand, with typography, colours and layouts that say who you are before anyone reads a word."
    },
    {
      title: "Product Information & Label Design",
      content: "We design labels that put the right information first. Brand, flavour, roast and key claims are laid out in a clear order, so customers know what they're buying in seconds. "
    },
    {
      title: "Coffee Packaging SKU & Range Design ",
      content: "Got more than one blend or flavour? As a coffee packaging design agency in India, We design a packaging system where every SKU has its own colour and cue, and the whole range still looks like one family. "
    },
    {
      title: "Compliance-Ready Coffee Packaging Design ",
      content: "We design your packaging around FSSAI, Legal Metrology and category-specific labelling requirements, building the legal information into the layout so it meets the necessary regulations before it goes to print. "
    },
    {
      title: "Packaging Architecture",
      content: "We define the shape, materials, textures and functionality of your packaging to ensure every interaction feels unmistakably on-brand, leaves the right impression and enhances the customer experience."
    },
    {
      title: "Packaging Artwork & Production Support",
      content: "From dielines to mockups to print-ready files, we stay with you until your design lands on the shelf exactly as imagined."
    },
  ];


  const leftFaqs = [
      {
        question:
          "What does a coffee branding agency do?",
        answer:
          (<>A coffee branding agency helps turn your coffee business into a recognisable brand. We bring together <Link className="inter-linking-link" href="/brand-strategy">brand strategy</Link>, naming, logo design, storytelling and visual identity to create a brand that stands out, connects with the right audience and stays memorable.</>),
      },
      {
        question:
          "What does coffee packaging design include?",
        answer:
          (<>Coffee packaging design covers everything that goes on your pack: <Link href="/brand-identity-design-services" className="inter-linking-link">visual identity</Link>, label layout, product information hierarchy, and artwork adapted to your pack format, whether pouch, can, jar or sachet. It also includes range design for multiple SKUs and regulatory labelling built into the design, so the pack is ready for print.</>),
      },
      {
        question: "Can DN Designs help launch a new coffee brand?",
        answer:
          (<>Yes. We help <Link href="/startup-branding-agency" className="inter-linking-link">build coffee brands from scratch</Link>, covering brand strategy, identity and packaging, plus the website, social media creatives and go-to-market plan that help you reach your first customers. </>),
      },
  
      {
        question:
          "Can you redesign an existing coffee brand?",
        answer:
          (<>Yes. We can <Link className="inter-linking-link" href="/rebranding">redesign your brand identity</Link> and packaging to create a more distinctive, cohesive presence while retaining the familiarity your existing customers recognise and trust.</>),
      },
  
      {
        question:
          "Do you design packaging for different coffee products?",
        answer:
          (<>Yes. As a <Link href="/packaging-design" className="inter-linking-link">coffee packaging design company</Link>, we craft packaging for speciality coffee, ground coffee, ready-to-drink brews and premixes, across formats such as pouches, cans, jars and sachets, with each pack designed around its product, audience and price point. </>),
      },

      {
        question:
          "What styles of coffee packaging design do you create?",
        answer:
          "We design across styles: premium and luxury coffee packaging design for upmarket brands, modern and creative designs for bold new labels, and sustainable coffee packaging design that suits recyclable and eco-conscious materials. Each style is shaped around your brand, product and audience. ",
      },
  
      {
        question:
          "Can you design packaging for retail and e-commerce?",
        answer:
          "Yes. We create packaging that communicates your brand effectively across retail shelves, online stores and quick-commerce platforms.",
      },
    ];
  
    const rightFaqs = [
      {
        question: "Do you provide print-ready packaging designs?",
        answer:
          "Yes. We deliver production-ready artwork and packaging files prepared according to the required printing specifications.",
      },
      {
        question:
          "Can you help with coffee branding for international markets?",
        answer:
          (<>Yes. Whether you're a brand in India selling abroad or an international brand building a presence, we shape the <Link href="/brand-positioning" className='inter-linking-link'>positioning</Link>, identity and packaging to suit your target market and the way you sell. </>)
      },
      {
        question: "How long does a coffee branding project take?",
        answer:
          (<>Timelines depend on your project scope, the number of products and your design requirements. We agree on a schedule with you before we start. As a rough guide, a full <Link className="inter-linking-link" href="/case-studies/1am">coffee branding project</Link> usually takes about 8 to 14 weeks. </>),
      },
      {
        question:
          "Why work with a coffee branding agency instead of a freelancer?",
        answer:
          "A freelancer can be a good fit for a single, well-defined task. An agency brings strategy, identity, packaging, digital and collateral under one roof, so every part of your brand is designed to work together. You get one consistent look and voice, a team that can scale with your range, and a clear process from brief to final files. ",
      },
      {
        question:
          "Do I need branding before packaging design?",
        answer:
          "Yes, in most cases. Packaging works best when it's built on a clear identity, with positioning, logo, colours and typography already decided. If you're starting from scratch, we handle both together, so your pack and your brand are designed as one. If you already have a brand, we can design packaging around it. ",
      },
  
      {
        question:
          "How do I get started with DN Designs?",
        answer:
          "AShare your coffee brand idea, product details and requirements with us. We'll help you identify the right branding and packaging approach.",
      },
       {
        question:
          "What do you need from me to start a coffee branding project?",
        answer:
          "We start with a short brief: your product, target audience, competitors, price point and where you plan to sell. If you have existing logos, product details or references you like, send those too. If you're still shaping the idea, that's fine. We'll work through it together in our first conversation. ",
      },
    ];
  
    const FormHead = "Make Your Mark in the Coffee Market";
    const FormPara =
      "A great coffee brand needs more than a good product. It needs an identity people recognise and packaging that makes them look twice. At DN Designs, we bring together brand strategy, visual identity and packaging design to build brands with character. From finding the right name and defining your visual language to designing packs that stand out, we help turn coffee businesses into memorable brands.";

    return (
        <div>
            {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "coffee-packaging-design"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

    {/* breadcrump  */}
      <Breadcrumb />
     

      


      {/* fnb page hero */}
      {/* <IndustriesPageHero
        heroLabel={heroLabel}
        heroHead={heroHead}
        heroParaDesc={heroParaDesc}
        pageHeroimgurl={pageHeroimgurl}
      /> */}

      <SocialMediaPageHero heroLabel={heroLabel}
              heroHead={heroHead}
              heroParaDesc={heroParaDesc}
              pageHeroimgurl={pageHeroimgurl} 
              />
    


      {/* Great  Coffee Deserves Great Branding and Packaging */}
      <section className='great-coffee-deserves-great-branding-section'>
        <div className='container'>
            <h2 className='great-coffee-deserves-great-branding-section-head'>Great Coffee Deserves Great Branding and Packaging</h2>
            <p className='great-coffee-deserves-great-branding-section-para'>Your branding earns the recognition. Your packaging wins the glance. Together, they turn a good blend into a brand that connects with people and stands out on the shelf, on screen or wherever they find it.  </p>
            <div className="row great-coffee-deserves-great-branding-section-row">

                <div className='col-12 col-sm-12 cl-md-6 col-lg-6 mt-4'>
                    <div className='great-coffee-deserves-great-branding-section-col'>
                        <p className='great-coffee-deserves-great-branding-section-col-label-para'>COFFEE BRANDING</p>
                        <div>
                            <h3 className='great-coffee-deserves-great-branding-section-col-label-head'>More Than A Name On A Coffee Pack</h3>
                            <p className="great-coffee-deserves-great-branding-section-col-main-para">From the story behind your blend to its visual identity, we build coffee brands with a clear personality, a distinctive voice and look of their own. </p>
                        </div>
                    </div>
                </div>


                <div className='col-12 col-sm-12 cl-md-6 col-lg-6 mt-4'>
                    <div className='great-coffee-deserves-great-branding-section-col'>
                        <p className='great-coffee-deserves-great-branding-section-col-label-para'>COFFEE PACKAGING DESIGN</p>
                        <div>
                            <h3 className='great-coffee-deserves-great-branding-section-col-label-head'>Where Your Blend Meets the Shelf</h3>
                            <p className="great-coffee-deserves-great-branding-section-col-main-para">From a single blend to a complete range, we design packs that look distinct on their own, work together as a family and carry your brand wherever it's sold. </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>


      {/* Great Coffee Deserves Section */}
      <GreatCoffeeDeservesSection/>


      {/* Like what you see? Let’s design packaging that gets your product picked. */}
      <section className='like-what-you-see-cta-section'>
        <div className='container'>
          <div className='like-what-you-see-cta-section-container'>
            <h2 className='like-what-you-see-cta-section-container-head'>Like What You See? Let's Design a Coffee Brand Worth Reaching For.</h2>
            <div className='like-what-you-see-cta-section-container-cta-div'>
             
             <Link className="like-what-you-see-cta-section-container-cta" href="/contact-us"> <span className="like-what-you-see-cta-section-container-cta-black">Start Your Project <FontAwesomeIcon icon={faArrowRight} size="18px" className="fontAwesomeIcon-right-arrow" /></span>
             </Link>
             
               <Link className="like-what-you-see-cta-section-container-cta" href="/case-studies"> <span className="like-what-you-see-cta-section-container-cta-white">Explore More Case Studies<FontAwesomeIcon icon={faArrowRight} size="18px" className="fontAwesomeIcon-right-arrow" /></span>
             </Link>
            </div>
          </div>
        </div>
      </section>


      {/* The  Craft of Building Distinctive Coffee Brands  section 1*/}
      <section className='the-craft-building-section'>
        <div className='container'>
          <div className="row">

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
              <div className='the-craft-building-section-col'>
              <h2 className='the-craft-building-section-col-head'>The Craft of Building Distinctive Coffee Brands</h2>
              <p className='the-craft-building-section-col-para'>A coffee brand is shaped by more than its flavour. It's the story you tell, the voice you speak in and the details people see at every turn. We help you shape each of those, from first strategy to final launch, so your coffee becomes a brand people choose. </p>
              <h3 className='the-craft-building-section-col-label'>Our Coffee Branding Services</h3>
              <OurCoffeeBranding accordionData={accordionData}/>
              
              <Link className="like-what-you-see-cta-section-container-cta like-what-you-see-cta-section-container-cta-craft" href="/contact-us"> <span className="like-what-you-see-cta-section-container-cta-black like-what-you-see-cta-section-container-cta-craft">Start Your Branding Project <FontAwesomeIcon icon={faArrowRight} size="18px" className="fontAwesomeIcon-right-arrow" /></span>
             </Link>

              </div>
            </div>

            <div className="col col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className='the-craft-building-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-The-Craft-of-Building-Distinctive-Coffee-Brands.webp" className="the-craft-building-section-col-img img-fluid"
                alt="Creative branding and visual identity for distinctive coffee brands"></img>
              </div>
            </div>

          </div>
        </div>
      </section>




      {/* The Craft of Building Distinctive Coffee Brands  section 2*/}
      <section className='the-craft-building-section'>
        <div className='container'>
          <div className="row">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-2 order-md-1">
              <div className='the-craft-building-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Packaging-That-Gives-Every-Blend-Its-Identity.webp" className="the-craft-building-section-col-img img-fluid"
                alt="Coffee packaging design for distinctive blends and product ranges"></img>
              </div>
            </div>
            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-md-2'>
              <div className='the-craft-building-section-col'>
              <h2 className='the-craft-building-section-col-head'>Packaging That Gives Every Blend Its Identity</h2>
              <p className='the-craft-building-section-col-para'>Every blend has its own character, and its packaging should let that shine through. Whether it's speciality coffee, ground coffee, ready-to-drink brews or premixes, we design packs that bring your product and brand story together.</p>
              <h3 className='the-craft-building-section-col-label'>Our Coffee Packaging Design Services</h3>
              <OurCoffeeBranding accordionData={accordionData2}/>  
              <Link className="like-what-you-see-cta-section-container-cta like-what-you-see-cta-section-container-cta-craft" href="/contact-us"> <span className="like-what-you-see-cta-section-container-cta-black like-what-you-see-cta-section-container-cta-craft">Start Your Packaging Design Project <FontAwesomeIcon icon={faArrowRight} size="18px" className="fontAwesomeIcon-right-arrow" /></span>
             </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* What Can We Brew for You? */}
      <section className='what-can-brew-for-you-section'>
        <div className='container'>
          <h2 className='what-can-brew-for-you-section-head'>What Can We Brew for You? </h2>

          <div className='row what-can-brew-for-you-section-row'>

            <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
              <div className='what-can-brew-for-you-section-row-col-white'>
                <h3 className="what-can-brew-for-you-section-row-col-head-white">New Coffee Brand</h3>
                <p className="what-can-brew-for-you-section-row-col-para-white">Starting with an idea? Let’s turn it into a recognisable coffee brand with thoughtful strategy, a distinct visual identity and packaging that brings it all together.</p>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
              <div className='what-can-brew-for-you-section-row-col-black'>
                <h3 className="what-can-brew-for-you-section-row-col-head-black">Coffee Rebranding & Repackaging</h3>
                <p className="what-can-brew-for-you-section-row-col-para-black">Ready for a change? From a quiet refresh to a complete reinvention, we redesign your brand and packaging to win new customers without losing loyal ones. </p>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
              <div className='what-can-brew-for-you-section-row-col-white'>
                <h3 className="what-can-brew-for-you-section-row-col-head-white">New Product Line Branding & Packaging </h3>
                <p className="what-can-brew-for-you-section-row-col-para-white">Launching a new blend, flavour or format? We create the branding and packaging that give it its own identity, while keeping it clearly part of your range. </p>
              </div>
            </div>

          </div>

          <h3 className="from-first-brew-final-row-main-head">Our Process: From First Brew to Final Brand</h3>
          <div className='from-first-brew-final-row'>
            <div className='from-first-brew-final-row-col'>
              <span className="from-first-brew-final-row-col-number">01 : </span>
              <h4 className='from-first-brew-final-row-col-head'>Understand</h4>
              <p className='from-first-brew-final-row-col-para'>Your coffee product, its USP, target audience & market. </p>
            </div>

            <div className='from-first-brew-final-row-col'>
              <span className="from-first-brew-final-row-col-number">02:</span>
              <h4 className='from-first-brew-final-row-col-head'> Strategise</h4>
              <p className='from-first-brew-final-row-col-para'>Market positioning, brand story and creative direction.</p>
            </div>

            <div className='from-first-brew-final-row-col'>
              <span className="from-first-brew-final-row-col-number">03:</span>
              <h4 className='from-first-brew-final-row-col-head'>Create</h4>
              <p className='from-first-brew-final-row-col-para'>Brand name, logo, typography and visual identity.</p>
            </div>

            <div className='from-first-brew-final-row-col'>
              <span className="from-first-brew-final-row-col-number">04 : </span>
              <h4 className='from-first-brew-final-row-col-head'>Design</h4>
              <p className='from-first-brew-final-row-col-para'>Bringing the identity to life across coffee bags, labels and packaging.</p>
            </div>

            <div className='from-first-brew-final-row-col'>
              <span className="from-first-brew-final-row-col-number">05 :</span>
              <h4 className='from-first-brew-final-row-col-head'> Deliver</h4>
              <p className='from-first-brew-final-row-col-para'>Finalising production-ready artwork, ready for the shelf.</p>
            </div>
          </div>

        </div>
      </section>


      {/* Bringing  Every Brand Detail Together */}
      <section className='bringing-every-brand-detail-together-section'>
        <div className='container'>
          <div className='row'>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
              <div className='bringing-every-brand-detail-together-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Brand-Guidelines-Bringing-Every-Detail-Together.webp" className='bringing-every-brand-detail-together-section-col-img img-fluid' alt="Coffee brand guidelines covering visual identity and brand elements"></img>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
              <div className='bringing-every-brand-detail-together-section-col'>
                <h2 className='bringing-every-brand-detail-together-section-col-head'>Brand Guidelines: Bringing Every Detail Together </h2>
                <p className='bringing-every-brand-detail-together-section-col-para'>A rulebook that brings everything that makes your brand unique into one place. We create guidelines that cover how your brand looks, speaks and shows up across every platform, so your team and partners keep it recognisable and consistent. </p>
                   <p className="bringing-every-brand-detail-together-section-col-para">What Goes Into Your Brand Guidelines</p>
                <BringingEveryBrandDetailTabs/>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Your Brand, Beyond the Bag */}
      <section className='your-brand-beyond-bag-section'>
        <div className='container'>
          <h2 className="your-brand-beyond-bag-section-head">Your Brand, Beyond the Pack</h2>
          <p className="your-brand-beyond-bag-section-para">Customers don't just buy your coffee, they live with your brand: the cup in their hand, the café they walk into, the feed they scroll. We design every one of those moments. </p>


          <div className='row your-brand-beyond-bag-section-row'>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
              <div className='your-brand-beyond-bag-section-row-col'>
                <div className="row your-brand-beyond-bag-section-row-col-img-row">

                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Cups-and-Sleeves.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Branded coffee cups and cup sleeves design"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Cups & sleeves</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Menus-and-Brew-Cards.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Coffee shop menu and brew card design"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Menus & brew cards</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Stationery.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Branded stationery design for coffee businesses"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Stationery</p>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="row your-brand-beyond-bag-section-row-col-img-row your-brand-beyond-bag-section-row-col-img-row-second">

                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Merchandise.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Branded merchandise design for coffee brands"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Merchandise</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Store-Signage.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Coffee shop branding and store signage design"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Store signage</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-In-Store-Communication.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="In-store brand communication design for coffee shops"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">In-store communication</p>
                      </div>
                    </div>
                  </div>

                </div>


              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
              <div className='your-brand-beyond-bag-section-row-col'>
                <h3 className="your-brand-beyond-bag-section-row-col-head"> Brand Collaterals & Experiences</h3>
                <p className="your-brand-beyond-bag-section-row-col-para">Your brand doesn't end at the pack. We design the brand collateral customers hold and the environments they step into, so every cup, menu, sign and space feels like one brand, and your coffee is remembered long after the last sip. </p>
              </div>
            </div>

          </div>



           <div className='row your-brand-beyond-bag-section-row'>


            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4  order-2 order-lg-1'>
              <div className='your-brand-beyond-bag-section-row-col'>
                <h3 className="your-brand-beyond-bag-section-row-col-head">Social Media & Digital Creatives</h3>
                <p className="your-brand-beyond-bag-section-row-col-para">Build a digital presence as distinctive as your pack. We design social media creatives and website visuals that carry your coffee brand's identity online, so customers recognise you wherever they find you. From the first scroll to the final checkout, every screen tells the same story. </p>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-lg-2'>
              <div className='your-brand-beyond-bag-section-row-col'>
                <div className="row your-brand-beyond-bag-section-row-col-img-row">

                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Launch-Posts.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Social media launch posts for coffee brands"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Launch posts</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Product-Creatives.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Coffee product promotional creatives for social media"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Product creatives</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Brewing-Guide-Carousels.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Coffee brewing guide carousel designs"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Brewing guide carousels</p>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="row your-brand-beyond-bag-section-row-col-img-row your-brand-beyond-bag-section-row-col-img-row-second">

                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Reel-Covers.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Social media reel cover designs for coffee brands"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Reel covers</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Website-Banners.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Website banner designs for coffee brands"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Website banners</p>
                      </div>
                    </div>
                  </div>


                  <div className='col-4'>
                    <div className="your-brand-beyond-bag-section-row-col-img-row-col">
                      <img src="https://dndesigns.co.in/uploads/pages/Coffee-Product-Page-and-Marketplace-Visuals.webp" className="img-fluid your-brand-beyond-bag-section-row-col-img-row-col-img" alt="Coffee product page and marketplace design visuals"></img>
                      <div className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay">
                        <p className="your-brand-beyond-bag-section-row-col-img-row-col-img-overlay-para">Product page & marketplace visuals </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Designing For Every Market */}

      <section className="designing-for-every-market-section">
        <div className="container">

          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="designing-for-every-market-section-col designing-for-every-market-section-col-img-div">
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Designing-For-Every-Market.webp" className="designing-for-every-market-section-col-img img-fluid" alt="Coffee branding and packaging design for different markets"></img>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
              <div className="designing-for-every-market-section-col">
               <h2 className="designing-for-every-market-section-col-head">Designing For Every Market </h2>
               <p className="designing-for-every-market-section-col-para">From Indian roasters and D2C start-ups to international coffee brands, we create identities and packaging built around where you sell and who you sell to. </p>

               <div className="indian-coffe-brands-div">
                <h3 className="indian-coffe-brands-div-head">
                  For Indian Coffee Brands 
                </h3>
                <p className="indian-coffe-brands-div-para">Origin-led brand stories · Identities built for quick commerce and retail · Packs that read well on both aisles and apps. </p>
               </div>

               <div className="indian-coffe-brands-div">
                <h3 className="indian-coffe-brands-div-head">
                  For International Coffee Brands 
                </h3>
                <p className="indian-coffe-brands-div-para">Positioning for global audiences · Design shaped by each market's culture · Multilingual brand and packaging design. </p>
               </div>

              </div>
            </div>
          </div>

          <div className='row why-dn-designs-row'>
            
              <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-2 order-lg-1">
                <div className="why-dn-designs-row-col">
                  <h3 className="designing-for-every-market-section-col-head">Why DN Designs?</h3>
                  <ul className="why-dn-designs-row-col-list">
                    <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                      End-to-End branding and packaging expertise.
                    </li>
                    <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                     Strategy-led designs backed by market research.
                    </li>
                    <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                      Category-specific design thinking. 
                    </li>
                    <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                      Go-to-market strategies for successful brand launches.
                    </li>
                    <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                      Collaborative approach from brief to delivery.
                    </li>
                     <li className="why-dn-designs-row-col-list-item indian-coffe-brands-div-para">
                     Attention to detail at every stage.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4 order-1 order-lg-2">
                <img src="https://dndesigns.co.in/uploads/pages/Coffee-Why-DN-Designs.webp" className="img-fluid" alt="DN Designs approach to coffee branding and packaging"></img>
              </div> 
          </div>
        </div>
      </section>


      {/* book a direct call */}
      <BookDirectCallCTA/>
       
       <div className="brand-audit-swipper-play-book-top">
      <BrandAuditSwipperHome/>
      </div>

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
