export const dynamic = "force-dynamic";
export const revalidate = 0;

import SocialMediaPageHero from '@/Components/SocialMediaPageHero/SocialMediaPageHero';
import React from 'react';
import "./social-media-marketing.css"
import TopPostsReels from '@/Components/TopPostsReels/TopPostsReels';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from 'next/link';
import MoreSocialMediaWork from '@/Components/MoreSocialMediaWork/MoreSocialMediaWork';
import HowWeWork from '@/Components/HowWeWork/HowWeWork';
import OurSocialMediaMaketingServices from '@/Components/OurSocialMediaMaketingServices/OurSocialMediaMaketingServices';
import OurCoffeeBranding from '@/Components/OurCoffeeBranding/OurCoffeeBranding';
import BookDirectCallCTA from '@/Components/BookDirectCallCTA/BookDirectCallCTA';
import Faqs from '@/Components/Faqs/Faqs';
import Form from '@/Components/Form/Form';


// import Script from "next/script";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";




// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("skincare-branding", null, false);
  } catch (error) {
    console.log("Skincare Branding", error);
    return {
      title: "Skincare Branding",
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
                pageData = await getPageById("skincare-branding", null, true);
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
  let heroLabel = "MAKING BRANDS MATTER TO PEOPLE";
  let heroHead = "Social Media Marketing Agency";
  let heroParaDesc =
    "Behind every scroll is a person looking for something that feels real. We create content people stop for, conversations they join and brands they come to trust. Because the best social strategies start with your audience, not your algorithm.";
//   let pageHeroimgurl = "https://dndesigns.co.in/uploads/pages/Coffee-Branding-and-Packaging-Design-Agency.webp";

    let pageHeroimgurl = [
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x550.png",
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x550.png",
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x700.png",
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x400.png",
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x550.png",
    "https://dndesigns.co.in/uploads/misc/sunset_lake_350x550.png"
  ];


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


  const leftFaqs = [
    {
      question: "What does a skincare branding agency actually do? ",
      answer:
        "A skincare branding agency shapes everything a customer sees and feels before they even open the product: the name, the visual identity (logo, colour, typography), the verbal identity (messaging, voice, brand story) and packaging design. The process also folds in brand strategy and positioning so the visuals actually do a job, and aren’t there for just decoration.",
    },
    {
      question:
        "What's the difference between skincare branding and skincare packaging design? ",
      answer:
        "Branding is the whole identity, the name, the strategy, the visual system. Skincare product packaging design is one output of that system, the physical container a customer actually holds.",
    },
    {
      question:
        "Does DN Designs work with luxury skincare brands? ",
      answer: 
          "Yes. DN Designs works with every kind of skincare brand, whether they need luxury skincare branding, premium skincare branding or minimal skincare branding."
        
    },

    {
      question:
        "What makes skincare packaging design harder than regular product packaging design?",
      answer:
        "Skincare product packaging design has to win the battle of trust, differentiation, and desirability all at once. If it fails to accomplish the job, customers simply walk past it, which means no sales. Moreover, when compared to other product categories, there's noticeably less room for error because of the nature of the products.",
    },

  ];

  const rightFaqs = [
    {
      question: "How does DN Designs land on names and colours for a new skincare brand?",
      answer:
        "Plenty of research, rounds of discussion, an understanding of the product, its positioning and the market - a whole list of things is considered before deciding every brand and design element. Everything, including final name and colour, has to earn its place.",
    },
    {
      question:
        "Can DN Designs rebrand an existing skincare line instead of building a new one?",
      answer:
        "Yes. Our range of branding services also includes rebranding. Rebrands need extra care because there's usually an existing customer base that recognises the old look, so a transition gets built in wherever the brand can afford one.",
    },

    {
      question: "How soon can work actually begin?",
      answer:
        "Usually within a week or two of a proper first conversation, once scope is clear. Beauty and skincare timelines move fast in this market, and DN's onboarding is built to keep pace rather than slow founders down.",
    },

    {
      question:
        "How much does skincare branding cost?",
      answer:
        "It depends heavily on the scope of work. We give a cost estimate once we have understood this. Get in touch with us to discuss your project, so that we can give a proper quote to you.",
    }
  ];

  // form section content
  const FormHead = "Let's Talk Over a Cup of Coffee";
  const FormPara =
    "Somewhere right now, a beauty buyer is choosing between two skincare products purely on how the packaging and brand identity feel in hand. If you’re launching a skincare brand, that's a decision worth influencing before the shelf makes the choice instead. At DN Designs, we build skincare and beauty brands that earn shelf space and repeat buyers, not just compliments. Interested? A cup of coffee, actual or virtual, is usually where that conversation starts.";


    return (
        <div>

              {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "skincare-branding"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}


            <SocialMediaPageHero heroLabel={heroLabel}
        heroHead={heroHead}
        heroParaDesc={heroParaDesc}
        pageHeroimgurl={pageHeroimgurl}/>


        {/* From First Post to Lasting  Presence */}
        <section className="from-first-post-lasting-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4 order-2 order-lg-1">
                        <div className="from-first-post-lasting-section-img-col">
                            <img src="https://dndesigns.co.in/uploads/pages/Coffee-Branding-and-Packaging-Design-Agency.webp" className="img-fluid from-first-post-lasting-section-col-img"></img>
                        </div>
                    </div>

                    <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4 order-1 order-lg-2">
                        <div className="from-first-post-lasting-section-content-col">
                            <h2 className="from-first-post-lasting-section-content-col-head">From First Post to Lasting Presence</h2>
                            <p className="from-first-post-lasting-section-content-col-para">Before your brand becomes a household name, it needs to become a familiar face on the feed. Experts at our social media marketing agency help D2C, food and beverage, FMCG, wellness and other brands build that familiarity through distinctive content and a social presence that feels unmistakably theirs.</p>
                            <p className="from-first-post-lasting-section-content-col-para">A strong social presence goes beyond keeping your feed active. It's about understanding what your audience connects with and creating content that gives them a reason to engage. We bring together platform-specific strategies, creative storytelling and targeted campaigns to help your brand reach the right people, build recognition and stay relevant.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>


        {/* Client’s Logos */}
        <section className="clients-logos-section">
            <div className="container">
                <h2 className="clients-logos-section-head">Brands That Trust Us </h2>
                <div className="clients-logos-section-logo-div">
                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://doodhsoda.in/cdn/shop/files/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d.png?v=1786959608&width=200" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>
                </div>
            </div>
        </section>


        {/* Doodh Soda: The New Sip on Your Feed   */}
        <section className="dodh-soda-the-new-sip-section">
            <div className="container">
                <h2 className="dodh-soda-the-new-sip-section-head">Doodh Soda: The New Sip on Your Feed  </h2>
                <p className="dodh-soda-the-new-sip-section-para"><b>Built From the Ground Up:</b> From brand foundations to a social presence that clicks. </p>

                <div className="dodh-soda-the-new-sip-section-points-div">
                    <div className="dodh-soda-the-new-sip-section-points-div-child">
                        <span className="dodh-soda-the-new-sip-section-points-div-child-number">01</span>
                        <h3 className="dodh-soda-the-new-sip-section-points-div-child-head">Branding</h3>
                        <p className="dodh-soda-the-new-sip-section-points-div-child-para">Name, identity and brand story built around India's first milk-based soda.</p>
                    </div>

                    <div className="dodh-soda-the-new-sip-section-points-div-child">
                        <span className="dodh-soda-the-new-sip-section-points-div-child-number">02</span>
                        <h3 className="dodh-soda-the-new-sip-section-points-div-child-head">Packaging</h3>
                        <p className="dodh-soda-the-new-sip-section-points-div-child-para">Three flavours with their own colours, illustrations and taglines, so each can stands out. </p>
                    </div>

                    <div className="dodh-soda-the-new-sip-section-points-div-child">
                        <span className="dodh-soda-the-new-sip-section-points-div-child-number">03</span>
                        <h3 className="dodh-soda-the-new-sip-section-points-div-child-head">Website</h3>
                        <p className="dodh-soda-the-new-sip-section-points-div-child-para">A D2C storefront to explore flavours, bundles and shop the fizz.</p>
                    </div>

                    <div className="dodh-soda-the-new-sip-section-points-div-child">
                        <span className="dodh-soda-the-new-sip-section-points-div-child-number">04</span>
                        <h3 className="dodh-soda-the-new-sip-section-points-div-child-head">Content</h3>
                        <p className="dodh-soda-the-new-sip-section-points-div-child-para">Playful visuals and craving-led creatives that show the fizz in every sip. </p>
                    </div>

                    <div className="dodh-soda-the-new-sip-section-points-div-child">
                        <span className="dodh-soda-the-new-sip-section-points-div-child-number">05</span>
                        <h3 className="dodh-soda-the-new-sip-section-points-div-child-head">Social Media</h3>
                        <p className="dodh-soda-the-new-sip-section-points-div-child-para">Strategy, creative reels and paid campaigns to launch and promote the brand. </p>
                    </div>
                </div>


                {/* The brand story row */}
                <div className="row the-brand-story-row">

                    <div className="col-12 col-sm-12 col-md-12 col-lg-7 mt-4">
                        <div className='the-brand-story-row-col'>
                            <h3 className='the-brand-story-row-col-head'>Stirring Up Curiosity </h3>
                            <p className='the-brand-story-row-col-para the-brand-story-row-col-para-bottom'>Milk and soda in one can was always going to raise eyebrows. We stirred up curiosity from the very first post, using a playful, mischievous tone that made "wait, milk soda?" impossible to scroll past. </p>

                             <h3 className='the-brand-story-row-col-head'>Creating Buzz Around the Fizz </h3>
                            <p className='the-brand-story-row-col-para the-brand-story-row-col-para-bottom'>Instead of simply announcing the product, we gave people something to react to. Our social media marketing services for this D2C launch brought together creative reels, relatable posts and product-led storytelling that invited audiences to comment, share and tag a friend.</p>

                             <h3 className='the-brand-story-row-col-head'>Making a Splash on the Feed </h3>
                            <p className='the-brand-story-row-col-para'>As a social media marketing agency in India, we gave Doodh Soda a strong start: a recognisable personality, a growing audience and content people actually engage with. Standout moments like the viral reel kept the momentum going.</p> 
                        </div>
                    </div>

                    <div className='col-12 col-sm-12 col-md-12 col-lg-5 mt-4'>
                        <div className='the-brand-story-row-reel-col'>
                            
                            <video src="https://dndesigns.co.in/uploads/misc/doodh-soda-viral-reel-social-media.mp4" className='img-fluid the-brand-story-row-reel-col-img-reel' autoPlay muted playsInline loop></video>
                            
                            <div className="the-brand-story-row-reel-col-sub-div">
                                <div className="the-brand-story-row-reel-col-conetnt-div">
                                    <p className="the-brand-story-row-reel-col-sub-div-the-viral">THE VIRAL REEL</p>
                                    <span className="the-brand-story-row-reel-col-sub-div-number-view">14.7 M</span>
                                    <p className="the-brand-story-row-reel-col-sub-div-view-text">views</p>
                                </div>
                                <div>
                                    <p className="dodh-soda-viral-reel-stats">TOTAL ROAS: 4X</p>
                                    <p className="dodh-soda-viral-reel-stats">AVERAGE ENGAGEMENT RATE: 4.24%</p>
                                    <p className="dodh-soda-viral-reel-stats">IMPRESSIONS: 86,967</p>
                                    <p className="dodh-soda-viral-reel-stats">CTR: 4.41%</p>
                                    <p className="dodh-soda-viral-reel-stats">FOLLOWERS: 2,254</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="total-roas-four-section-row">
                    <div className="total-roas-four-section-col">
                        <span className="total-roas-four-section-col-number">4X</span>
                        <p className="total-roas-four-section-col-para">TOTAL ROAS</p>
                    </div>

                    <div className="total-roas-four-section-col">
                        <span className="total-roas-four-section-col-number">4.24%</span>
                        <p className="total-roas-four-section-col-para">AVERAGE ENGAGEMENT RATE</p>
                    </div>

                    <div className="total-roas-four-section-col">
                        <span className="total-roas-four-section-col-number">86,967</span>
                        <p className="total-roas-four-section-col-para">IMPRESSIONS</p>
                    </div>

                    <div className="total-roas-four-section-col">
                        <span className="total-roas-four-section-col-number">4.41%</span>
                        <p className="total-roas-four-section-col-para">CTR</p>
                    </div>

                    <div className="total-roas-four-section-col">
                        <span className="total-roas-four-section-col-number">2,254</span>
                        <p className="total-roas-four-section-col-para">FOLLOWERS</p>
                    </div>
                </div>
            </div>
        </section>

        {/* TopPostsReels */}
        <TopPostsReels/>

        {/* Like what you see? Let’s design packaging that gets your product picked. */}

        <section className="like-what-you-see-section">
            <div className="container">
                <div className="like-what-you-see-section-container">
                    <h2 className="like-what-you-see-section-container-head">Like what you see? Let’s design packaging that gets your product picked.</h2>
                    <div className="like-what-you-see-section-container-cta-div">
                        <Link href="/" className="like-what-you-see-section-container-cta-div-link">
                        <span className="like-what-you-see-section-container-cta-div-black">
                            Start Your Project
                            <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            />
                        </span>
                        </Link>

                        <Link href="/" className="like-what-you-see-section-container-cta-div-link">
                        <span className="like-what-you-see-section-container-cta-div-white">
                            Explore More Case Studies
                            <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            />
                        </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        {/* More Social Media Work */}

        <section className="more-social-media-work-section">
            <div className="container">
                <h2 className="more-social-media-work-section-head">More Brands, More Stories </h2>
                <p className="more-social-media-work-section-para">Explore more of the social media work we've created for brands like yours. </p>

                <MoreSocialMediaWork/>

            </div>
        </section>


        {/* how we work */}
        <HowWeWork/>

        {/* Our Social Media Marketing Services */}
        <section className="our-social-media-stregety-section">
            <div className="container">
                <div className="row our-social-media-stregety-section-row">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-9">
                        <div className="our-social-media-stregety-section-row-col">
                        <h2 className="our-social-media-stregety-section-row-head">Why New Brands Choose Us as Their Social Media Marketing Agency</h2>
                        <p className="our-social-media-stregety-section-row-para">Because we do more than post content. As a branding and social media marketing agency in India, we shape your identity, create content that fits each platform, and run campaigns that reach the right people, all under one roof. </p>
                        <p className="our-social-media-stregety-section-row-para">Here's what you get when you work with us:</p>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-12 col-lg-3">
                        <div className="our-social-media-stregety-section-row-col-btn">
                        <Link href="/" className="like-what-you-see-section-container-cta-div-link">
                        <span className="like-what-you-see-section-container-cta-div-black">
                            Start Your Project
                            <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            />
                        </span>
                        </Link>
                        </div>
                    </div>
                </div>
                <OurSocialMediaMaketingServices/>
            </div>
        </section>

        {/* Why New Brands Choose Us as Their Social Media Marketing Agency */}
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


              {/* Find the Right Way to Get Started */}
              <section className='find-the-right-started-section'>
                <div className="container">
                    <h2 className="find-the-right-started-section-head">
                        Find the Right Way to Get Started
                    </h2>

                    <div className="row find-the-right-started-section-row">
                        <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                            <div className='find-the-right-started-section-row-col-white'>
                                <p className="find-the-right-started-section-row-col-white-label-white">LAUNCH</p>
                                <div className="find-the-right-started-section-row-col-white-bottom-div">
                                    <h3 className="find-the-right-started-section-row-col-white-head-white">One-Time Launch Campaign</h3>
                                    <p className="find-the-right-started-section-row-col-white-para-white">Making a new brand debut? Get started with a focused social media campaign that builds awareness, creates excitement & introduces your brand to the right audience.</p>
                                </div>
                            </div>
                        </div>

                            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                            <div className='find-the-right-started-section-row-col-black'>
                                <p className="find-the-right-started-section-row-col-white-label-black">LAUNCH</p>
                                <div className="find-the-right-started-section-row-col-black-bottom-div">
                                    <h3 className="find-the-right-started-section-row-col-black-head-black">One-Time Launch Campaign</h3>
                                    <p className="find-the-right-started-section-row-col-black-para-black">Making a new brand debut? Get started with a focused social media campaign that builds awareness, creates excitement & introduces your brand to the right audience.</p>
                                </div>
                            </div>
                        </div>

                            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                            <div className='find-the-right-started-section-row-col-white'>
                                <p className="find-the-right-started-section-row-col-white-label-white">LAUNCH</p>
                                <div className="find-the-right-started-section-row-col-white-bottom-div">
                                    <h3 className="find-the-right-started-section-row-col-white-head-white">One-Time Launch Campaign</h3>
                                    <p className="find-the-right-started-section-row-col-white-para-white">Making a new brand debut? Get started with a focused social media campaign that builds awareness, creates excitement & introduces your brand to the right audience.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
              </section>



              {/* book a call */}
              <BookDirectCallCTA/>


                 {/* faqs */}
                    <section className="faqs">
                      <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
                      
                    </section>
              
                    {/* Form */}
                    <Form FormHead={FormHead} FormPara={FormPara} />
                    
        




        </div>
        
    );
}

export default Page;
