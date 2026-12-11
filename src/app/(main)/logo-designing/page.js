export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import Breadcrumb from "@/Components/BreadCrumb/BreadCrumb";
import "./logo-designing.css";
import LogoDesigningTab from "@/Components/LogoDesingningTab/LogoDesigningTab";
import Faqs from "@/Components/Faqs/Faqs";
import Form from "@/Components/Form/Form";
import PagesHero from "@/Components/PagesHero/PagesHero";
import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import Image from "next/image";
import Link from "next/link";
import BrandIdentityServiceWhyDN from "@/Components/BrandIdentityServiceWhyDN/BrandIdentityServiceWhyDN";
import LPBrandIdentityCategorySwipper from "@/Components/LPBrandIdentityCategorySwipper/LPBrandIdentityCategorySwipper";
import HomePageIndustriesSwipper from "@/Components/HomePageIndustriesSwipper/HomePageIndustriesSwipper";
import CTAMarqueSwipper from "@/Components/CTAMarqueSwipper/CTAMarqueSwipper";
import BookDirectCallCTA from "@/Components/BookDirectCallCTA/BookDirectCallCTA";
import BrandAuditSwipperHome from "@/Components/BrandAuditSwipperHome/BrandAuditSwipperHome";

// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("logo-designing", null, false);
  } catch (error) {
    return {
      title: "Logo Designing",
      robots: "noindex, nofollow",
    };
  }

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
    pageData = await getPageById("logo-designing", null, true);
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

  const pageName = "Logo Design Services";
  const heading = "Logo Design Services";
  const subHeading = "Don’t Just Be Seen, Be Remembered";
  const para =
    "  Logos have strong recall value. A compelling and creative company logo can, therefore, make your business a brand that people will forever remember. As a premium brand identity design agency in India, we strive to achieve exactly that for you. Come along as we show you the types of logos we design and our work process. Explore our portfolio and read through the FAQs to find the answers you are looking for.";

  // form section content
  const FormHead = "Let’s Discuss Over a Cup of Coffee";
  const FormPara =
    "We are a team of highly creative designers and strategists who work to create something special for your brand. Our logo design services, in particular, give your brand a face that is recognisable and highly popular. Still wondering why you should choose us? A premier logo design company in India, we have the experience, confidence and expertise to create a compelling brand identity for you. So, let’s meet and discuss more over a cup of coffee.";

  // faqs content
  const leftFaqs = [
    {
      question:
        "Why are there so many types of logos? How should I choose the best one for my business?",
      answer:
        "Businesses have their own distinct identity, values and vision. They want their logo to reflect all these. Moreover, they also want their logo to appeal to their target audience. The different types of logos help them do that. To decide which type of logo best suits your business, you must consider the various factors mentioned above. Alternatively, you can just get in touch with us and we will do the needful.",
    },
    {
      question: "What are logo variations and what are their different types?",
      answer:
        "Businesses need to use their company logo in different places -  official website, social media platforms, business cards, emails, reports, product packaging and letterhead. A single logo is not suitable for all due to space and layout restrictions. Therefore, businesses adapt the primary logo and use the variations in different places. These variations include a secondary logo (stacked or horizontal), submark logo, wordmark/lettermark logo, icon/brandmark design,  monochrome/one-colour logo and inverted/reversed logo.",
    },
    {
      question: "How do I design a good logo?",
      answer:
        "To design a logo, you must use the right mix of strategy, creativity and style. If you have these skill sets, you can certainly design a good logo yourself. However, we suggest that for a more professional design, you should collaborate with a creative logo design company in India. ",
    },
    {
      question: "What makes you the best logo designing company?",
      answer:
        (<>Noida-based <Link href="/" className="faq-link">DN Designs</Link> has been in the business for over 8 years and, therefore, has concrete experience in understanding what kind of logo will best suit a particular brand. We have created professional, creative, quirky and premium logo designs for a variety of businesses. Our logos reflect brand identity and values, and have an outstanding recall potential. Happy customers are what we want to achieve in the end. </>)
    },
    {
      question: "What's your process of creating a logo design?",
      answer:
        "Our logo design process begins with researching your brand, industry and logo integration needs across physical and digital space. This is followed by brainstorming, where ideas and concepts are explored and sketched on paper. Further refinements are made once these design sketches are narrowed down and digitised. The final designs are sent for your approval. Once finalised, we deliver the premium logo design to you.",
    },
    {
      question:
        "What information do you need from me to start the logo design process?",
      answer:
        "You own the brand and you have a specific vision for it. We need to understand it to design the creative company logo you envisioned. To elaborate, we need details about your brand (name & industry), target audience & competitors, as well as any design preference/idea/inspiration you may have and want to share with us. ",
    },
    {
      question: "Will you redesign my existing logo?",
      answer:
        "Yes, we can redesign your existing logo depending on your current brand values, as well as market and audience preferences. We can also redesign your existing logo in a way that gives it a fresh look but retains your existing brand identity and values.",
    },
    {
      question: "How many revisions could I get for my logo design?",
      answer:
        "Our primary objective is to provide you with the best and premium logo design services. We work in pursuit of this goal, and therefore do not restrict ourselves to a particular number of revisions.",
    },
  ];

  const rightFaqs = [
    {
      question: "How long does it take you to create a logo?",
      answer:
        "Usually, it takes around a week for a premium logo design; however, depending on your project requirements and the number of revisions needed, it can take a little longer.",
    },
    {
      question: "In what formats do you provide logos?",
      answer:
        "We provide logos in multiple formats to ensure that you can use them wherever you need. These include raster files (JPEG, PNG), vector files (AI, EPS) and web-friendly formats.",
    },
    {
      question: "How much do your creative company logo design services cost?",
      answer:
        "The cost of our logo design services can differ based on your needs and the design complexities involved. The cost may also vary depending on other services that you might request.",
    },
    {
      question: "Do you specialise in creating logos for a specific industry?",
      answer:
        "As a creative design agency, we do not restrict ourselves to any particular vertical; rather, we work for different industries like tech, fashion, food, wellness, real estate, and more. We ensure to create a captivating logo design that reflects the brand identity, whichever industry it may be from.",
    },
    {
      question: "Would your logo be so appealing to get global reach?",
      answer:
        "Yes, we work with clients worldwide and therefore have experience in creating a creative company logo that appeals to the audience around the globe. Our clients have always loved the timeless and premium logos we have created for them.",
    },
    {
      question: "Can you help me with the logo trademark?",
      answer:
        "Yes, we assist you in obtaining a logo trademark.  We put you in touch with a trademark attorney, and through him/her, we ensure that your logo is obtained under intellectual property rights. ",
    },
    {
      question: "What services do you provide other than logo designing?",
      answer:
        (<>As a full-service branding and design agency, we offer a comprehensive suite of services including <Link href="/branding" className="faq-link">brand identity design</Link> , <Link href="/packaging-design" className="faq-link">packaging design</Link>, catalogue design, web design & development, and company profiling. In addition, we can also provide digital marketing, brand video shoots, product photography and animation services.</>)
    },
  ];


  let para1 = "Type/Style is all about how your logo appears in totality. As the best logo design company in India, we invest a lot of thought and carefully select the logo style for your brand depending on your requirements. We take into consideration your brand identity, personality, voice and how you want to be perceived by your audience, and match it up with the best logo type. These styles include combination marks, wordmarks, letter marks, abstract, emblems and dynamic.";

 let para2 = "Colours convey certain emotions, and hence are a crucial design element. Our creative logo designers in Noida choose a colour palette that perfectly reflects your brand’s personality and emotions. To ensure the right selection and usage of colours, we – a logo design agency in Delhi NCR – research your target audience and market and additionally decide which colour will effectively communicate your brand’s USP.";

 let para3 = "Like colours, typography, too, conveys the brand identity – its message, voice and tone. Whether your brand voice is more polished and professional or it is warm and friendly, whether it is inspiring and uplifting or leans more towards authority, your typography can reveal all. As a logo design agency, we can create a premium logo design that communicates your brand voice accurately.";

 let para4 = "Like colours and typography, shapes too have a psychological effect on customers. These are silent messengers of brand personality, values and tone. For example, shapes like circles and ovals convey a feeling of inclusiveness and community. On the other hand, squares and rectangles evoke a sense of stability and reliability. Designers at a logo designing agency know this and hence select an appropriate shape for your creative company logo. ";

 let para5 = "Anything in the background doesn’t have much value. This could perhaps be true for a lot of things, but not logo design. Think of the red background of the McDonald’s logo. The feel of the brand is not complete without this background. As a logo design agency, we understand the importance of this design element and therefore create a layout that enhances the effect of your logo. While deciding the layout, we consider the need to incorporate a symbol or a tagline as well. ";


  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "logo-designing"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      {/*Breadcrumb*/}
      <section>
        <Breadcrumb />
      </section>

      {/* ui/ux design */}
      <section className="branding-hero">
        <PagesHero heading={heading} subHeading={subHeading} para={para} />
      </section>

      {/* Brand Identity We Created*/}
      <section className="brand-identity">
        <div className="container">
          <h2 className="text-center">
            Brand Identity<span className="every-pr"> We Created</span>
          </h2>
          <div className="row brand-identity-row">
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img
                  src={imageUrl + "3gweudjgwer.webp"}
                  className="img-fluid"
                /> */}

                <Image
                 src={imageUrl + "3gweudjgwer.webp"}
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />

                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Nature’s Balance</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Label Design</h4>
                    </div> */}
                  </div>

                  <p>
                    An upscale cafe, Nature’s Balance, collaborated with us to
                    create a brand identity that simultaneously highlighted
                    health, nature and luxury. We created a comprehensive
                    identity for them to establish them as a premium wellness
                    cafe.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img src={imageUrl + "jhewjrhjbf.webp"} className="img-fluid" /> */}

                 <Image
                 src={imageUrl + "jhewjrhjbf.webp"} 
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Koshish</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Label Design</h4>
                    </div> */}
                  </div>

                  <p>
                    Koshish functions in multiple industries, for instance,
                    solar and biogas. It partnered with us to create a brand
                    identity which leaned towards minimalism. We supported them
                    in their rebranding initiative and also provided them with
                    brand guidelines.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row brand-identity-row">
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img src={imageUrl + "Rosnax.webp"} className="img-fluid" /> */}

                 <Image
                 src="https://dndesigns.co.in/uploads/pages/logo-designing-fluke-logo.jpg.webp"  
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Fluke</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Packaging</h4>
                    </div> */}
                  </div>

                  <p>
                    Fluke is a functional beverage brand targeting young & health-conscious audiences. For the brand, we created a logo that feels sharp and energetic at first glance, but holds a deeper meaning within. The logo reflects the idea that unexpected turns in life can actually lead to success. It is a symbol of movement, energy, progress and growth.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img src={imageUrl + "tftyfhgchg.webp"} className="img-fluid" /> */}

                  <Image
                 src="https://dndesigns.co.in/uploads/pages/weigydshvwjd.webp"
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Wlue’s</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Packaging</h4>
                    </div> */}
                  </div>

                  <p>
                    Makhana brand Wlue's wished to position itself as a product
                    for winners and appeal to the youth globally. We designed
                    its brand identity accordingly with a retro superhero feel
                    and a star incorporated in its logo to attract winners.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row brand-identity-row">
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img
                  src={imageUrl + "bake-o-Tech.webp"}
                  className="img-fluid"
                /> */}

                 {/* <Image
                 src={imageUrl + "bake-o-Tech.webp"}
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                /> */}

                 <video
                  src="https://dndesigns.co.in/uploads/videos/letssuppnewcase4.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="enlitecasestudy-video1"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Let’s Supp</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Web Design</h4>
                    </div> */}
                  </div>

                  <p>
                   Let’s Supp, a modern nutraceutical brand, wished to communicate that wellness lives in repetition. Accordingly, we built the brand around the idea of continuity and expressed it through an infinity structure. The logo, too, has the infinity-inspired double “P” that symbolises consistent nourishment, renewal, and long-term wellbeing. 
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img
                  src={imageUrl + "erhfLuxmi-cars.webp"}
                  className="img-fluid"
                /> */}

                 <Image
                 src={imageUrl + "erhfLuxmi-cars.webp"}
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Luxmi Cars</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Social Media</h4>
                    </div> */}
                  </div>

                  <p>
                    A passion for cars and a love for luxury is what Luxmi Cars
                    - a car dealer in Karnal - wanted to showcase in their brand
                    identity. We played with colours and typography to achieve
                    the desired effect for the brand.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row brand-identity-row">
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img
                 src={imageUrl+"erhfLuxmi-cars.webp"}
                  className="img-fluid"
                /> */}

                <video
                  src="https://dndesigns.co.in/uploads/videos/Greephoria.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="enlitecasestudy-video1"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Gleephoria</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Brand Identity</h4>
                      <h4 className="brand-identity-btn">Website Design</h4>
                    </div> */}
                  </div>

                  <p>
                    Concept-based toy brand, Gleephoria wanted its identity to
                    be all about kids, fun, education, inspiration and
                    creativity. We incorporated all these in our design and
                    created an identity that appealed to its young audience.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 px-2 brand-identity-main-div ">
              <div className="brand-identity-div">
                {/* <img
                  src={imageUrl + "deeproot-logo.webp"}
                  className="img-fluid"
                /> */}

                 <Image
                src={imageUrl + "deeproot-logo.webp"}
                  className="responsive-img brand-identity-div-img"
                  alt="grin care case study page image"
                  width={1500}
                  height={1500}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                <div className="brand-identity-content">
                  <div className="brand-identity-div-btns">
                    <div className="brand-identity-div-headg">
                      <h3>Deep Root</h3>
                    </div>
                    {/* <div className="brand-identity-btn-up">
                      <h4 className="brand-identity-btn">Rebranding</h4>
                      <h4 className="brand-identity-btn">Website Design</h4>
                    </div> */}
                  </div>

                  <p>
                    Flavoured makhana brand, Deep Root aspired to appeal to both
                    Indian and international audiences. We crafted a modern logo
                    that reflected nature, purity and its brand ethos ‘rooted in
                    tradition and culture’.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* But Why Your Logo Even Matters?*/}
      <section className="but-why">
        <div className="container">
          <div className="row">
            <h2 className="text-center headg">
              But Why Your<span className="every-pr"> Logo Even Matters?</span>
            </h2>
            <div className="col-12 col-md-6 col-lg-3 px-2 but-why-main-div">
              <div className=" but-why-div m-3">
                <div className="text-center m-5">
                  <img
                    src={imageUrl + "Frame-427324115-300x295.webp"}
                    className="cap-img"
                  ></img>
                </div>
                <div className="but-why-btm">
                  <h3>Leaves A Powerful First Impression</h3>
                  <p>
                    A logo catches attention instantly, and when it does, it
                    creates a powerful first impression.
                  </p>
                </div>
                <div className="but-why-back-content">
                  <h3>Leaves A Powerful First Impression</h3>
                  <p>
                    A logo catches attention instantly, and when it does, it
                    creates a powerful first impression. Let’s elucidate a
                    little. With a declining attention span, businesses have
                    just a few seconds to command attention. An expertly crafted
                    logo can draw customers, spark curiosity and encourage
                    engagement.
                  </p>
                </div>
              </div>
              <img
                className="but-why-check-eye"
                src="https://dndesigns.co.in/uploads/pages/imgi_2_Frame-427324112.webp"
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3 px-2 but-why-main-div">
              <div className=" but-why-div m-3">
                <div className="text-center m-5">
                  <img
                    src={imageUrl + "jhguhg-300x295.webp"}
                    className="cap-img"
                  ></img>
                </div>
                <div className="but-why-btm">
                  <h3>Forms The Core of Brand Identity</h3>
                  <p>
                    Brand identity includes several elements but the logo forms
                    its foundation. It is what people identify & associate with
                  </p>
                </div>
                <div className="but-why-back-content">
                  <h3>Forms The Core of Brand Identity</h3>
                  <p>
                    Brand identity includes several elements but the logo forms
                    its foundation. It is what people identify & associate with
                    & also what they remember in the long term. Think of any big
                    brand - Ford, IBM, Airtel and Reliance? You most definitely
                    remember what their logo looks like. Don’t you?
                  </p>
                </div>
              </div>
              <img
                className="but-why-check-eye"
                src="https://dndesigns.co.in/uploads/pages/imgi_2_Frame-427324112.webp"
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3 px-2 but-why-main-div">
              <div className="p-3 but-why-div m-3">
                <div className="text-center m-5">
                  <img
                    src={imageUrl + "hdgh-300x295.webp"}
                    className="cap-img"
                  ></img>
                </div>
                <div className="but-why-btm">
                  <h3>Builds Differentiation & Brand Loyalty</h3>
                  <p>
                    How do consumers differentiate between brands and trust one?
                    Brand values, beliefs and USP play
                  </p>
                </div>
                <div className="but-why-back-content">
                  <h3>Builds Differentiation & Brand Loyalty</h3>
                  <p>
                    How do consumers differentiate between brands and trust one?
                    Brand values, beliefs and USP play a major role here and
                    your logo represents all these. Take the same brand examples
                    again. When you see their familiar logo, you trust them and
                    are therefore willing to engage with them again.
                  </p>
                </div>
              </div>
              <img
                className="but-why-check-eye"
                src="https://dndesigns.co.in/uploads/pages/imgi_2_Frame-427324112.webp"
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3 px-2 but-why-main-div">
              <div className="p-3 but-why-div m-3">
                <div className="text-center m-5">
                  <img
                    src={imageUrl + "fgjhg-300x295.webp"}
                    className="cap-img"
                  ></img>
                </div>
                <div className="but-why-btm">
                  <h3>Fulfils Audience Expectations</h3>
                  <p>
                    As a brand, you will communicate with your audience
                    variously - emails, website, social media, brochures, etc.
                  </p>
                </div>
                <div className="but-why-back-content">
                  <h3>Fulfils Audience Expectations</h3>
                  <p>
                    As a brand, you will communicate with your audience
                    variously - emails, website, social media, brochures, etc.
                    Whatever the means may be, the consistent part is the
                    inclusion of the logo in all. It is this brand identity that
                    customers expect. It establishes the authenticity of your
                    communication.
                  </p>
                </div>
              </div>
              <img
                className="but-why-check-eye"
                src="https://dndesigns.co.in/uploads/pages/imgi_2_Frame-427324112.webp"
              />
            </div>
          </div>
        </div>
      </section>

      {/* From Research to Design How We Create Your Logo desktop view */}
      <section className="creating-your-brand">
        <div className="container sticky-con">
          <h2 className="text-center our-brand-heading-a">
            From Research to Design
            <span className="every-pr">
              <br />
              How We Create Your Logo
            </span>
          </h2>
          <ul id="cards-create">
            <li className="card-create" id="card1-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">01</div>
                <div className="col-10">
                  <h3>Evaluate and Understand the Brand</h3>
                  <p>
                    A small design, nonetheless, a logo is pivotal to your
                    company’s identity. It is how consumers remember you, and
                    therefore, it should reflect your values, beliefs and
                    personality. As a logo design agency, we know this, and
                    therefore, our logo creation journey begins with
                    understanding your brand and how you want to be perceived.
                    Is it fun and quirky, or sophisticated and elegant, or
                    perhaps, something entirely different? We discuss your brand
                    and ask a lot of questions about your vision and goals.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card2-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">02</div>
                <div className="col-10">
                  <h3>Research The Industry</h3>
                  <p>
                    Your business or product invariably has to compete with
                    other businesses or products in the same vertical/category.
                    Hence, it makes sense to assess the existing brands in the
                    industry and the types of logos they use. Our next step
                    covers exactly this. We research the industry and figure out
                    what kind of logos work best and which design elements can
                    add more value to your brand identity. Conversely, this
                    research also reveals the overused/outdated elements that
                    can adversely impact your brand identity.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card3-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">03</div>
                <div className="col-10">
                  <h3>Determine Logo Placement Needs</h3>
                  <p>
                    Business logos are used in multiple places. This could
                    include websites, social media, letterheads, documents,
                    billboards, emails, packaging design, and many more. The
                    space and layout constraints for each of these physical and
                    digital touchpoints are different, and, therefore, the
                    creative company logo should be flexible enough to fit into
                    each one of these. In this step, we figure out this aspect.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card4-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">04</div>
                <div className="col-10">
                  <h3>Brainstorm & Sketch Creative Concepts</h3>
                  <p>
                    With all essential details in place, we now begin
                    brainstorming concepts and ideas. Our expert logo designers
                    in Noida office sit down and discuss words, themes, images
                    or symbols that best reflect your brand identity, story and
                    personality. We sketch down individual ideas, cluster them
                    up to create something new, and design variations. By the
                    end of this step, we narrow down on a few design concepts to
                    proceed to the next stage.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card5-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">05</div>
                <div className="col-10">
                  <h3>Digitise the Shortlisted Concepts</h3>
                  <p>
                    Till now, we have had the design sketches on paper, but now
                    we move forward to create digital drafts. In this stage, we
                    have greater creative liberty, and therefore we play around
                    with colours, fonts, shapes, and backgrounds to see which
                    one works best. In addition, our logo designers in Noida
                    also work and improve upon minute design details that were
                    not possible in the sketching stage.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card6-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">06</div>
                <div className="col-10">
                  <h3>Ask For Feedback & Review</h3>
                  <p>
                    Once we have finalised our digital drafts, it is now time to
                    share them with you for review. Based on the feedback we
                    receive from you, we make further adjustments, refinements
                    and changes, and reshare the drafts with you. This process
                    is repeated until the creative company logo design is
                    finalised.
                  </p>
                </div>
              </div>
            </li>

            <li className="card-create" id="card7-create">
              <div className="card-body-create row">
                <div className="col-2 create-number text-center">07</div>
                <div className="col-10">
                  <h3>Deliver The Final Logo</h3>
                  <p>
                    The work is now completed, and the only remaining part is
                    the final delivery. Depending on your requirement, we
                    deliver your premium logo design in JPEG, PNG, CDR, AI, EPS
                    and other formats.
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Creating Your Brand mobile view */}

      <section className="creating-your-brand-mobile">
        <div className="conatiner">
          <h2 className="text-center our-brand-heading-a-mobile">
            From Research to Design
            <span className="every-pr"> How We Create Your Logo</span>
          </h2>
          <div className="row creating-brand-mobile-row">
            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">01</div>
                <div className="card-body-create-mobile">
                  <h3>Evaluate and Understand the Brand</h3>
                  <p>
                    A small design, nonetheless, a logo is pivotal to your
                    company’s identity. It is how consumers remember you, and
                    therefore, it should reflect your values, beliefs and
                    personality. As a logo design agency, we know this, and
                    therefore, our logo creation journey begins with
                    understanding your brand and how you want to be perceived.
                    Is it fun and quirky, or sophisticated and elegant, or
                    perhaps, something entirely different? We discuss your brand
                    and ask a lot of questions about your vision and goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">02</div>
                <div className="card-body-create-mobile">
                  <h3>Research The Industry</h3>
                  <p>
                    Your business or product invariably has to compete with
                    other businesses or products in the same vertical/category.
                    Hence, it makes sense to assess the existing brands in the
                    industry and the types of logos they use. Our next step
                    covers exactly this. We research the industry and figure out
                    what kind of logos work best and which design elements can
                    add more value to your brand identity. Conversely, this
                    research also reveals the overused/outdated elements that
                    can adversely impact your brand identity.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">03</div>
                <div className="card-body-create-mobile">
                  <h3>Determine Logo Placement Needs</h3>
                  <p>
                    Business logos are used in multiple places. This could
                    include websites, social media, letterheads, documents,
                    billboards, emails, packaging design, and many more. The
                    space and layout constraints for each of these physical and
                    digital touchpoints are different, and, therefore, the
                    creative company logo should be flexible enough to fit into
                    each one of these. In this step, we figure out this aspect.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">04</div>
                <div className="card-body-create-mobile">
                  <h3>Brainstorm & Sketch Creative Concepts</h3>
                  <p>
                    With all essential details in place, we now begin
                    brainstorming concepts and ideas. Our expert logo designers
                    in Noida office sit down and discuss words, themes, images
                    or symbols that best reflect your brand identity, story and
                    personality. We sketch down individual ideas, cluster them
                    up to create something new, and design variations. By the
                    end of this step, we narrow down on a few design concepts to
                    proceed to the next stage.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">05</div>
                <div className="card-body-create-mobile">
                  <h3>Digitise the Shortlisted Concepts</h3>
                  <p>
                    Till now, we have had the design sketches on paper, but now
                    we move forward to create digital drafts. In this stage, we
                    have greater creative liberty, and therefore we play around
                    with colours, fonts, shapes, and backgrounds to see which
                    one works best. In addition, our logo designers in Noida
                    also work and improve upon minute design details that were
                    not possible in the sketching stage.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">06</div>
                <div className="card-body-create-mobile">
                  <h3>Ask For Feedback & Review</h3>
                  <p>
                    Once we have finalised our digital drafts, it is now time to
                    share them with you for review. Based on the feedback we
                    receive from you, we make further adjustments, refinements
                    and changes, and reshare the drafts with you. This process
                    is repeated until the creative company logo design is
                    finalised.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="creating-your-brand-mobile-box">
                <div className="create-number-mobile">07</div>
                <div className="card-body-create-mobile">
                  <h3>Deliver The Final Logo</h3>
                  <p>
                    The work is now completed, and the only remaining part is
                    the final delivery. Depending on your requirement, we
                    deliver your premium logo design in JPEG, PNG, CDR, AI, EPS
                    and other formats.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Brand  */}
      <section>
        <div className="container logo-brand-parent">
          <h2 className="text-center brand-logo-heading">
            Types of Brand Identity{" "}
            <span className="red-headg">Logos We Design</span>
          </h2>
          <div className="row logo-brand1">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Monogram</h2>
              <h6 className="logo-type">Lettermark</h6>
              <p className="logo-brand-paragraph">
                This combines the initial letters of the brand name to create an
                abbreviated version. Think of ESPN (Entertainment and Sports
                Programming Network) and P&G (Procter & Gamble). Companies with
                longer names prefer this type of design to make their logo
                compact and memorable.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-12 com-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "HBO logo.webp"}
                    alt="HBO logo"
                    className="img-fluid logo"
                  /> */}

                   <Image
                src={imageUrl + "HBO logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "IBM logo.webp"}
                    alt="IBM logo"
                    className="img-fluid"
                  /> */}
                   <Image
                 src={imageUrl + "IBM logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "Nasa logo.webp"}
                    alt="NASA logo"
                    className="img-fluid"
                  /> */}

                    <Image
                 src={imageUrl + "Nasa logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand2">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Wordmarks</h2>
              <h6 className="logo-type">Logotype</h6>
              <p className="logo-brand-paragraph">
                This comprises solely the brand name. Examples include Google,
                L’oreal and ebay. Brands with concise names and a strong persona
                pick this type of logo. Custom typography and styling that
                reflect brand identity make these logos memorable.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "visa logo.webp"}
                    alt="Visa logo"
                    className="img-fluid logo"
                  /> */}

                    <Image
                 src={imageUrl + "visa logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "coca logo.webp"}
                    alt="Coca-Cola logo"
                    className="img-fluid"
                  /> */}

                     <Image
                  src={imageUrl + "coca logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "google logo.webp"}
                    alt="Google logo"
                    className="img-fluid"
                  /> */}

                    <Image
                  src={imageUrl + "google logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand3">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Pictorial</h2>
              <h6 className="logo-type">Brandmark/Symbol</h6>
              <p className="logo-brand-paragraph">
                As per its name, this type of logo draws on graphics, images,
                icons and symbols from the real world. The best example of this
                is Apple. This type of logo is best when brands can find
                pictures or symbols that appropriately present their business,
                whether literally or figuratively. This is very easy to
                recognise.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "apple logo.webp"}
                    alt="Apple logo"
                    className="img-fluid logo"
                  /> */}

                    <Image
                 src={imageUrl + "apple logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "twitter logo.webp"}
                    alt="X logo"
                    className="img-fluid"
                  /> */}

                   <Image
                 src={imageUrl + "twitter logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "pintrest logo.webp"}
                    alt="Pinterest logo"
                    className="img-fluid"
                  /> */}

                    <Image
                  src={imageUrl + "pintrest logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand4">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Abstract</h2>
              <h6 className="logo-type">Represent Your Brand</h6>
              <p className="logo-brand-paragraph">
                In contrast to pictorial logos that use images from the real
                world, abstract logos use geometric shapes and colours to convey
                the right message and emotion. Few brands that use this type of
                logo include Mastercard, Pepsi and Mitsubishi. Brands that want
                a timeless logo that breaks cultural and language barriers (and
                thus has a global appeal) opt for an abstract logo.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "addidas logo.webp"}
                    alt="adidas logo"
                    className="img-fluid logo"
                  /> */}

                  <Image
                  src={imageUrl + "addidas logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "bp[ logo.webp"}
                    alt="BP logo"
                    className="img-fluid"
                  /> */}

                  <Image
                   src={imageUrl + "bp[ logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "pepsi logo.webp"}
                    alt="Pepsi logo"
                    className="img-fluid"
                  /> */}

                  <Image
                 src={imageUrl + "pepsi logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand5">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Mascots</h2>
              <h6 className="logo-type">Characters</h6>
              <p className="logo-brand-paragraph">
                Brands that want to evoke a more fun and friendly emotion opt
                for this type of logo. Remember the logos of KFC and Amul? This
                type of logo has an illustrated character that represents the
                brand and fosters a strong emotional connection with the
                customers.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "kfc logo.webp"}
                    alt="KFC logo"
                    className="img-fluid logo"
                  /> */}

                  <Image
                  src={imageUrl + "kfc logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "pringles.webp"}
                    alt="Pringles logo"
                    className="img-fluid"
                  /> */}

                   <Image
                  src={imageUrl + "pringles.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "amul logo.webp"}
                    alt="Amul logo"
                    className="img-fluid"
                  /> */}

                   <Image
                  src={imageUrl + "amul logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand6">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">Combination</h2>
              <h6 className="logo-type">Text and Pictures</h6>
              <p className="logo-brand-paragraph">
                This logo combines text with symbol, image, mascot and shape to
                create a unique identity for the brand. It is adaptable, giving
                brands a scope to split the main logo and carve out variations
                from it. Few examples of this type of logos include Puma, Jaguar
                and Burger King.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "doritos.webp"}
                    alt="Doritos logo"
                    className="img-fluid logo"
                  /> */}

                   <Image
                  src={imageUrl + "doritos.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "burger king logo.webp"}
                    alt="Burger King logo"
                    className="img-fluid"
                  /> */}

                    <Image
                  src={imageUrl + "burger king logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "lacoster logo.webp"}
                    alt="Lacoste logo"
                    className="img-fluid"
                  /> */}

                    <Image
                  src={imageUrl + "lacoster logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>

          <div className="row logo-brand7">
            <div className="col-12 col-lg-5 col-md-12">
              <h2 className="logo-brand-title">The Emblem</h2>
              <h6 className="logo-type">Badge</h6>
              <p className="logo-brand-paragraph">
                Businesses that wish to convey an air of legacy, prestige and
                tradition usually go for an emblem logo. These logos include a
                shape that encompasses text, image or symbol. Some of the best
                examples of this type of logos are Harley-Davidson, Starbucks,
                Harvard University and Oxford University.
              </p>
            </div>
            <div className="col-12 col-lg-7 col-md-12 logo-list">
              <div className="row logo-brand-row">
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "harley logo.webp"}
                    alt="Harley-Davidson logo"
                    className="img-fluid logo"
                  /> */}

                   <Image
                  src={imageUrl + "harley logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "vi ri logo.webp"}
                    alt="Harvard logo"
                    className="img-fluid"
                  /> */}

                   <Image
                  src={imageUrl + "vi ri logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
                <div className="col-4 col-lg-4 col-md-4">
                  {/* <img
                    src={imageUrl + "starbucks logo.webp"}
                    alt="Starbucks logo"
                    className="img-fluid"
                  /> */}

                  <Image
                  src={imageUrl + "starbucks logo.webp"}
                  className="responsive-img logo monogram-logo-img"
                  alt="logo-designing page"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 33vw"
                />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookDirectCallCTA/>

      {/* The Wow-Making */}
      <section>
        <div className="container logo-design-parent ">
          <div className="row text-center">
            <h2 className="text-center  logo-design-heading">
              The Wow-Making Elements Of
              <span className="red-headg">
                <br /> Professional Logo Design
              </span>
            </h2>
          </div>

          <div className="row logo-design-section">
            <div className="col-lg-8 col-md-7 position-relative logo-hover-wrapper">
              {/* <img
                src={imageUrl + "nectarpure graph.webp"}
                alt="Nectarpure"
                className="img-fluid logo-design-img"
              /> */}

               <Image
                  src={imageUrl + "nectarpure graph.webp"}
                  className="responsive-img logo-design-img wow-making-img"
                  alt="logo-designing "
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 50vw"
                />

              {/* <img
                src={imageUrl + "imgi_36_nec.webp"}
                alt="Slide Overlay"
                className="img-fluid logo-overlay-img"
              /> */}

              
               <Image
                 src={imageUrl + "imgi_36_nec.webp"}
                  className="responsive-img logo-overlay-img wow-making-img"
                  alt="logo-designing "
                  width={1500}
                  height={1000}
                   sizes="(max-width:767px) 100vw, 50vw"
                />
            </div>

            <div className="col-lg-4 col-md-5 mb-sm-4 image-stack">
              <div className="row">
                <div className="col-lg-12">
                  {/* <img
                    src={imageUrl + "wordmark.webp"}
                    alt=""
                    className="img-fluid logo-design-img2"
                  /> */}

                   <Image
                 src={imageUrl + "wordmark.webp"}
                  className="responsive-img logo-design-img2 wordmark-img"
                  alt="logo-designing "
                  width={1600}
                  height={942}
                   sizes="(max-width:767px) 100vw, 50vw"
                />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  {/* <img
                    src={imageUrl + "2b3ewebdjh.webp"}
                    alt=""
                    className="img-fluid logo-design-img2"
                  /> */}

                   <Image
                  src={imageUrl + "2b3ewebdjh.webp"}
                  className="responsive-img logo-design-img2 wordmark-img"
                  alt="logo-designing "
                  width={1600}
                  height={942}
                   sizes="(max-width:767px) 100vw, 50vw"
                />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoDesigningTab para1={para1} para2={para2} para3={para3} para4={para4} para5={para5}/>

      <CTAMarqueSwipper/>

       {/* brand audit */}
        <section className="dman-brand-audit-for-margin">
            <BrandAuditSwipperHome/>
        </section>

        {/* industries we serve */}
            {/* <LPBrandIdentityCategorySwipper/> */}
            {/* <HomePageIndustriesSwipper/> */}
            
      {/* faqs */}

      <section className="faqs">
        <Faqs title="CONTACT FAQs" leftFaqs={leftFaqs} rightFaqs={rightFaqs} />
      </section>

      {/* brand identity scroll */}
      {/* <BrandIdentityServiceWhyDN/> */}

      {/* Form */}
      <Form FormHead={FormHead} FormPara={FormPara}  />
    </div>
  );
}

export default page;
