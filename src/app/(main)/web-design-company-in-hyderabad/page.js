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

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import BookDirectCTABtn from '@/Components/BookDirectCTABtn/BookDirectCTABtn';



// meta data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("web-design-company-in-hyderabad", null, false);
  } catch (error) {
    console.log("Web Design Company in Hyderabad", error);
    return {
      title: "Web Design",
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
      pageData = await getPageById("web-design-company-in-hyderabad", null, true);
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
  const title = "Web Design Company in Hyderabad: Turning Visitors into Customers";
  const description =
    "As a web design company, we build sharp-looking, fast, search-friendly, mobile-ready websites that help your Hyderabad business grow online.";


    // form section content
      const FormHead = "Turn Your Website into a Business Asset";
      const FormPara =
        "Your website should do more than introduce your business. It should show customers what you offer, why you're different and what to do next. As a web design company in Hyderabad, DN Designs brings strategy, design and functionality together to build new websites and improve existing ones, helping you engage more visitors and generate more enquiries. ";
    
      // faqs content
      const leftFaqs = [
        {
          question:
            "What should businesses consider when building a website for the Hyderabad market?",
          answer:
            (<>As a web design company in Hyderabad, we recommend starting with your customers. Your website should load quickly on mobiles, explain your services clearly and make it easy to call, WhatsApp or enquire. Local SEO, relevant language options and UPI payments for online stores can also help you reach and convert more local buyers. </>),
        },
        {
          question: "Why choose a web design company in Hyderabad over a freelance website designer in Hyderabad?",
          answer:
            (<>A <Link href="/web-design" className="inter-linking-link">web design company</Link> has a team of strategists, designers, developers and testers, so your project keeps moving even when one person is unavailable. You also get structured quality checks, post-launch support and services such as SEO and digital marketing as your business grows. A freelancer can suit a small, simple project, but a company is usually the better choice for larger or long-term needs.</>),
        },
        {
          question: "How do I choose the best web designing company in Hyderabad?",
          answer:
            "Review their portfolio, client reviews and case studies, and check that they cover design, development, SEO and post-launch support. Compare quotes for what's included, not just the price. DN Designs is happy to walk you through our work and process so you can decide if we're the best website designing company in Hyderabad for you.",
        },
        {
          question: "Why should I choose DN Designs as the web designing company in Hyderabad?",
          answer:
            "DN Designs is one of the best web design companies for businesses in Hyderabad, bringing strategy, design and development together to build websites around your goals. With post-launch support and digital marketing from the same team, your website keeps working for your business after it goes live.",
        },
        {
          question: "What web design services in Hyderabad do you offer?",
          answer:
            (<>We offer new website design, website redesign, e-commerce website development, CMS website development and SEO services. As a web design company in Hyderabad, we also provide post-launch maintenance and digital marketing support to help your website stay up to date and reach more customers. </>),
        },
         {
          question:
            "Can you develop an e-commerce website for my business?",
          answer:
            (<>Yes. We can develop e-commerce websites with product listings, shopping cart functionality, payment integrations and other features that make browsing and purchasing easier for customers.</>),
        },
         {
          question:
            "What affects the cost of website design and development in Hyderabad?",
          answer:
            (<>The cost mainly depends on the website type, number of pages, level of custom design, and required features, such as e-commerce, payment gateways, or CRM integration. Content creation, SEO, hosting and ongoing maintenance can also affect the price. Share your requirements with us for a quote suited to your project. </>),
        },
      ];

      const rightFaqs = [
          {
            question: "Can you customise website features to suit my business requirements?",
            answer:
              "Yes. Our expert website designers in Hyderabad can customise website functionality based on how your business operates and what your customers need. This may include specific integrations, enquiry forms, booking systems or other features relevant to your website.",
          },
          {
            question: "Can I update my website content without technical assistance?",
            answer:
              "Yes. A CMS-based website allows your team to edit text, upload images, publish blogs and update product information through an administrative dashboard.",
          },
          {
            question: "How do you ensure a website works across different devices and browsers?",
            answer:
              (<>We use responsive design so layouts adjust to mobiles, tablets and desktops. Before launch, we test pages, navigation, forms and key features across popular browsers and screen sizes, then fix any display or functionality issues we find. </>),
          },
          {
            question: "Can you redesign our existing website?",
            answer:
              (<>Yes. As website designers in Hyderabad, we can refresh your website's design, navigation, page structure and functionality to suit your current branding and business needs.</>),
          },
          {
            question: "Is DN Designs located in Hyderabad?",
            answer:
              (<>No, <Link className="inter-linking-link" href="/">DN Designs is based in Noida</Link>. We provide web design services in Hyderabad remotely, handling project discussions, design reviews and post-launch support online, so you can work with our team from wherever you are.</>),
          },
           {
          question:
            "How long does it take to design and develop a website?",
          answer:
            (<>The timeline depends on the number of pages, design complexity, features and how quickly content and approvals are shared. We confirm an estimated schedule after understanding your project requirements.</>),
        },
         {
          question:
            "How do I get started?",
          answer:
            (<>Getting started is simple. <Link href="/contact-us" className="inter-linking-link">Contact DN Designs</Link> with a few details about your business, what you want your website to achieve and the features you need. We'll discuss your requirements and share a proposed approach, timeline and quote. </>),
        },
        ];


  // services swipper slides data
  const brandingSlides = [
  {
    id: 1,
    title: (
      <>
        New Website Design
      </>
    ),
    description: "Custom website designs that reflect your brand and attract customers.",
    image:
      "https://dndesigns.co.in/uploads/pages/New-Website-Design-new-website-design.jpg",
    alt: "Custom website design services for Hyderabad businesses",
    theme: "dark",
  },

  {
    id: 2,
    title: (
      <>
        Website Redesign
      </>
    ),
    description: "Refresh your outdated website for easier navigation and better engagement.",
    image:
      "https://dndesigns.co.in/uploads/pages/website-design-hyderabad-Website-Redesign.jpg",
    alt: "Website redesign services for Hyderabad businesses",
    theme: "light",
  },

  {
    id: 3,
    title: (
      <>
        E-commerce Website Development
      </>
    ),
    description: "Online stores with easy product browsing and secure, simple checkout.",
    image:
      "https://dndesigns.co.in/uploads/pages/E-commerce-Website-Development.jpg",
    alt: "E-commerce website development for online businesses",
    theme: "dark",
  },

  {
    id: 4,
    title: (
      <>
        CMS Website Development
      </>
    ),
    description: "Easily update text, images and pages yourself, without any coding.",
    image:
      "https://dndesigns.co.in/uploads/pages/hyderabad-CMS-Website-Development.jpg",
    alt: "CMS website development and content management solutions",
    theme: "light",
  },

  {
    id: 5,
    title: (
      <>
        SEO Services
      </>
    ),
    description: "Improve search visibility and attract more relevant visitors and enquiries.",
    image:
      "https://dndesigns.co.in/uploads/pages/hyderbad-SEO-Services.jpg",
    alt: "SEO services to improve website visibility in search results",
    theme: "dark",
  },

  // {
  //   id: 6,
  //   title: "Fashion, Lifestyle and Clothing",
  //   description: "Styling that reflects the brand's personality.",
  //   image:
  //     "https://dndesigns.co.in/uploads/pages/packging-gurgoan-6-Fashion-Lifestyle-and-Clothing.webp",
  //   alt: "Fashion, lifestyle and clothing packaging design",
  //   theme: "light",
  // },

  // {
  //   id: 7,
  //   title: "Electronics & Consumer Durables",
  //   description: "A clear hierarchy that presents features and product information.",
  //   image:
  //     "https://dndesigns.co.in/uploads/pages/packging-gurgoan-7-Electronics-and-Consumer-Durables.webp",
  //   alt: "Electronics and consumer durables packaging design",
  //   theme: "dark",
  // },

];

      
    

      
    return (
        <div>

          {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "web-design-company-in-hyderabad"}`}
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
            
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <img src="https://dndesigns.co.in/uploads/pages/Lets-Supp-website-design-in-hrdreabad.webp" className="img-fluid" alt="Let's Supp website design by DN Designs"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Let’s Supp</h3>
                    </div>
                  </div>
                  <p>
                    Nutraceutical Brand. We designed a clean, easy-to-navigate e-commerce website that reflects the brand’s calm identity. It makes wellness shopping simple and turns supplements into part of a daily ritual.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <img src="https://dndesigns.co.in/uploads/pages/Doodh-Soda-website-design-in-hrdreabad.webp" className="img-fluid" alt="Doodh Soda website design by DN Designs"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Doodh Soda</h3>
                    </div>
                  </div>

                  <p>
                    Milk-Based Soda Brand. We designed a bold, playful e-commerce website that captures the brand’s mischievous personality, making flavour discovery fun and turning first-time curiosity into a fresh craving.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img
                  src="https://dndesigns.co.in/uploads/pages/Rosnax-website-design-in-hrdreabad.webp"
                  className="img-fluid"
                 alt="Rosnax website design by DN Designs"/>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Rosnax</h3>
                    </div>
                  </div>

                  <p>
                    Makhana Snack Brand. We designed a vibrant, easy-to-explore website that showcases the brand’s bold flavours and Bihar roots. It makes healthy snacking feel exciting and discovery delightfully simple.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row port-row">
            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                {/* <video
                  src="https://dndesigns.co.in/uploads/videos/fmcgatoneamvideo.mp4"
                  width="100%"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className=""
                /> */}
                <img
                  src="https://dndesigns.co.in/uploads/pages/Brrat-website-design-in-hrdreabad.webp"
                  className="img-fluid"
                 alt="Brrat website design by DN Designs"/>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>Brrat</h3>
                    </div>
                  </div>

                  <p>
                 Energy Drink Brand. We designed a bold, high-energy website that carries the brand’s rebellious attitude online. It turns chaos, flavour and function into an experience built for those who never log off.
                  </p>
                </div>
              </div>
            </div>


            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
              <div className="port-div">
                <img src="https://dndesigns.co.in/uploads/pages/The-Perfect-Essentials-website-design-in-hrdreabad.webp" className="img-fluid" alt="The Perfect Essentials website design by DN Designs"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>The Perfect Essentials</h3>
                    </div>
                  </div>

                  <p>
                   Skincare & Personal Care Brand. We designed a clean, elegant e-commerce website that reflects the brand’s thoughtful approach. It makes product discovery effortless and helps everyday skincare feel simple and inviting.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
              <div className="port-div">
                <img src="https://dndesigns.co.in/uploads/pages/Sisters-website-design-in-hrdreabad.webp" className="img-fluid" alt="3Sisters website design by DN Designs"></img>
                <div className="port-content">
                  <div className="potfolio-div-btns">
                    <div className="port-div-headg">
                      <h3>3Sisters</h3>
                    </div>
                  </div>

                  <p>
                    Non-Alcoholic Beverage Brand. We designed a vibrant, easy-to-shop e-commerce website that reflects the brand’s fun-loving spirit. It brings a wide drinks range together, making it simple to find a sip for every mood.
                  </p>
                </div>
              </div>
            </div>
          </div>

           <div className="row port-row">
                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                        <img src="https://dndesigns.co.in/uploads/pages/Natures-Balance-website-design-in-hrdreabad.webp" className="img-fluid" alt="Nature's Balance website design by DN Designs"></img>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Nature’s Balance</h3>
                          </div>
                        </div>
      
                        <p>
                        Fresh Beverage Brand. We created an e-commerce website for Nature’s Balance, with dedicated collections and product pages that make its wide range of fresh beverages easy to browse and shop. 
                        </p>
                      </div>
                    </div>
                  </div>

              
                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div ">
                    <div className="port-div">
                      <img src="https://dndesigns.co.in/uploads/pages/Been-Green-website-design-in-hrdreabad.webp" className="img-fluid" alt="Been Green website design by DN Designs"/>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Been Green</h3>
                          </div>
                        </div>
      
                        <p>
                        Functional Green Coffee Brand. We designed a warm, nature-inspired e-commerce website with a premium yet approachable feel. It helps visitors explore each flavour easily and find a cup that suits their routine. 
                        </p>
                      </div>
                    </div>
                  </div>


                  <div className="col-12 col-md-12 col-lg-4 px-2 port-main-div">
                    <div className="port-div">
                      
            {/* <video src="https://dndesigns.co.in/uploads/videos/doodhsodavideoforindustrypageswjendewjdb.mp4" playsInline autoPlay muted loop className="img-fluid"></video> */}
            <img src="https://dndesigns.co.in/uploads/pages/Fluke-Energy-website-design-in-hrdreabad.webp" className="img-fluid" alt="Fluke Energy website design by DN Designs"/>
                      <div className="port-content">
                        <div className="potfolio-div-btns">
                          <div className="port-div-headg">
                            <h3>Fluke Energy</h3>
                          </div>
                        </div>
      
                        <p>
                          Functional Energy Drink Brand. We designed a fresh, dynamic website that reflects the brand’s charged-up, focused spirit. It connects flavour, focus and everyday momentum in one smooth browsing experience. 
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
                     Your Website Could Be {" "}
                     <span className="like-what-you-see-section-heading-span">
                       {" "}
                       Our Next Favourite
                     </span>
                   </h2>
                   <Link href="/contact-us">
                     <span className="like-what-you-see-section-button">
                       Start Your Project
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
      <section className='why-you-should-work-section'>
        <div className='container'>
            <h2 className='why-you-should-work-section-head'>Web Designing Company in <span className='why-you-should-work-section-head-span'>Hyderabad for Diverse Businesses </span></h2>
            <div className='row'>

                <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
                    <div className='why-you-should-work-section-col'>
                        <img src="https://dndesigns.co.in/uploads/avatars/Web-Designing-Company-in-Hyderabad-for-Diverse-Businesses.jpg" className='why-you-should-work-section-img img-fluid' alt="Web design services for businesses across different industries in Hyderabad"></img>
                    </div>
                </div>

                <div className='col-12 col-sm-12 col-md-12 col-lg-6 mt-4'>
                    <div className="why-you-should-work-section-col">
                        <p className='why-you-should-work-section-para'>From IT and technology firms around HITEC City and Gachibowli to pharmaceutical, FMCG, food, jewellery and other retail brands across the city, Hyderabad's businesses serve very different audiences. </p>
                        <p className='why-you-should-work-section-para'>Their websites need to reflect these differences through relevant service information, product catalogues, e-commerce features, project galleries, menus and clear enquiry options. As a website design company in Hyderabad, we plan each website around its industry, target audience and business requirements, ensuring the content and functionality serve a clear purpose.</p>
                    </div>
                </div>
            </div>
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
                <img src="https://dndesigns.co.in/uploads/pages/Creating-Better-Website-Experiences-for-Your-Customers.jpg" className='img-fluid' alt="Creating better website experiences through user-focused web design"></img>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
              <div className='how-we-approach-section-col-content'>
                
                <h2 className='how-we-approach-section-col-head'>Creating Better Website Experiences</h2>
                <p className='how-we-approach-section-col-para'>A confusing website can cost you enquiries. A well-designed one makes it easy for visitors to understand who you are, find what they need and take action. That is the kind of website we build. These are the elements we focus on: </p>
                <ul className='how-we-approach-section-col-list'>
                  <li className='how-we-approach-section-col-list-item'><b>Visual Consistency:</b> Consistent typography, colours and imagery make your brand recognisable.</li>

                  <li className='how-we-approach-section-col-list-item'><b>Easy Navigation:</b> Logical menus and page structures help visitors find information quickly.</li>

                  <li className='how-we-approach-section-col-list-item'><b>Content Hierarchy:</b> Clear headings and concise copy make products and services easier to understand.</li>

                  <li className='how-we-approach-section-col-list-item'><b>Action-Oriented CTAs:</b> Well-placed prompts guide visitors towards enquiries, bookings or purchases.</li>

                   {/* <li className='how-we-approach-section-col-list-item'>What texture, finish and feel suit the look the brand wants?</li>
                    <li className='how-we-approach-section-col-list-item'>Does the label design leave clear space for mandatory information?</li>
                     <li className='how-we-approach-section-col-list-item'>Will the pack stand out on the shelf and work in everyday use?</li> */}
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
                
                <h2 className='how-we-approach-section-col-head'>Strong Technical Foundation </h2>
                <p className='how-we-approach-section-col-para'>A website also needs a strong technical foundation so it is easy to find, loads quickly and protects visitors' data. Here is what our web designers in Hyderabad focus on during development: </p>
                <ul className='how-we-approach-section-col-list'>
                  <li className='how-we-approach-section-col-list-item'><b>Technical SEO:</b> Search-friendly URLs, metadata and logical page structures help search engines understand your website's content. </li>
                  <li className='how-we-approach-section-col-list-item'><b>Loading Performance:</b> Optimised images, clean code and efficient hosting help pages load faster. </li>

                  <li className='how-we-approach-section-col-list-item'><b>Website Security:</b> Security measures, regular updates and reliable backups help protect website data.</li>

                  <li className='how-we-approach-section-col-list-item'><b>Responsive Development:</b> Layouts that adapt to mobile phones, tablets and desktops keep the experience consistent across devices. </li>
                   <li className='how-we-approach-section-col-list-item'><b>Scalability:</b> A well-planned website structure makes it easier to add pages, integrations and features as your business grows. </li>
                  
                </ul>

                {/* <img src="https://dndesigns.co.in/uploads/pages/packgingdesignagecyswipperladder.png" className='img-fluid how-we-approach-section-ladder-image'></img> */}
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2'>
              <div className='how-we-approach-section-col'>
                <img src="https://dndesigns.co.in/uploads/pages/Built-on-a-Strong-Technical-Foundation.jpg" className='img-fluid' alt="Website development built on a strong technical foundation"></img>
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
                    <h2 className='our-packging-design-servics-section-head-row-head'>Web Design Services  <span className='our-packging-design-servics-section-head-row-head-span'>in Hyderabad </span></h2>
                </div>
                <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                    <p className='our-packging-design-servics-section-head-row-para'>Whether you're launching your first website or improving an existing one, our web designing services in Hyderabad can help you turn visitors into enquiries and customers.</p>
                    {/* <p className='our-packging-design-servics-section-head-row-para'>Our services include: </p> */}
                </div>
            </div>

            {/* <PackagingDesignSwipper/> */}
             <CityBrandingPagesSwipper slides={brandingSlides} />
             
        </div>
      </section>

      {/* book a call with founder */}
       {/* <BookDirectCallCTA/> */}


       {/* Like what you see? Let’s design packaging that gets your product picked. */}
             {/* <section className="like-what-you-see-section">
               <div className="container">
                 <div className="like-what-you-see-section-container">
                   <h2 className="like-what-you-see-section-heading">
                     Your Website Could Be {" "}
                     <span className="like-what-you-see-section-heading-span">
                       {" "}
                       Our Next Favourite
                     </span>
                   </h2>
                   <Link href="/contact-us">
                     <span className="like-what-you-see-section-button">
                       Start Your Project
                       <FontAwesomeIcon
                         icon={faArrowRight}
                         className="fontAwesomeIcon-right-arrow"
                       />{" "}
                     </span>
                   </Link>
                 </div>
               </div>
             </section> */}



       {/* Packaging Design for Indian & International Consumers */}
       {/* <section className='packaging-design-india-consumers-section'>
        <div className='container-fl'>
          <div className='row g-0'>

            <div className='col-12 cl-sm-12 col-md-12 col-lg-6'>
              <div className='packaging-design-india-consumers-section-col'>
                   <img src="https://dndesigns.co.in/uploads/pages/hyderbad-From-Research-to-Website-Launch.jpg" className='packaging-design-india-consumers-section-col-img img-fluid' alt="Packaging design for retail shelves, digital platforms and events"></img>
              </div>
            </div>

            <div className='col-12 cl-sm-12 col-md-12 col-lg-6 packaging-design-india-consumers-section-row'>
              <div className='packaging-design-india-consumers-section-col'>
                <h2 className='packaging-design-india-consumers-section-col-head'>From Research to <span className='packaging-design-india-consumers-section-col-head-span'> Website Launch </span></h2>
                <p className='packaging-design-india-consumers-section-col-para'>Every successful website starts with a clear plan. As a website design company in Hyderabad, we take your project from initial research through design, development and testing, keeping it aligned with your brand and business goals. Our process includes:</p>

                  <p className='packaging-design-india-consumers-section-col-para'><b>Research & Discovery <FontAwesomeIcon
                              icon={faArrowRight}
                            
                            /> 
                    {" "} Website Architecture <FontAwesomeIcon
                                         icon={faArrowRight}
                                        //  className="fontAwesomeIcon-right-arrow"
                                       />
                  {" "}  UI/UX Design <FontAwesomeIcon
                                   icon={faArrowRight}
                                  //  className="fontAwesomeIcon-right-arrow"
                                 />
                  {" "}  Content Integration <FontAwesomeIcon
                                 icon={faArrowRight}
                                //  className="fontAwesomeIcon-right-arrow"
                               />
                  {" "}   Development <FontAwesomeIcon
                                 icon={faArrowRight}
                                //  className="fontAwesomeIcon-right-arrow"
                               />
                    {" "}Testing <FontAwesomeIcon
                                icon={faArrowRight}
                                // className="fontAwesomeIcon-right-arrow"
                              />
                   {" "}  Website Launch</b></p>
              </div>
            </div>

          </div>
        </div>
       </section> */}


        {/* Key Elements of Effective Packaging Design */}
        <section className='key-elements-effective-section'>
        <div className='container'>
          <div className='key-elements-effective-section-container'>
            <h2 className='key-elements-effective-section-container-heading'>From Research to Website Launch</h2>
            <p className='key-elements-effective-section-container-para'>Every successful website starts with a clear plan. As a website design company in Hyderabad, we take your project from initial research through design, development and testing, keeping it aligned with your brand and business goals. Our process includes:</p>
            <div className='key-elements-effective-section-span-div'>
              <span className='key-elements-effective-section-span'>Research & Discovery </span>
              <span className='key-elements-effective-section-span'>Website Architecture</span>
              <span className='key-elements-effective-section-span'>UI/UX Design</span>
              <span className='key-elements-effective-section-span'>Content Integration </span>
              <span className='key-elements-effective-section-span'> Development</span>
              <span className='key-elements-effective-section-span'>Testing</span>
              <span className='key-elements-effective-section-span'>Website Launch</span>
              {/* <span className='key-elements-effective-section-span'>Animation</span> */}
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
                  Support That Continues <span className='packaging-design-across-section-head-span'>After Launch </span>
                </h2>
                <p className='packaging-design-across-section-para'>Launching your website is only the start. To keep it secure, accurate and dependable, <Link className="inter-linking-link" href="/">DN Designs</Link> offers post-launch support that covers technical troubleshooting, content updates, software maintenance, backups and performance checks. As your needs change, we can also add agreed feature improvements.</p>

                <p className='packaging-design-across-section-para'>Our standard maintenance period generally runs for three to six months, with longer arrangements available depending on project scope and agreed terms. Your team can count on reliable technical support while the new website finds its footing. </p>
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
                <img src="https://dndesigns.co.in/uploads/pages/hyderbadad-Support-That-Continues-After-Launch.jpg" className='img-fluid' alt="Ongoing website maintenance and post-launch support"></img>
              </div>
            </div>

          </div>
        </div>
      </section>


       {/* IndustriesSectionNewLayout */}  
       <section className="IndustriesSectionNewLayout">     
              <IndustriesSectionNewLayout/>
              </section>


         {/* Packaging Design Across Industries */}
      <section className='packaging-design-across-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-2 order-lg-1'>
              <div className='image-col'>
                <img src="https://dndesigns.co.in/uploads/pages/hyderbad-Grow-Your-Business-Beyond-Launch.jpg" className='img-fluid' alt="Ongoing website support to help Hyderabad businesses grow online"></img>
              </div>
            </div>

            <div className='col-12 col-sm-12 col-md-12 col-lg-6 order-1 order-lg-2'>
              <div className='packaging-design-across-section-col'>
                <h2 className='packaging-design-across-section-head'>
                  Grow Your Business <span className='packaging-design-across-section-head-span'>Beyond Launch</span>
                </h2>
                <p className='packaging-design-across-section-para'>A new website needs the right audience to deliver results. We help you build visibility, engage potential customers and generate enquiries through: </p>

                <p className='packaging-design-across-section-para'><b>Ongoing SEO Services:</b> Build search visibility with regular content and optimisation.
</p>

     <p className='packaging-design-across-section-para'><b>Digital Marketing:
</b> Reach the right audience across online channels.
</p>
<p className='packaging-design-across-section-para'><b>Social Media Marketing:
</b> Build brand awareness with content people engage with.
</p>

<p className='packaging-design-across-section-para'><b>Paid Ads:
</b> Drive targeted traffic and enquiries through focused campaigns.
</p>
<p className='packaging-design-across-section-para'><b>Influencer Marketing:
</b> Reach new customers through creators they already follow.
</p>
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



      {/* cta */}


      <section className="book-a-direct-call-section">
              <div className='container'>
              <div className='book-a-direct-call-row'>
                  <div className='row '>
                  <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                      <div className='book-a-direct-call-col'>
                      
                          <h2 className="book-a-direct-call-col-main-head">Book a Call With <br></br>  <span className='book-a-direct-call-col-main-head-span'>Our Founders</span></h2>
                      </div>
                  </div>
                  <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                  <div className='book-a-direct-call-col'>
                      <p className='book-a-direct-call-col-para-desc'>
                          Have a website project in mind? Let's discuss your design requirements and development needs.
                      </p>
                      <div>
                      <BookDirectCTABtn/>
                      
                      </div>
                  </div>
                  </div>
      </div>
                  </div>
              </div>
           </section>

      {/* black cta*/}


       


     
            

              {/* Your Packaging Design Partner in Noida */}
              {/* <section className='your-packaging-design-noida-section'>
                <div className='container'>
                  <h2 className='your-packaging-design-noida-section-heading'>What Makes DN Designs the Right <span className='your-packaging-design-noida-section-heading-span'>Packaging Design Partner?</span></h2>

                   <div className='row'>
                  <div className='col-12 col-sm-12 col-md-12 col-lg-5 mt-4'>
                    <div className='your-packaging-design-noida-section-img-col'>
                    <img src="https://dndesigns.co.in/uploads/pages/What-Makes-DN-Designs-the-Right-Packaging-Design-Partner.webp" className='your-packaging-design-noida-section-img img-fluid' alt="DN Designs team collaborating on strategic packaging design"></img>
                    </div>
                  </div>

                  <div className='col-12 col-sm-12 col-md-12 col-lg-7 mt-4'>
                    <div  className='your-packaging-design-noida-section-ewdjhe'>
                      <div>
                      <p className='your-packaging-design-noida-section-content-col'>Finding the right packaging design company in Gurugram means working with a team that understands both the creative and practical sides of packaging. <Link href="/" className='inter-linking-link'>DN Designs</Link> brings 8+ years of experience across food and beverage, FMCG, healthcare, beauty and lifestyle, with expert designers who put strategy before visuals, so every pack has a clear idea behind it.</p>
                      <p className='your-packaging-design-noida-section-content-col'>We work collaboratively and offer unlimited revisions until the design feels right. We take a considered approach to texture, finish and feel, so premium and distinctive packs leave the right tactile impression. Whether you're launching a new product or updating an existing range, you get a dedicated partner from first concept to final artwork.</p>
                      </div>
                      <img src="https://dndesigns.co.in/uploads/pages/What-Makes-DN-Designs-the-Right-Packaging-Design-Partner-Banner.webp" className='your-packaging-design-noida-section-content-col-img img-fluid' alt="DN Designs packaging design solutions for growing businesses"></img>
                    </div>
                  </div>
                </div>
                </div>
              </section> */}


              {/* Key Elements of Effective Packaging Design */}
       {/* <section className='key-elements-effective-section'>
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
 */}

       {/* brand audit */}
       <div className="brnad-audit-swiper">
       <BrandAuditSwipperHome/>
       </div>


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
