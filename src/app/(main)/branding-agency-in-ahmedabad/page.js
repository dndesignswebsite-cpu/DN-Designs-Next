export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import styles from "../page.module.css";
import Link from "next/link";
import HomePageBtn from "@/Components/HomePageBtn/HomePageBtn";
import OurConstant from "@/Components/OurConstant/OurConstant";
import OurWorkHomeSection from "@/Components/OurWorkHomeSection/OurWorkHomeSection";
import TalkToUsCityPages from "@/Components/TalkToUsCityPages/TalkToUsCityPages";
import "./branding-agency-in-gurgaon.css";
import CityPagesSwipper from "@/Components/CityPagesSwipper/CityPagesSwipper";
import Faqs from "@/Components/Faqs/Faqs";
import Testimonial from "@/Components/Testimonial/Testimonial";
import Form from "@/Components/Form/Form";
import Image from "next/image";

import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import OurBrandsSectionHome from "@/Components/OurBrandsSectionHome/OurBrandsSectionHome";
import HomePageHero from "@/Components/HomePageHero/HomePageHero";
import LPBrandIdentityCategorySwipper from "@/Components/LPBrandIdentityCategorySwipper/LPBrandIdentityCategorySwipper";
import IndustriesSectionNewLayout from "@/Components/IndustriesSectionNewLayout/IndustriesSectionNewLayout";
import CTAMarqueSwipper from "@/Components/CTAMarqueSwipper/CTAMarqueSwipper";
import BookDirectCallCTA from "@/Components/BookDirectCallCTA/BookDirectCallCTA";
import HomePageHeroNew from "@/Components/HomePageHeroNew/HomePageHeroNew";
import BrandAuditSwipperHome from "@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome";

// meta data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("branding-agency-in-ahmedabad", null, false);
  } catch (error) {
    console.log("About Us Error", error);
    return {
      title: "Branding Agency in Ahmedabad",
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
  const imageUrl = "https://dndesigns.co.in/uploads/pages/";

  // home page hero content
  const title = "Branding Agency in Ahmedabad: Designing Brands That Inspire";
  const description =
    "Looking for perfection in branding? You have just found it. Our branding services in Ahmedabad take your business to the next level.";

  // ---
  await connectDB();
  let pageData;
  try {
    pageData = await getPageById("branding-agency-in-ahmedabad", null, true);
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

  // faqs content
  const leftFaqs = [
    {
      question: "What kind of branding services does DN Designs provide?",
      answer:
        (<>We provide <Link href="/branding" className="faq-link">complete branding services,</Link> including brand consultation, brand strategy development, visual identity creation, <Link href="/packaging-design-agency-in-ahmedabad" className="faq-link">packaging design,</Link> catalogue design, and the establishment of clear brand messaging, voice, story, and values. Our expertise also extends to digital branding, helping businesses build a consistent and memorable brand presence across platforms.</>)
    },
    {
      question:
        "Can you elaborate on your branding process from beginning to end?",
      answer:
        "Everything begins with a detailed chat with you. Once we gain an insight into your vision, we conduct market and audience research. We then create a brand strategy and put the entire plan into action (designing your visual and verbal identity, collaterals and digital branding, etc). We keep you involved and conduct testing at every step. Once your brand is launched, we provide you with post-launch support.",
    },
    {
      question:
        "How will you ensure that my brand stands out in the Ahmedabad market?",
      answer:
        "Through research and creativity. We conduct a thorough market and audience research to understand what will click with the audience. Only after this, we craft a creative brand identity that attracts customers and stands out in the cluttered market of Ahmedabad.",
    },
  ];

  const rightFaqs = [
    {
      question: "What kind of industries and businesses do you work with?",
      answer:
        "We work with different types of businesses, be it start-ups, SMBs or bigger companies. We also do not limit ourselves to certain industries and work with a diverse range, from food and beverage to retail, nutraceutical, cosmetics and many more.",
    },
    {
      question: "Can you help us with the rebranding service?",
      answer:
        "Yes, we provide rebranding services. We ensure that your brand aligns with your current values, doesn’t feel outdated visually and matches the sensibilities of your target audience.",
    },
    {
      question:
        "Do you provide a full branding package or individual services?",
      answer:
        "We provide both a complete package as well as individual branding services in Ahmedabad.",
    },
  ];

  // form section content
  const FormHead = "Let’s Discuss Over a Cup of Coffee";
  const FormPara =
    "Some brands simply stand out! You recognise them, you trust them and you do not think twice before purchasing from them. That’s how powerful a brand can be! However, building such an influential brand is quite a task. No worries for you, though, for we are here to turn your dreams into reality. If you have the same vision for your brand, think no further. Just get in touch with us and tell us all you have in mind for your product.Let’s discuss how to make your brand something others love and envy.";
  const pageName = "branding";


    // city pages slider data
    let cityPagesSlideData = {

       CityPagesSwipper_heading : "Branding and Marketing Services That Build Trust and Admiration",
       
       slide_1_slide_head : "Brand Name Suggestion",
       slide_1_slide_para : "   What’s in the name? We say, it’s quite significant, especially in branding. It reflects identity and evokes positive responses from consumers. We craft names that don't get lost in the shuffle and are remembered by your audience.",

       slide_2_slide_head : "Brand Development",
       slide_2_slide_para : "Without branding, your business will not be recognised, trusted or remembered. We are your one-stop solution for creating a strong brand. We craft your brand strategy, design your identity & establish your online brand presence.",

       slide_3_slide_head : "Brand Identity Design",
       slide_3_slide_para : "It is said that there is no second chance to make a first impression. And your logo is your first impression. We design logos that are versatile, unique, and clearly communicate your brand’s essence and values to your target audience.",

       slide_4_slide_head : "Packaging Design",
       slide_4_slide_para : "Want your product to impress your consumer at first glance? Designing attractive packaging can be your winning move. We create designs that don’t just wow your consumer but deeply show what your brand wants to say.",

       slide_5_slide_head : "Catalogue Design",
       slide_5_slide_para : "Your business & your product deserve all the spotlight. So, we create attractive and organised catalogues that reflect your brand and product with clarity, making it impossible to go unnoticed.",

       slide_6_slide_head : "Digital Marketing",
       slide_6_slide_para : "In this digital era, businesses cannot negate the importance of digital marketing. We create digital marketing strategies that target your online audience the right way, increase visibility, drive traffic, and generate measurable results.",

       slide_7_slide_head : "Influencer Marketing",
       slide_7_slide_para : "Influencers can boost your brand awareness and help generate revenue through their campaigns. We help you collaborate with the right influencers so that you can build trust among your target audience and drive engagement.",

       slide_8_slide_head : "Social Media Marketing",
       slide_8_slide_para : "To succeed, social media marketing is important. We are here to help you establish, manage and grow your social media presence. We provide comprehensive social media marketing services, from crafting a strategy to analysing performance.",

       slide_9_slide_head : "Animation",
       slide_9_slide_para : "Animations have the power to captivate and win hearts. We create stunning animations to bring your brand to life. Be it 2D or 3D animation, we create visuals that capture audience attention and leave an enduring impact.",

       slide_10_slide_head : "SEO",
       slide_10_slide_para : "Your website must appear prominently on search engines to improve your brand visibility, traffic and leads. We create and implement SEO strategies for this purpose. Be visible, attract customers and generate profit.",
       
       slide_11_slide_head : "Web Design",
       slide_11_slide_para : "Your website is your online office or store. It must impress those who visit it. We, therefore, create SEO optimised websites that are visually appealing, functional, and reflect your brand identity. Our designs ensure a good user experience.",

       slide_12_slide_head : "UI/UX Design",
       slide_12_slide_para : "Websites and app designs should be visually appealing and easy to use. We create exactly this by studying user behaviour, planning layouts, and designing interactions. We ensure your audience has a smooth experience with the website/app.",

       slide_13_slide_head : "Photography",
       slide_13_slide_para : "Visuals speak louder than words. We capture the essence of your brand through our professional photography service. We create visuals that highlight your brand’s personality, connect with your audience and leave an everlasting impression."
    }


  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "branding-agency-in-ahmedabad"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      {/*.....hero...... */}
     {/* <HomePageHero title={title} description={description} /> */}
    <HomePageHeroNew title={title} description={description}/>
    


      {/* our brands section */}
      <OurBrandsSectionHome heading1="Our " heading2="Brand Journals"/>

      {/*.....our-constant-companions...... */}
      <OurConstant />

       <BookDirectCallCTA/>

        {/* industries we serve */}
            {/* <LPBrandIdentityCategorySwipper/> */}
            {/* IndustriesSectionNewLayout */}
        <IndustriesSectionNewLayout/>
        
  {/*.....Our work...... */}
        <section id="ourworksection">
        <OurWorkHomeSection />
        </section>

         <CTAMarqueSwipper/>

      {/* next sectiion */}
      <section className="city-pages-content-img-sec">
        <div className="container">
          <div className="row mt-5">
            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-content-col">
              <div className="content-box-city-page">
                <h2>Importance of Branding in Ahmedabad</h2>
                <p>
                  Ahmedabad is a city where tradition, innovation, and
                  entrepreneurial spirit thrive. It houses both small growing
                  startups and multinational companies. A good location, modern
                  infrastructure and supportive government policies ensure
                  businesses reach greater heights. However, this also means
                  increased competition and a struggle to make your business
                  stand out. That’s what makes branding crucial for businesses
                  in Ahmedabad.
                </p>
                <TalkToUsCityPages />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img src={imageUrl + "city.webp"} className="img-fluid" /> */}
                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesgraphic11threepoints.jpeg"
                  className="responsive-img image-box-city-page-img"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                    sizes="(max-width:1200px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="row flex-column-reverse flex-xl-row mt-5">
            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img src={imageUrl + "city-2.webp"} className="img-fluid" /> */}
                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesgraphic22threepoints.jpeg"
                  className="responsive-img image-box-city-page-img"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                  sizes="(max-width:1200px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-content-col">
              <div className="content-box-city-page">
                <h2>How A Branding Agency in Ahmedabad Can Help</h2>
                <p>
                  A branding agency is a specialised firm that can help you
                  understand the market you are about to enter and give shape to
                  your vision. It establishes your visual and verbal identity
                  and helps form an emotional connection with your target
                  audience. This is important because the customers need to
                  trust you to buy from you. When you hire the services of a
                  branding company in Ahmedabad, you essentially allow your
                  business to soar high.
                </p>
                <TalkToUsCityPages />
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-content-col">
              <div className="content-box-city-page">
                <h2>How We Drive Your Brand Growth</h2>
                <p>
                  As a brand design company, we offer a full range of branding
                  services in Ahmedabad - right from brand consultation and
                  strategy development to logo, packaging, catalogue and website
                  design. In addition, we also drive the growth of your brand
                  through our digital marketing, photography and animation
                  services. So, if you are looking for the best branding agency
                  in Ahmedabad to power up your brand, your search ends right
                  here. Contact DN Designs today!
                </p>
                <TalkToUsCityPages />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img src={imageUrl + "city-3.webp"} className="img-fluid" /> */}
                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesgraphic33threepoints.jpeg"
                  className="responsive-img image-box-city-page-img"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                  sizes="(max-width:1200px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* swipper */}
       <CityPagesSwipper cityPagesSlideData={cityPagesSlideData}/>

       {/* brand audit */}
        <section className="baia-brand-audit-for-margin">
            <BrandAuditSwipperHome/>
        </section>

       
      

      {/* faqs */}
      <section className="faqs">
        <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
      </section>

      {/* testimonial  */}
      {/* <Testimonial /> */}
      <Form FormHead={FormHead} FormPara={FormPara}/>
    </div>
  );
}

export default page;
