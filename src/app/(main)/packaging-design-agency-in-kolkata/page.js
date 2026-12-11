export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import styles from "../page.module.css";
import HomePageBtn from "@/Components/HomePageBtn/HomePageBtn";
import OurConstant from "@/Components/OurConstant/OurConstant";
import OurWorkHomeSection from "@/Components/OurWorkHomeSection/OurWorkHomeSection";
import TalkToUsCityPages from "@/Components/TalkToUsCityPages/TalkToUsCityPages";
import "./branding-agency-in-gurgaon.css";
import CityPagesSwipper from "@/Components/CityPagesSwipper/CityPagesSwipper";
import Faqs from "@/Components/Faqs/Faqs";
import Testimonial from "@/Components/Testimonial/Testimonial";
import Form from "@/Components/Form/Form";
import Link from "next/link";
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
    seo = await getPageById("packaging-design-agency-in-kolkata", null, false);
  } catch (error) {
    console.log("About Us Error", error);
    return {
      title: "Packaging Design Agency in Kolkata",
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
  const title = "Packaging Design Agency in Kolkata We Create Powerful Brand";
  const description =
    "Your product’s packaging design speaks to your customers and forms a long-lasting connection with them. It is essentially your brand ambassador, and we make sure that it is powerful.";

  // ---
  await connectDB();
  let pageData;
  try {
    pageData = await getPageById(
      "packaging-design-agency-in-kolkata",
      null,
      true,
    );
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
      question: "Why is packaging design important?",
      answer:
        "Your packaging design is important because it offers the first glimpse of your product. It is your first impression, and if it is not positive and powerful, customers will move on and pick up another product. So, in order to encourage your customers to choose your product, you need to ensure that its packaging design is impactful.",
    },
    {
      question:
        "What are the benefits of working with a packaging design agency in Kolkata?",
      answer:
        (<>When you hire a product packaging design agency in Kolkata, you essentially hire a team of professional experts. This team has the industry knowledge and design experience to create a packaging that conveys your <Link href="/branding" className="faq-link">brand identity</Link> perfectly and resonates with your target audience. Availing package design services in Kolkata can really help your product establish a strong presence in the market.</>)
    },
    {
      question:
        "Will your packaging design work well in physical stores as well as e-commerce platforms?",
      answer:
        "For sure. Our expert designers create packaging designs that succeed in all kinds of retail environments, whether physical stores or e-commerce platforms.",
    },
  ];

  const rightFaqs = [
    {
      question:
        "Can you design packaging for all my products and their variants?",
      answer:
        (<>Absolutely! We would be delighted to create <Link href="/packaging-design" className="faq-link">product packaging designs</Link> for all your products and their variants.</>)
    },
    {
      question: "Do you accept revisions? How many can I get?",
      answer:
        "Yes, we accept revisions, and there is no fixed number for them. We revise our designs till the time you feel that it is as per your vision.",
    },
    {
      question:
        "I want to expand into newer markets. Can you design my product’s packaging to suit the taste of the target audience there?",
      answer:
        "Yes, we can certainly create packaging designs to cater to the taste and preferences of your target audience. We always keep cultural sensitivities and language preferences in mind while designing our packaging.",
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
          key={`schema-page-${pageData._id || "packaging-design-agency-in-kolkata"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      {/*.....hero...... */}
      {/* <section className={`${styles.hero}`}>
        <div className="container">
          <div className={`${styles["hero-rows"]} row`}>
            <div className={`${styles["left-hero"]} col`}>
              <h1>
                Packaging Design Agency in Kolkata We Create Powerful Brand
              </h1>
              <p className="para-roboto">
                Your product’s packaging design speaks to your customers and
                forms a long-lasting connection with them. It is essentially
                your brand ambassador, and we make sure that it is powerful.
              </p>
              <div>
                <HomePageBtn />
              </div>
            </div>
            <div className={`${styles["hero-img"]} col`}>


              <Image
                src={imageUrl + "gkjeg.webp"}
                className={`${styles["hero-bg-img"]} ${styles["responsive-img"]}`}
                alt="home page image"
                width={1000}
                height={1000}
                priority
              />


              <Image
                src={imageUrl + "hgefef.webp"}
                className={`${styles["hero-img-main"]} ${styles["responsive-img"]}`}
                alt="home page image"
                width={700}
                height={700}
                priority
              />
            </div>
          </div>
        </div>
      </section>
       */}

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
      {/* <OurWorkHomeSection /> */}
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
                <h2>Creative Packaging Designs</h2>
                <p>
                  Our creative experts excel in crafting packaging designs that
                  appear absolutely striking and make their presence felt in a
                  crowded marketplace. Be it food or beverage or any other
                  lifestyle or wellness product, we design packaging for brands
                  belonging to diverse industries. As the best packaging design
                  agency in Kolkata, we are forever there to transform your
                  simple product into something exciting and powerful through
                  design.
                </p>
                <TalkToUsCityPages />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img
                  src={imageUrl + "Packaging-Design.webp"}
                  className="img-fluid"
                /> */}

                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesnextimagedesignpackaging11.jpeg"
                  className="responsive-img image-box-city-page-img packaging-design-img-next-section"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="row flex-column-reverse flex-xl-row mt-5">
            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img
                  src={imageUrl + "How-We-Help-Your-Product-Stand-Out.webp"}
                  className="img-fluid"
                /> */}

                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesnextimagedesignpackaging22packaging-2.jpg.jpeg"
                  className="responsive-img image-box-city-page-img packaging-design-img-next-section"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-content-col">
              <div className="content-box-city-page">
                <h2>Conveying Brand Identity Through Design</h2>
                <p>
                  Consumers buy from you only when they trust you, and they
                  cannot trust you unless they know who you are and what you
                  stand for. That’s why we design packaging that efficiently
                  conveys your brand identity, story and values. We use every
                  packaging design element for this purpose, be it logo, colour,
                  typography, images, or taglines. Whether you want to convey a
                  premium elegance or a playful identity, we make sure that your
                  brand’s personality shines through our design and builds
                  strong customer connection and loyalty.
                </p>
                <TalkToUsCityPages />
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-content-col">
              <div className="content-box-city-page">
                <h2>Design Based on Market Research</h2>
                <p>
                  We put in motion our package design process with in-depth
                  market research. We try to grasp the consumer psychology and
                  tailor our design to appeal to their taste and preferences. We
                  also make sure that our designs perform well in both physical
                  and digital retail environments. So, if you are searching for
                  a product packaging design agency in Kolkata that can really
                  make a difference to your brand and yield profit, look no
                  further. Contact DN Designs Today.
                </p>
                <TalkToUsCityPages />
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-12 col-xl-6 city-image-col">
              <div className="image-box-city-page">
                {/* <img
                  src={imageUrl + "Ready-to-Win-Every-Heart.webp"}
                  className="img-fluid"
                /> */}
                <Image
                  src="https://dndesigns.co.in/uploads/pages/citypagesnextimagedesignpackaging33packaging-1.jpg.jpeg"
                  className="responsive-img image-box-city-page-img packaging-design-img-next-section"
                  alt="home city page image"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    {/* swipper */}
    <CityPagesSwipper cityPagesSlideData={cityPagesSlideData}/>

     {/* brand audit */}
        <section className="dman-brand-audit-for-margin">
            <BrandAuditSwipperHome/>
        </section>

      {/* faqs */}
      <section className="faqs">
        <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
      </section>

      {/* testimonial  */}
      {/* <Testimonial /> */}
      <Form FormHead={FormHead} FormPara={FormPara}  />
    </div>
  );
}

export default page;
