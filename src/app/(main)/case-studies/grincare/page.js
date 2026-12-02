export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import "./grincare-case-study.css";
import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import Image from "next/image";

// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/grincare", null, false);
  } catch (error) {
    return {
      title: "Grincare Case Study",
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
    pageData = await getPageById("case-studies/grincare", null, true);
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

  return (
    <div>
      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/grincare"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      <div className="container-fluid grincare">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-5">
              {/* <img
                src={imageUrl + "Frame-427324077.webp"}
                alt=""
                className="img-fluid w-50"
              /> */}

               <Image
                  src={imageUrl + "Frame-427324077.webp"}
                  className="responsive-img w-50 grincare-hero-logo-img "
                  alt="Grincare brand identity logo"
                  width={1090}
                  height={425}
                  sizes="(max-width:768px) 100vw, 50vw"
                />
            </div>
            <div className="col-lg-7 col-md-7 justify-content-space-between">
              <h1 className="grincare-h1">
                Designed an immersive brand universe for a leading oral care
                innovator.
              </h1>
              <div className="nectarpurecase-study-wrapper">
                <div className="grincarecase-study-points">GRAPHIC</div>
                <div className="grincarecase-study-points">UI/UX</div>
                <div className="grincarecase-study-points">BRAND IDENTITY</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container grincare-banner">
        {/* <img src={imageUrl + "grin 8.webp"} alt="" className="img-fluid" /> */}

                <Image
                  src={imageUrl + "grin 8.webp"}
                  className="responsive-img grincare-banner-img"
                  alt="Grincare oral care case study"
                  width={1600}
                  height={938}
                  sizes="100vw"
                />
      </div>

      <div className="container grincare-second">
        <div className="row">
          <div className="col-12 col-lg-7 col-md-12">
            <h2 className="grincare-h2">Objective</h2>
            <p className="grincare-p">
              Our objective is to design a modern and user-friendly website that
              strengthens GrinCare’s brand presence and educates consumers on
              premium oral care solutions. By creating an intuitive and visually
              appealing experience, we aim to enhance user engagement and trust
              in the brand. The goal is to seamlessly showcase GrinCare’s
              products while emphasizing its commitment to dental wellness and
              innovation.
            </p>
          </div>
          <div className="col-12 col-lg-5 col-md-12 nectarpurecase-study"></div>
        </div>

        <div className="row">
          <div className="col-12 col-lg-5 col-md-12"></div>
          <div className="col-12 col-lg-7 col-md-12 grincarecase-study">
            <div className="grincarecase-study-wrapper">
              <div className="grincarecase-study-points1">Oral Dental Care</div>
              <div className="grincarecase-study-points1">Website + Webapp</div>
              <div className="grincarecase-study-points1">
                UX design | UX Research | Visual design
              </div>
            </div>
            <div className="grincarecase-study-wrapper1">
              <a
                href="https://www.grincare.in/"
                target="_blank"
                className="grincare-link"
              >
                https://www.grincare.in/
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Container */}
      <div className="container-fluid grincare">
        <div className="container">
          <div className="row">
            <div className="col-md-4 col-lg-4 grincare-sticky">
              {/* <img
                src={imageUrl + "Frame-427324077.webp"}
                alt=""
                className="img-fluid"
              /> */}

                <Image
                  src={imageUrl + "Frame-427324077.webp"}
                  className="responsive-img grincare-hero-logo-img"
                  alt="Grincare brand identity logo"
                  width={1090}
                  height={425}
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              <div className="grincare-buttons d-flex flex-column align-items-start">
                <a
                  href="#grincare-problem-statement"
                  className="grincare-button1"
                >
                  Problem Statement
                </a>
                <a href="#grincare-wireframe" className="grincare-button1">
                  Wireframe
                </a>
                <a href="#grincare-new-identity" className="grincare-button1">
                  A New Identity
                </a>
                <a href="#grincare-website-design" className="grincare-button1">
                  Website Design
                </a>
              </div>
            </div>

            <div className="col-md-8 col-lg-8">
              <div
                className="row grincare-problem-statement"
                id="grincare-problem-statement"
              >
                <div>
                  <h2 className="grincare-problem-statement-h3">
                    Problem Statement
                  </h2>
                  <p className="grincare-problem-para">
                    Grincare wanted to make a mark in India’s oral care market
                    but struggled with brand recognition, product credibility,
                    and a strong digital presence. The main challenge was
                    building trust and setting it apart from the competition. We
                    helped shape its brand identity, clarified its positioning,
                    and designed a seamless, conversion-driven UI/UX to boost
                    credibility and user engagement.
                  </p>
                  <div className="row grincare-problem-img">
                    <div className="col-md-7 col-lg-7">
                      {/* <img
                        src={imageUrl + "grin 5.webp"}
                        alt=""
                        className="img-fluid grincare-problem-img1"
                      /> */}

                      <Image
                   src={imageUrl + "grin 5.webp"}
                  className="responsive-img grincare-problem-img1 grincareThreeByTwoImg"
                  alt="Grincare oral care product design"
                  width={1500}
                  height={1000}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                    </div>
                    <div className="col-md-5 col-lg-5">
                      {/* <img
                        src={imageUrl + "grin 2.webp"}
                        alt=""
                        className="img-fluid grincare-problem-img2 mb-lg-3 mb-md-3"
                      /> */}
                       <Image
                  src={imageUrl + "grin 2.webp"}
                  className="responsive-img grincare-problem-img2 mb-lg-3 mb-md-3 grincareThreeByTwoImgDiff"
                  alt="Grincare oral care product showcase"
                  width={1600}
                  height={842}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                      {/* <img
                        src={imageUrl + "grin 1.webp"}
                        alt=""
                        className="img-fluid grincare-problem-img2"
                      /> */}

                         <Image
                  src={imageUrl + "grin 1.webp"}
                  className="responsive-img grincare-problem-img2 grincareThreeByTwoImgDiff" 
                  alt="Grincare oral care brand visual"
                  width={1600}
                  height={842}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row grincare-wireframe" id="grincare-wireframe">
                <div>
                  <h2 className="grincare-problem-statement-h3">
                    Navigation designed for users
                  </h2>
                  <p className="grincare-problem-para">
                    Creating our wireframes helps guide our interface design to
                    ensure smooth and intuitive navigation. Spending time on
                    this process allows us to focus on the effectiveness of our
                    text and our structure, without worrying about the details
                    of the application design.
                  </p>
                  {/* <img
                    // src={imageUrl+"grin ui.webps"}
                    src="https://dndesigns.co.in/uploads/pages/grin ui.webp"
                    alt=""
                    className="img-fluid grincare-packaging-design-img"
                  /> */}
                  
                         <Image
                  src="https://dndesigns.co.in/uploads/pages/grin ui.webp"
                  className="responsive-img grincare-packaging-design-img grincareThreeByTwoImgDiffVery"
                  alt="Grincare website wireframe design"
                  width={1600}
                  height={1921}
                  sizes="(max-width:767px) 100vw, 50vw"
                />

                </div>
              </div>

              <div
                className="row grincare-new-identity"
                id="grincare-new-identity"
              >
                <div>
                  <h2 className="grincare-problem-statement-h3">
                    A New Identity
                  </h2>
                  <p className="grincare-problem-para">
                    We’ve kept Grincare’s iconic logo and colors, adjusting them
                    for better contrast. We’ve created unique tones and vibe to
                    reinforce our visual identity. Finally, by using informal
                    address, we aim to establish a close relationship with our
                    users.
                  </p>
                  <div className="row grincare-problem-img">
                    <div className="col-md-5 col-lg-5">
                      {/* <img
                        src={imageUrl + "grin care logo.webp"}
                        alt=""
                        className="img-fluid grincare-problem-img1 mb-3 mb-lg-0 mb-md-0"
                      /> */}

                  <Image
                  src={imageUrl + "grin care logo.webp"}
                  className="responsive-img grincare-problem-img1 mb-3 mb-lg-0 mb-md-0 new-identity-img"
                  alt="Grincare logo and visual identity"
                  width={1232}
                  height={1048}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                    </div>
                    <div className="col-md-7 col-lg-7">
                      {/* <img
                        src={imageUrl + "Frame-427324120.webp"}
                        alt=""
                        className="img-fluid grincare-problem-img1"
                      /> */}
                       <Image
                  src={imageUrl + "Frame-427324120.webp"}
                  className="responsive-img grincare-problem-img1 new-identity-img-2"
                  alt="Grincare visual identity design"
                  width={1600}
                  height={915}
                  sizes="(max-width:767px) 100vw, 100vw"
                />

                    </div>
                  </div>
                  <div className="row px-2 py-2">
                    {/* <img
                      src={imageUrl + "Group-427321841-2048x807.webp"}
                      alt=""
                      className="img-fluid grincare-problem-img1 mb-3"
                    /> */}

                      <Image
                  src={imageUrl + "Group-427321841-2048x807.webp"}
                  className="responsive-img grincare-problem-img1 mb-3 new-identity-img-3"
                  alt="Grincare brand identity design"
                  width={2048}
                  height={807}
                  sizes="(max-width:767px) 100vw, 100vw"
                />
                    {/* <img
                      src={imageUrl + "Group-427321842-2048x807.webp"}
                      alt=""
                      className="img-fluid grincare-problem-img1"
                    /> */}

                       <Image
                   src={imageUrl + "Group-427321842-2048x807.webp"}
                  className="responsive-img grincare-problem-img1 new-identity-img-3"
                  alt="Grincare brand identity visual system"
                  width={2048}
                  height={807}
                  sizes="(max-width:767px) 100vw, 100vw"
                />
                  </div>
                </div>
              </div>

              <div
                className="row grincare-website-design"
                id="grincare-website-design"
              >
                <div>
                  <h2 className="grincare-problem-statement-h3">
                    Website Design
                  </h2>
                  <p className="grincare-problem-para">
                    Experience premium oral care with GrinCare’s expertly
                    crafted solutions for a healthier, brighter smile. Our
                    thoughtfully designed products blend innovation with
                    effectiveness, ensuring the best for your dental wellness.
                    Explore their range and elevate your daily oral care routine
                    with GrinCare.
                  </p>
                  {/* <img
                    src={imageUrl + "grin ux.webp"}
                    alt=""
                    className="img-fluid grincare-packaging-design-img"
                  /> */}

                      <Image
                  src={imageUrl + "grin ux.webp"}
                  className="responsive-img grincare-packaging-design-img grincare-packaging-design-img-long"
                  alt="Grincare website UI UX design"
                  width={1600}
                  height={1920}
                  sizes="(max-width:767px) 100vw, 50vw"
                />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid p-0">
        {/* <img
          src={imageUrl + "grin 3.webp"}
          alt=""
          className="img-fluid w-100"
        /> */}

           <Image
                  src={imageUrl + "grin 3.webp"}
                  className="responsive-img w-100 grincare-packaging-design-img-full"
                  alt="Grincare website design showcase"
                  width={1600}
                  height={625}
                  sizes="(max-width:767px) 100vw, 100vw"
                />
        {/* <img
          src={imageUrl + "grin 6.webp"}
          alt=""
          className="img-fluid w-100"
        /> */}

        
           <Image
                 src={imageUrl + "grin 6.webp"}
                  className="responsive-img w-100 grincare-packaging-design-img-full"
                  alt="Grincare oral care website design"
                  width={1600}
                  height={625}
                  sizes="(max-width:767px) 100vw, 100vw"
                />
        {/* <img
          src={imageUrl + "grin 7.webp"}
          alt=""
          className="img-fluid w-100"
        /> */}
              <Image
                 src={imageUrl + "grin 7.webp"}
                  className="responsive-img w-100 grincare-packaging-design-img-full"
                  alt="Grincare responsive website design"
                  width={1600}
                  height={625}
                  sizes="(max-width:767px) 100vw, 100vw"
                />

        <video
          src="https://dndesigns.co.in/uploads/videos/Grincare.mp4"
          width="100%"
          autoPlay
          muted
          playsInline
          className="nectarpurecasestudy-video grincare-packaging-design-img-full"
        />
        {/* <img
          src="https://dndesigns.co.in/uploads/videos/grin 4.webp"
          alt=""
          className="img-fluid w-100"
        /> */}

        <Image
                  src="https://dndesigns.co.in/uploads/videos/grin 4.webp"
                  className="responsive-img w-100 grincare-packaging-design-img-full"
                  alt="Grincare website design visual"
                  width={1600}
                  height={625}
                  sizes="(max-width:767px) 100vw, 100vw"
                />
      </div>
    </div>
  );
}

export default page;