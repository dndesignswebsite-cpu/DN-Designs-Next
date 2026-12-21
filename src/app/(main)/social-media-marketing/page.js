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
import CTAMarqueSwipper from '@/Components/CTAMarqueSwipper/CTAMarqueSwipper';
import DNPlayBookSlider from '@/Components/DNPlayBookSlider/DNPlayBookSlider';
import BrandAuditSwipperHome from '@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome';




// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("social-media-marketing", null, false);
  } catch (error) {
    console.log("Social Media Marketing", error);
    return {
      title: "Social Media Marketing",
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
                pageData = await getPageById("social-media-marketing", null, true);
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
    "https://dndesigns.co.in/uploads/pages/social-media-01-Hero-Social-Media-Marketing-Agency-Filming-a-Reel.jpg",

    "https://dndesigns.co.in/uploads/pages/social-media-03-Hero-Social-Media-Marketing-Agency-Tag-a-Friend.jpg",

    // "https://dndesigns.co.in/uploads/pages/social-media-02-Hero-Social-Media-Marketing-Agency-The-Scroll-That-Stops.jpg",
    ["video","https://dndesigns.co.in/uploads/videos/doodhsodasocialmediavideoherobanner.mp4"],

    "https://dndesigns.co.in/uploads/pages/social-media-05-Hero-Social-Media-Marketing-Agency-Community.jpg",

    "https://dndesigns.co.in/uploads/pages/social-media-06-Hero-Social-Media-Marketing-Agency-Analytics.jpg",

    "https://dndesigns.co.in/uploads/pages/social-media-04-Hero-Social-Media-Marketing-Agency-Creator-Unboxing.jpg"
  ];


  const accordionData = [
    {
      title: "Social Media Strategy",
      content: (<>As a social media marketing agency for small businesses and scaling brands, we develop strategies around your business goals, audience behaviour and <Link href="/brand-positioning" className="inter-linking-link">brand positioning</Link>. From choosing the right platforms to defining content pillars, we create a roadmap that gives your social presence direction. </>)
    },
    {
      title: "Reels and Content",
      content: (<>Good content gives people a reason to pause. From <Link href="/brand-video-shoots" className="inter-linking-link">short-form videos</Link> and AI-powered reels to creative posts and carousels, we develop platform-ready content that communicates your brand personality and keeps your feed interesting.</>)
    },
    {
      title: "Community Management",
      content: "Social media works both ways. We manage comments, direct messages and audience interactions to keep conversations going, respond to your community and build stronger relationships between your brand and its consumers."
    },
    {
      title: " Paid Campaigns",
      content: "Reaching the right demographic takes more than organic visibility. Our social media marketing agency services include planning and managing targeted campaigns that expand reach, generate interest and drive meaningful actions. "
    },
     {
      title: "Influencer Marketing",
      content: (<>The right collaboration can introduce your brand to a new audience. As a <Link href="/influencer-marketing" className="inter-linking-link">social media influencer marketing agency</Link>, we find relevant creators, plan collaborations and run campaigns that bring your products into conversations people trust. </>)
    },
     {
      title: "Analytics and Reporting",
      content: "Good decisions start with understanding what works. We track key metrics, review content and campaign performance, and use these insights to refine your social media strategy and identify opportunities for improvement."
    },
  ];


  const leftFaqs = [
    {
      question: "What does a social media marketing agency do?",
      answer:
        "A social media marketing agency manages your brand's online presence through strategy, content creation, community management and paid campaigns to build awareness and engagement.",
    },
    {
      question:
        "Why should I hire a social media marketing company for my business?",
      answer:
        "An agency brings creative expertise, strategic planning skills and consistent execution to help your brand connect with the right audience and grow online.",
    },
    {
      question:
        "Which social media platforms should my brand focus on?",
      answer: 
          "The right platforms depend on your industry, audience and goals. Instagram, Facebook and LinkedIn each offer different ways to reach and engage potential customers."
        
    },

    {
      question:
        "Do you provide social media marketing services for small businesses and e-commerce brands?",
      answer:
        (<>Yes. We tailor our social media marketing services to <Link href="/startup-branding-agency" className="inter-linking-link">startups</Link>, small businesses, and e-commerce brands based on their goals and requirements.</>),
    },

       {
      question:
        "What is included in your social media marketing services?",
      answer:
        "Our services include social media strategy, content creation, reels, community management, paid campaigns, influencer marketing and performance reporting.",
    },

  ];

  const rightFaqs = [
    {
      question: "Should my business focus on organic social media or paid advertising?",
      answer:
        "Both have their benefits. Organic content builds brand recognition and engagement, while paid campaigns help expand reach and target specific audiences.",
    },
    {
      question:
        " How long does it take to see results from social media marketing?",
      answer:
        "Results depend on your industry, audience, content and consistency. Building a recognisable social presence requires ongoing strategy, monitoring and optimisation.",
    },

    {
      question: "How do I choose the best social media marketing agency in India?",
      answer:
        "Choose an agency that understands your industry, audience and business goals, with a strong creative and strategic approach. Review its previous work and ability to deliver consistent content and measurable results.",
    },

    {
      question:
        "How much does it cost to work with a social media marketing agency?",
      answer:
        "It depends on your goals and the kind of support you need. Launch campaigns, monthly management and paid ads with creators are priced differently. Tell us about your brand, and we'll share a clear, tailored quote.",
    },
       {
      question:
        "How do I get started with DN Designs?",
      answer:
        "Share your brand details and marketing goals with our team. Based on your requirements, we'll suggest a suitable social media marketing plan.",
    },
  ];

  // form section content
  const FormHead = "Your Audience Is Already Scrolling";
  const FormPara =
    "Whether you're launching a brand, refreshing a feed or turning an idea into content, we'll help you give people a reason to stop, follow and come back. From creative posts and AI-powered reels to complete social media management, we handle the strategy, the content and the conversation. Let's build a presence your audience looks forward to seeing. ";


    return (
        <div>

              {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "social-media-marketing"}`}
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
                            <img src="https://dndesigns.co.in/uploads/pages/social-media-07-From-First-Post-to-Lasting-Presence.jpg" className="img-fluid from-first-post-lasting-section-col-img"></img>
                        </div>
                    </div>

                    <div className="col-12 col-sm-12 col-md-12 col-lg-8 mt-4 order-1 order-lg-2">
                        <div className="from-first-post-lasting-section-content-col">
                            <h2 className="from-first-post-lasting-section-content-col-head">From First Post to Lasting Presence</h2>
                            <p className="from-first-post-lasting-section-content-col-para">Before your brand becomes a household name, it needs to become a familiar face on the feed. Experts at our social media marketing agency help D2C, <Link href="/food-beverage-branding" className="inter-linking-link">food and beverage</Link>, FMCG, wellness and other brands build that familiarity through distinctive content and a social presence that feels unmistakably theirs.</p>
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
                        <img src="https://dndesigns.co.in/uploads/pages/social-media-page-Oxpiz-Logo-Black-shiprockety.png" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://dndesigns.co.in/uploads/pages/social-media-page-neuzen-site-icon.png" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://dndesigns.co.in/uploads/pages/logoconstLet's-Supp.webp" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://dndesigns.co.in/uploads/pages/1am.webp" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://dndesigns.co.in/uploads/pages/social-mia-pagewjednfskeven_logo_transparent.png" className="clients-logos-section-logo-div-child-image img-fluid"></img>
                    </div>

                    <div className="clients-logos-section-logo-div-child">
                        <img src="https://dndesigns.co.in/uploads/pages/social-media-page-doodh-soda-logo-Doodh-soda.png" className="clients-logos-section-logo-div-child-image img-fluid"></img>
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
                                    <span className="the-brand-story-row-reel-col-sub-div-number-view">166k+</span>
                                    <p className="the-brand-story-row-reel-col-sub-div-view-text">views</p>
                                </div>
                                <div>
                                    <p className="dodh-soda-viral-reel-stats">Shares: 2725+</p>
                                    <p className="dodh-soda-viral-reel-stats"></p>
                                    <p className="dodh-soda-viral-reel-stats">Comments: 90+</p>
                                    {/* <p className="dodh-soda-viral-reel-stats">CTR: 4.41%</p> */}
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
                    <h2 className="like-what-you-see-section-container-head">Like What You See? Let’s Make Your Social Presence Work Harder.  
We’ll turn your goals into content and campaigns your audience connects with.</h2>
                    <div className="like-what-you-see-section-container-cta-div">
                        <Link href="/contact-us" className="like-what-you-see-section-container-cta-div-link">
                        <span className="like-what-you-see-section-container-cta-div-black">
                            Start Your Project
                            <FontAwesomeIcon
                            icon={faArrowRight}
                            className="fontAwesomeIcon-right-arrow"
                            />
                        </span>
                        </Link>

                        <Link href="/case-studies" className="like-what-you-see-section-container-cta-div-link">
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


        {/* Why New Brands Choose Us as Their Social Media Marketing Agency */}
          {/* The  Craft of Building Distinctive Coffee Brands  section 1*/}
              <section className='the-craft-building-section'>
                <div className='container'>
                  <div className="row">
        
                    <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
                      <div className='the-craft-building-section-col'>
                      <h2 className='the-craft-building-section-col-head'>Our Social Media Marketing Services</h2>
                      <p className='the-craft-building-section-col-para'>Social media works best when every piece works together. Our social media marketing services cover the full journey, from the first strategy to the final report, giving your brand one connected approach instead of a set of disconnected posts. </p>
                      {/* <h3 className='the-craft-building-section-col-label'>Our Coffee Branding Services</h3> */}
                      <OurCoffeeBranding accordionData={accordionData}/>
                      
                      
                      <Link className="like-what-you-see-cta-section-container-cta like-what-you-see-cta-section-container-cta-craft" href="/contact-us"> <span className="like-what-you-see-cta-section-container-cta-black like-what-you-see-cta-section-container-cta-craft">Start Your Branding Project <FontAwesomeIcon icon={faArrowRight} size="18px" className="fontAwesomeIcon-right-arrow" /></span>
                     </Link>
        
                      </div>
                    </div>
        
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                      <div className='the-craft-building-section-col the-craft-building-section-col-image-section-col'>
                        <img src="https://dndesigns.co.in/uploads/pages/Why-New-Brands-Choose-Us-As-Their-Social-Media-Marketing-Agency.webp" className="the-craft-building-section-col-img img-fluid"
                        alt="Creative branding and visual identity for distinctive coffee brands"></img>
                      </div>
                    </div>
        
                  </div>
                </div>
              </section>


        

        {/* Our Social Media Marketing Services */}
        <section className="our-social-media-stregety-section">
            <div className="container">
                <div className="row our-social-media-stregety-section-row">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-9">
                        <div className="our-social-media-stregety-section-row-col">
                        <h2 className="our-social-media-stregety-section-row-head">Why New Brands Choose Us as Their Social Media Marketing Agency</h2>
                        <p className="our-social-media-stregety-section-row-para">Because we do more than post content. As a branding and social media marketing agency in India, we <Link className="inter-linking-link" href="/brand-identity-design-services">shape your identity</Link>, create content that fits each platform, and run campaigns that reach the right people, all under one roof. </p>
                        <p className="our-social-media-stregety-section-row-para">Here's what you get when you work with us:</p>
                        </div>
                    </div>
                    <div className="col-12 col-sm-12 col-md-12 col-lg-3">
                        <div className="our-social-media-stregety-section-row-col-btn">
                        <Link href="/contact-us" className="like-what-you-see-section-container-cta-div-link">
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

        {/* how we work */}
        <HowWeWork/>

        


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
                                    <p className="find-the-right-started-section-row-col-white-para-white">Making a brand debut? Get started with a focused social media launch campaign that introduces your brand to the right audience and creates excitement. </p>
                                </div>
                            </div>
                        </div>

                            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                            <div className='find-the-right-started-section-row-col-black'>
                                <p className="find-the-right-started-section-row-col-white-label-black">BUILD</p>
                                <div className="find-the-right-started-section-row-col-black-bottom-div">
                                    <h3 className="find-the-right-started-section-row-col-black-head-black">Monthly Social Media Management</h3>
                                    <p className="find-the-right-started-section-row-col-black-para-black">Keep your brand active and engaging with planned content, creative reels, community management and regular performance tracking.</p>
                                </div>
                            </div>
                        </div>

                            <div className="col-12 col-sm-12 col-md-12 col-lg-4 mt-4">
                            <div className='find-the-right-started-section-row-col-white'>
                                <p className="find-the-right-started-section-row-col-white-label-white">ACCELERATE </p>
                                <div className="find-the-right-started-section-row-col-white-bottom-div">
                                    <h3 className="find-the-right-started-section-row-col-white-head-white">Social Media, Paid Ads and Creators</h3>
                                    <p className="find-the-right-started-section-row-col-white-para-white">Take your existing social presence further with targeted advertising, relevant creator collaborations and campaigns designed to expand your reach.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
              </section>

              <CTAMarqueSwipper/>



              {/* book a call */}
              <section className="book-a-direct-call-social-media">
              <BookDirectCallCTA/>
              </section>

            <BrandAuditSwipperHome/>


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
