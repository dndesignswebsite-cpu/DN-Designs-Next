export const dynamic = "force-dynamic";
export const revalidate = 60;

import React from 'react'
import "./at-one-am-case-study.css"
import MomentumSection from '@/Components/MomentumSection/MomentumSection'
import MomentumSectionPara from '@/Components/MomentumSectionPara/MomentumSectionPara'
import AtOneAmContinueSlider from '@/Components/AtOneAmContinueSlider/AtOneAmContinueSlider'
import AtOneAmCaseStudyHero from '@/Components/AtOneAmCaseStudyHero/AtOneAmCaseStudyHero'

// import Script from "next/script";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import BlockReveal from '@/Components/BlockReveal/BlockReveal';
import SkateBoardAnimationDesktop from '@/Components/SkateBoardAnimationDesktop/SkateBoardAnimationDesktop';
import Image from 'next/image';
import LazyVideo from '@/Components/LazyVideo/LazyVideo';
import AtOneAmVideoOnScroll from '@/Components/AtOneAmVideoOnScroll/AtOneAmVideoOnScroll';
import AtOneAmCanGlbSection from '@/Components/AtOneAmCanGlbSection/AtOneAmCanGlbSection';
import AtOneAmSmoothScroll from '@/Components/AtOneAmSmoothScroll/AtOneAmSmoothScroll';




// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/1am", null, false);
  } catch (error) {
    console.log("At One Am Case Study Error", error);
    return {
      title: "At One Am Case Study",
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


  // ---
      await connectDB();
      let pageData;
      try {
        pageData = await getPageById("case-studies/1am", null, true);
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
    <>
     {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/1am"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      <AtOneAmSmoothScroll/>

    <div className='at-one-am-case-study-page'>

    {/* <AtOneAm/> */}

    <AtOneAmCaseStudyHero/>
  
      <div className='container-fluid-custom'>
        <div className='banner-after-hero-div'>
          {/* <img src="https://dndesigns.co.in/uploads/pages/atoneamcasestidybannerafetrhero.jpeg" className='img-fluid banner-after-hero-img' loading="lazy" decoding="async" alt="" /> */}
          <LazyVideo src="https://dndesigns.co.in/uploads/videos/desktopnewatoneamhero=bannervideo.mp4" className="img-fluid banner-after-hero-img banner-after-hero-img-desktop" eager={true} media="(min-width: 768px)" preload="metadata" autoPlay loop muted playsInline rootMargin="600px" />

          <LazyVideo src="https://dndesigns.co.in/uploads/videos/mobilenewatoneamhero=bannervideo (1).mp4" className="img-fluid banner-after-hero-img banner-after-hero-img-mobile" eager={true} media="(max-width: 767px)" preload="metadata" autoPlay loop muted playsInline rootMargin="600px" />
        </div>
      </div>

      <div className='container-fluid-custom'>
        <div className='para-desc-para-section'>
        <MomentumSectionPara as="p" className="para-desc-para at-one-am-font at-one-am-font-desktop" >
            Coffee is the medium. The real product is momentum. 1 AM transforms an everyday beverage into a badge of ambition for people whose most productive hours begin when the rest of the world switches off.
          </MomentumSectionPara>

          <h2 className="para-desc-para at-one-am-font at-one-am-font-mobile" >
            Coffee is the medium. The real product is momentum. 1 AM transforms an everyday beverage into a badge of ambition for people whose most productive hours begin when the rest of the world switches off.
          </h2>
        </div>
      </div>

      <div className='at-one-am-logo-section'>
        <div className='container-fluid-custom container-fluid-custom-for-logo'>
          <Image src="https://dndesigns.co.in/uploads/pages/1am.webp" className="img-fluid at-one-am-logo" width={0} height={0} sizes="100vw" loading="eager" decoding="async" alt="1 AM cold coffee brand logo" priority />

         
        </div>
      </div>


       {/* it beagan section  1*/}
      <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            The Making of
            </h2>
            <p className='it-began-left-col-para-1'>A Cold Coffee 

<br></br>Brand <span className='orange-at-one-color'>1 AM.</span></p>
            <p className='it-began-left-col-para-2'>Turning an Hour Into a Brand.</p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">The night looks different  <span className='orange-at-one-color'>when you're building something.</span></p>
              <p className='it-began-right-col-para-2'>1 AM speaks to a generation that works late, thinks differently, and turns quiet hours into productive ones. We brought that attitude to life through a complete brand identity, creating the logo, visual language, can design, and website as one cohesive experience. </p>
              {/* <p className="it-began-right-col-para-3">That's who <span className='at-one-am-orange-and-neutroinc'>1AM</span> was built for.</p> */}
               <p className="it-began-right-col-para-3">The goal was simple: make the brand as memorable as its audience.</p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end */}



      {/* section 1 */}
      <section className="sticky-section-parent section-one-for-desktop" id="sticky-parent-1">
        <div className='container-fluid-custom'>

          <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-1" className="sticky-section-text at-one-am-font">FUEL YOUR</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-1" className="sticky-section-text at-one-am-font">1AM SELF</MomentumSection>
          </div>

          <div className='sticky-section-img-div'>

            {/* <img src="https://dndesigns.co.in/uploads/pages/atoneamsectionfirstimageone.jpg" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" alt="" /> */}

            <Image src="https://dndesigns.co.in/uploads/pages/atoneamsectionfirstimageone.jpg" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" 
    height={500} width={500}
     alt="1 AM cold coffee brand identity and packaging" />



            <div className='sticky-section-img-right'>
            <Image src="https://dndesigns.co.in/uploads/pages/atoneamsectionfirstimagetwo.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee branding and visual identity" />
              <p className="one-am-para-text-right">
      <BlockReveal>
        1AM stands for momentum, not moderation
      </BlockReveal>
    </p>
            </div>
          </div>

          <div className='sticky-section-img-div-two'>
        
            <Image src="https://dndesigns.co.in/uploads/pages/stillbrewingwefjdb14.jpg.jpeg" className="img-fluid sticky-section-img-right" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold brew coffee branding and packaging" />
           
            
            {/* <img src="https://dndesigns.co.in/uploads/pages/10.webp" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" alt="" /> */}
            <LazyVideo src="https://dndesigns.co.in/uploads/videos/compressedtinywow_atoneamsectionfirstimagefourvideoFirst (1)_91623144.mp4" className="at-one-am-video-after-banner" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
          </div>

          <div className='sticky-section-img-div-three'>
          <div className='for-text'>
            <Image src="https://dndesigns.co.in/uploads/videos/atoneamsectionfirstimagesixdj.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand visual identity" />
          <p className="one-am-para-text-left">
      <BlockReveal>
        1AM keeps its coffee fam coming back every day.
      </BlockReveal>
    </p>
             </div>

            <Image src="https://dndesigns.co.in/uploads/pages/newimagejwebdfnvvvvvv.jpg.jpeg" className="img-fluid sticky-section-img-left" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee packaging and brand experience" />
          </div>

        </div>
      </section>

      {/* section 1 for mobil */}
      {/* <section className="container-fluid-custom at-one-section-one-mobile">
        <div className='img-one-div-1'>
        <MomentumSection triggerSelector="#sticky-parent-1" className="sticky-section-text at-one-am-font">FUEL YOUR</MomentumSection>
         <img src="https://dndesigns.co.in/uploads/pages/atoneamsectionfirstimageone.jpg" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" alt="" />
        </div>


         <div className='img-one-div-2'>
         <MomentumSection triggerSelector="#sticky-parent-1" className="sticky-section-text at-one-am-font">1AM SELF</MomentumSection>
         <div className='sticky-section-img-right'>
            <img src="https://dndesigns.co.in/uploads/pages/atoneamsectionfirstimagetwo.jpg" className='img-fluid ' loading="lazy" decoding="async" alt="" />
              <p className="one-am-para-text-right">
      <BlockReveal>
        1AM stands for momentum, not moderation
      </BlockReveal>
    </p>
            </div>
        </div>


        <div className="img-one-div-3">
           <img src="https://dndesigns.co.in/uploads/pages/stillbrewingwefjdb14.jpg.jpeg" className='img-fluid sticky-section-img-right' loading="lazy" decoding="async" alt="" />

           <video preload="none" src="https://dndesigns.co.in/uploads/videos/atoneamsectionfirstimagefourvideoFirst.mp4" autoPlay muted loop className='at-one-am-video-after-banner'></video>
        </div>

        <div className='img-one-div-4'>
        <div className='img-one-div-img-6'>
            <img src="https://dndesigns.co.in/uploads/videos/atoneamsectionfirstimagesixdj.jpg" className='img-fluid ' loading="lazy" decoding="async" alt="" />
          <p className="one-am-para-text-left">
      <BlockReveal>
        1AM stands for momentum, not moderation
      </BlockReveal>
    </p>
             </div>

          <img src="https://dndesigns.co.in/uploads/pages/newimagejwebdfnvvvvvv.jpg.jpeg" className='img-fluid img-one-div-img-7' loading="lazy" decoding="async" alt="" />
        </div>

      
      </section> */}

 {/* it beagan section  2*/}
      <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            The Thought Behind
            </h2>
            <p className='it-began-left-col-para-1'><span className='orange-at-one-color'> Everything</span> We Built.<br></br> The Idea. The Insight. <br></br>The Audience. Before the Brand Came Alive.
<br></br></p>
            <p className='it-began-left-col-para-2'></p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">1 AM isn't a time on the clock. It's a state of mind.</p>
              <p className='it-began-right-col-para-2'>While other cold coffee brands leaned into familiar, functional territory, we looked at the people drinking it. The creators, founders, gamers, coders, and dreamers who don't wait for inspiration, they chase it. 1 AM is their moment: when ideas become startups, side hustles become businesses, and tomorrow becomes right now.</p>
              <p className="it-began-right-col-para-3">1 AM was never about staying awake. It was about choosing to keep going. 
 </p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end 2*/}

      
      



      {/* section 2 */}
      {/* blue background */}
      <div className='blue-background-section'></div>
     <div className='banner-image-section'>
      <div className='container-fluid-custom'>
        <div className='banner-after-hero-div'>
          <Image src="https://dndesigns.co.in/uploads/pages/revisedatoneamnsecondsectionbabnnerbbbn.jpeg" className="img-fluid banner-after-hero-img" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee packaging design showcase" />
        </div>
      </div>
      </div>


  
  <div className='negative-margin-text'>
    <div className='container-fluid-custom'>
        <div className='para-desc-para-section'>
        {/* <MomentumSectionPara as="p" className="para-desc-para at-one-am-font" >
            The 1AM mark had to read like a timestamp and a statement. Built around a clock-cue wordmark, a colour system loud enough to stop a scroll — then stripped to nothing but essentials.
          </MomentumSectionPara> */}

          <MomentumSectionPara as="p" className="para-desc-para at-one-am-font at-one-am-font-desktop" >
            The 1AM mark had to read like a timestamp and a statement. Built around a clock-cue wordmark, a colour system loud enough to stop a scroll — then stripped to nothing but essentials.
          </MomentumSectionPara>

          <h2 className="para-desc-para at-one-am-font at-one-am-font-mobile" >
            The 1AM mark had to read like a timestamp and a statement. Built around a clock-cue wordmark, a colour system loud enough to stop a scroll — then stripped to nothing but essentials.
          </h2>
        </div>
      </div>
      </div>






{/* it beagan section  2.2*/}
      <section className="it-began-section it-began-section-two">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            The Identity Design
            </h2>
            <p className='it-began-left-col-para-1'><span className='orange-at-one-color'>A Logo</span> With Many Layers.<br></br> One Mark. Multiple<br></br> Meanings.
<br></br></p>
            <p className='it-began-left-col-para-2'></p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">The challenge was turning an hour into an identity.</p>
              <p className='it-began-right-col-para-2'>So we let the name lead. 1 AM became a timestamp: bold, minimal, and instantly recognisable. The monochrome palette kept it clean and timeless, while the radiating strokes added energy and movement. A ticking clock, a spark of inspiration, a mind switched on. The beauty was in not choosing just one.</p>
              <p className="it-began-right-col-para-3">Because 1 AM means all of it. 
 </p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end 2.2*/}






      <section className="sticky-section-parent section-two-for-desktop blue-background" id="sticky-parent-2">
        <div className='container-fluid-custom'>

          <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-3" className="sticky-section-text at-one-am-font at-one-am-font-white">LOUD NOT MESSY</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-3" className="sticky-section-text at-one-am-font at-one-am-font-white">BUILT FOR THE GRIND</MomentumSection>
          </div>

          <div className='sticky-section-img-div'>
          <div className='sticky-section-img-left-section-2'>
            <Image src="https://dndesigns.co.in/uploads/pages/atoneamcoinimage.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand identity concept" />
               <p className="one-am-para-text-white">
      <BlockReveal>
        1 AM isn't a time on the clock. It's a state of mind.

      </BlockReveal>
    </p>
            </div>
            {/* <img src="https://dndesigns.co.in/uploads/videos/atoneamsectionfirstimagesevened.jpg" className='img-fluid sticky-section-img-right' loading="lazy" decoding="async" alt="" /> */}
            <LazyVideo src="https://dndesigns.co.in/uploads/videos/compressedtinywow_daynightgif_91623198.mp4" className="at-one-am-video-section-two-video-one" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
          </div>

          <div className='sticky-section-two-img-div-two'>
            {/* <img src="https://dndesigns.co.in/uploads/pages/10.webp" className='img-fluid sticky-section-img-right' loading="lazy" decoding="async" alt="" /> */}
            {/* <video src="https://dndesigns.co.in/uploads/videos/atoneam-watch-viedoComp 2-compressed.mp4" autoPlay muted loop className='at-one-am-section-2-video-2'></video> */}
            <div className="atoneamsectionseond-image-two">
            <Image src="https://dndesigns.co.in/uploads/videos/atoneamsectionseond-image-two.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM Cold Brewed Protein Coffee cans displayed on a store shelf" />
                  <p className="one-am-para-text-white">
      <BlockReveal>
        A Brand Identity That Owns the Shelf.
      </BlockReveal>
    </p>
    </div>

            <div className='video-in-end'>
            <LazyVideo src="https://dndesigns.co.in/uploads/videos/atoneam-watch-viedoComp 2-compressed.mp4" className="at-one-am-section-2-video-2 video-in-end-video-last" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
            </div>
            <div>
            {/* <img src="https://dndesigns.co.in/uploads/videos/atoneamsectionseond-image-two.jpg" className='img-fluid atoneamsectionseond-image-two' loading="lazy" decoding="async" alt="" />
            <div className="second-section-stack-img">
            <img src="https://dndesigns.co.in/uploads/videos/atoneamsectionseond-image-three.jpg" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" alt="" />
            </div> */}

            
            </div>
          </div>

        </div>
      </section>

      {/* section 2 for mobile */}
    



      {/* swipper continues slider */}
      <AtOneAmContinueSlider/>


      {/* alone two images after slider section 2.5 */}
      <div className='alone-two-images alone-two-images-desktop'>
      <div className='container-fluid-custom'>
      <div className="alone-two-images-after-slider-div">
      <div className='sticky-section-img-right'>
       <Image src="https://dndesigns.co.in/uploads/videos/atoneamsection2.5imageafter-slider.jpg" className="img-fluid" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand visual identity" />
             <p className="one-am-para-text-left">
      <BlockReveal>
        Every visual choice screams main character energy, period.
      </BlockReveal>
    </p>
       </div>
     
         <Image src="https://dndesigns.co.in/uploads/videos/httpsdndesigns.co.inuploadsvideosatoneamsection2.5imageafter-imagetwo.jpg" className="img-fluid sticky-section-img-left" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee packaging and brand identity" /> 
        
      </div>
      </div>
      </div>

     

      {/* it beagan section  3*/}
      <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            Can Design
            </h2>
            <p className='it-began-left-col-para-1'>Built to Command 
<br></br>Attention.
<span className='orange-at-one-color'> Shelf Impact</span></p>
            <p className='it-began-left-col-para-2'>Bold. Unmissable.</p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">We didn't design a can. We designed a mini billboard.</p>
              <p className='it-began-right-col-para-2'>The idea wasn't to make 1 AM different. It was to make it impossible to miss. We kept the cans deliberately minimal, letting bold typography and vibrant colour create the impact. The product name takes centre stage, while each flavour gets a distinct colour personality. A consistent design system ties everything together, making every can instantly recognisable as part of 1 AM.</p>

              <p className="it-began-right-col-para-3">Minimal design. Maximum shelf presence.
</p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end 3*/}


      



       {/* section 3  skate board*/}
     
      <div className='blue-background-section'></div>
     <div className='banner-image-section'>
      <div className='container-fluid-custom'>
        <div className='banner-after-hero-div'>
          <Image src="https://dndesigns.co.in/uploads/pages/atoneewghdsvhblur.jpg.jpeg" className="img-fluid banner-after-hero-img" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand character design" />
        </div>
      </div>
      </div>

  <div className='negative-margin-text'>
    <div className='container-fluid-custom'>
        <div className='para-desc-para-section'>
        <MomentumSectionPara as="p" className="para-desc-para at-one-am-font at-one-am-font-desktop" >
            Five SKUs. Zero identity compromise. A strict visual hierarchy — flavour name dominant, format and claims beneath, one colour per variant. Bold enough to own a shelf. Flexible enough to tell a story.
          </MomentumSectionPara>

          <h2 className="para-desc-para at-one-am-font at-one-am-font-mobile" >
            Five SKUs. Zero identity compromise. A strict visual hierarchy — flavour name dominant, format and claims beneath, one colour per variant. Bold enough to own a shelf. Flexible enough to tell a story.
          </h2>
        </div>
      </div>
      </div>

      <section className="sticky-section-parent skate-board-desktop" id="sticky-parent-2">
        <div className='container-fluid-custom'>

          <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-5" className="sticky-section-text at-one-am-font">DESIGNED</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-5" className="sticky-section-text at-one-am-font">FOR THE DROP</MomentumSection>
          </div>

          <div className='sticky-section-img-div'>
           <Image src="https://dndesigns.co.in/uploads/pages/glassewbdsj1-am-character-02.jpg.jpeg" className="img-fluid sticky-section-img-right" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand character illustration" />
            <Image src="https://dndesigns.co.in/uploads/videos/skatesectionimagetwoatoneam.jpg" className="img-fluid sticky-section-img-left" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM branded skateboard and coffee brand identity" />
          </div>

        <div className="skate-board-div">
  {/* <SkateboardAnimation /> */}
  <SkateBoardAnimationDesktop/>
</div>

          {/* <div className='skate-board-div'>
          <AOSProvider> <div data-aos="slide-right"
    data-aos-duration="3000"
    data-aos-once="false"
    >
            <img src="https://dndesigns.co.in/uploads/pages/ssqwsdxatoneamcasestudysaketeboard.jpg.png" className='img-fluid skate-borad-img' loading="lazy" decoding="async"></img>
            </div>
             </AOSProvider>
          </div> */}
        </div>
      </section>

     

      {/* skate board for mobile */}
      <section className='container-fluid-custom skate-board-mobile'>
        <div className='skate-board-mobile-div-one'>
          <MomentumSection triggerSelector="#sticky-parent-6" className="sticky-section-text at-one-am-font">DESIGNED</MomentumSection>
          <Image src="https://dndesigns.co.in/uploads/pages/glassewbdsj1-am-character-02.jpg.jpeg" className="img-fluid skate-board-section-mobile-img-one" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand character illustration" />
        </div>

        <div className='skate-board-mobile-div-two'>
          <MomentumSection triggerSelector="#sticky-parent-6" className="sticky-section-text at-one-am-font">FOR THE DROP</MomentumSection>
          <Image src="https://dndesigns.co.in/uploads/videos/skatesectionimagetwoatoneam.jpg" className="img-fluid skate-board-section-mobile-img-one" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM branded skateboard and coffee brand identity" />
        </div>

     <div className="skate-board-div-for-mobile">    
  {/* <SkateboardAnimation /> */}
</div>
      </section>


      <div className='blue-background-section'></div>
      <div className="at-one-am-can-glb-box-video container">
      <LazyVideo src="https://dndesigns.co.in/uploads/videos/atoneamboxfinalfinalmustfinalvideowebsitevideo(1)(1)(1).mp4" className="shot-show-reel-video" eager={false} preload="none" autoPlay  muted playsInline rootMargin="600px" />
      </div>


       {/* video on scroll box opening */}
       
       {/* <div > */}
      {/* <AtOneAmVideoOnScroll className='at-one-am-video-on-scroll'/> */}
      <AtOneAmCanGlbSection/>
      {/* </div> */}
      


       {/* glb section */}
      {/* <AtOneAmBoxBottle/> */}

      {/* section after skate board */}

      <section className='section-after-skate-and-box'>
        <div className='container-fluid-custom'>
          <div className='section-after-skate-and-box-div'>
            <div className='section-after-skate-and-box-div-child'>
            <Image src="https://dndesigns.co.in/uploads/pages/wedfeoadspagessection-after-skate-and-box-divimg-two.jpg (1).jpeg" className="img-fluid section-after-skate-and-box-div-child-img-one" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee lifestyle brand visual" />
             <LazyVideo src="https://dndesigns.co.in/uploads/videos/atoneamlogoimagevideosectionafterskate.mp4" className="section-after-skate-and-box-div-child-video-one" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
            </div>
            <div className='section-after-skate-and-box-div-child'>
              <Image src="https://dndesigns.co.in/uploads/pages/section-after-skate-and-box-divimg-one.jpg" className="img-fluid section-after-skate-and-box-div-child-img-two" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee lifestyle branding" />
            </div>  
          </div>
           <LazyVideo src="https://dndesigns.co.in/uploads/videos/trainatonevideo%20(1).mp4" className="tarinatonevideo" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
        </div>
      </section>



      {/* it beagan section  4*/}
      <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            the colour theory
            </h2>
            <p className='it-began-left-col-para-1'>COLOUR WASN'T DECORATION.<br></br>IT WAS <span className='orange-at-one-color'>THE ALARM.</span></p>
            <p className='it-began-left-col-para-2'>We didn't pick colours that looked good. <br></br> We picked colours that couldn't be ignored.</p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">Most brands chose colours. We chose weapons. <span className='orange-at-one-color'></span></p>
              <p className='it-began-right-col-para-2'>The brief was simple: win the first glance. On a crowded refrigerator shelf, looking good isn’t enough. 1 AM needed to cut through the noise, command attention, and create instant recognition. So we built a bold, high-impact colour palette designed to make the brand impossible to overlook. Each colour was chosen to create contrast, strengthen shelf presence, and give 1 AM a recognisable visual signature. 
</p>
              <p className="it-began-right-col-para-3">We didn’t just choose colours. We built a visual shortcut to the brand. </p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end 4*/}







      {/* color palete video */}
      <section className='color-palate-video-section'>
        <div className='container-fluid-custom'>
          <div className='color-palate-video-div'>
            <LazyVideo src="https://dndesigns.co.in/uploads/videos/color-palet-desktopWhatsApp Video 2026-08-20 at 17.54.41.mp4" className="color-palate-desktop-video" eager={false} media="(min-width: 768px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />

            <LazyVideo src="https://dndesigns.co.in/uploads/videos/color-palate-mobileWhatsApp Video 2026-08-20 at 17.54.40.mp4" className="color-palate-mobile-video" eager={false} media="(max-width: 767px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />
          </div>
        </div>
      </section>


     


      {/* own-the-hour-section */}
      <section className='own-the-hour-section'>
        <div className='container-fluid-custom'>
          <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-7-1" className="sticky-section-text at-one-am-font">HOME OF THE</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-7-" className="sticky-section-text at-one-am-font">CLUB</MomentumSection>
          </div>

          <div className="own-the-hour-images-div">
          <div className='own-the-hour-img-1'>
            <Image src="https://dndesigns.co.in/uploads/pages/ownthehourfirstimage.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee social media branding" />
                  <p className="one-am-para-text-left">
      <BlockReveal>
        This feed was built for the ones who never log off.
      </BlockReveal>
    </p>
    </div>
            <Image src="https://dndesigns.co.in/uploads/pages/own-thehourimg2e.jpg" className="img-fluid own-the-hour-img-2" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee digital brand experience" />
          </div>
        </div>
      </section>



     


      {/* shot show reel video section */}
      <div className="container-fluid-custom">
      <section className='shot-show-reel-section '>
        <div className='shot-show-reel-section-div'>
           <LazyVideo src="https://dndesigns.co.in/uploads/videos/1AMFIANLREASONVIDEOCOMPRESSED.mp4" className="shot-show-reel-video" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
        </div>
      </section>
      </div>




       {/* it beagan section  5 typography*/}
      {/* <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head-typography'>
            typo <br></br>graphy
            </h2>
            <p className='it-began-left-col-para-1-typography'>neutronic <br></br>
condensed </p>
            <p className='it-began-left-col-para-2-typography'>The 1AM story how a timestamp<br></br> became a cultural identity.</p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">1:AM wasn't built to compete in the cold coffee category. <span className='orange-at-one-color'>It was built to own a feeling.</span></p>
              <p className='it-began-right-col-para-2'>The feeling of being awake when everyone else has stopped. Of doing your best work after midnight. Of choosing momentum over comfort. We weren't briefed to make another beverage brand we were briefed to make cold coffee impossible to ignore, for a generation that ignores everything that doesn't earn their attention. This is that story.</p>
              <p className="it-began-right-col-para-3">That's who <span className='at-one-am-orange-and-neutroinc'>1AM</span> was built for.</p>
            </div>
          </div>

        </div>
      </div>
      </section> */}


      <section className='it-began-section'>
        <div className="container-fluid-custom">
        <div className='it-beagan-typo-graphy'>
          <h2 className='typography-head-1'>FONT palette</h2>
          <p className='typography-para-2'>DISPLAY & HEADLINE TYPEFACE</p>
          <p className='typography-para-3'>neutronic narrow &</p>
          <p className="typography-para-4">neutronic condensed</p>
          <p className='typography-para-5'>BOLD, CONDENSED AND Unapologetically URBAN</p>
           <p className='typography-para-6'>BODY & UI TYPEFACE</p>
            <p className='typography-para-7'>NEUTRONIC</p>
            <p className='typography-para-8'>THE BODY COMPANION. NEUTRONIC REGULAR KEEPS READABILITY EFFORTLESS AT SMALLER SIZES, INHERITING THE SAME DNA AS THE HEADLINE FONT FOR TOTAL VISUAL HARMONY.</p>
            <p className='typography-para-9'>abcdefghijklmnopqrstuvwxyz</p>
            <p className='typography-para-10'>abcdefghijklmnopqrstuvwxyz</p>
        </div>

        <div className='it-began-section-row'>
          <div className='it-began-section-row-col-1'>
            <p className='it-began-section-row-col-para-1'>aM</p>
            <p className='it-began-section-row-col-para-2'>neutronic narrow</p>
          </div>
          <div className='it-began-section-row-col-2'>
            <p className='it-began-section-row-col-para-3'>aM</p>
            <p className="it-began-section-row-col-para-4">neutronic condensed</p>
          </div>
        </div>
        </div>
      </section>
      {/* it beagan section end 5*/}

      {/* shot show reel image section */}

      <section className="shot-show-reel-image-section">
        <div className='container-fluid-custom'>
          <div className='shot-show-reel-image-row'>
            <div className='shot-show-reel-image-col-1'>
              <Image src="https://dndesigns.co.in/uploads/pages/shootshowreelimage-1new-2.jpg" className="img-fluid shot-show-reel-img-1" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee brand photography" />
              <LazyVideo src="https://dndesigns.co.in/uploads/videos/compressedatoneamvideog3dkjhjewdb (1).mp4" className="img-fluid shot-show-reel-img-2" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
            </div>

            <div className='shot-show-reel-image-col-2'>
              <Image src="https://dndesigns.co.in/uploads/pages/at1amshowreelimage3.jpg" className="img-fluid shot-show-reel-img-3" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee product and lifestyle photography" />
                    <p className="one-am-para-text-right">
      <BlockReveal>
       brewing dreams one can at a time.
      </BlockReveal>
    </p>
            </div>

          </div>
        </div>
      </section>


       {/* shot show reel video section */}
      {/* <section className='social-media-showcase-section'>
        <div className='container-fluid-custom'>
           <video preload="none" src="https://dndesigns.co.in/uploads/videos/socialmediashocasevideofivemb.mp4" className='social-media-showcase-video' autoPlay loop muted playsInline></video>
        </div>
      </section> */}

       <section className='social-media-showcase-section'>
        {/* <div className='container-fluid-custom'> */}
           <LazyVideo src="https://dndesigns.co.in/uploads/videos/socialmediashocasevideofivemb.mp4" className="social-media-showcase-video social-media-showcase-video-desktop" eager={false} media="(min-width: 768px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />

           <LazyVideo src="https://dndesigns.co.in/uploads/videos/socialmediashocasevideofivemb.mp4" className="social-media-showcase-video social-media-showcase-video-mobile" eager={false} media="(max-width: 767px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />
        {/* </div> */}
      </section>


{/* social-media-showcase-image-section */}
      <section clasName="social-media-showcase-image-section">
        <div className='container-fluid-custom'>
          <div className='social-media-showcase-image-div'>
            <Image src="https://dndesigns.co.in/uploads/pages/socialmediaewidtablet.jpg.jpeg" className="img-fluid social-media-showcase-image-1" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee social media design" />
            <div className='social-media-showcase-image-2'>
              <LazyVideo src="https://dndesigns.co.in/uploads/videos/compressedsocialmediaimg2ewjd (1).mp4" className="img-fluid " eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
                    <p className="one-am-para-text-right">
      <BlockReveal>
        Grab. Pop. Sip. Ahhh!
      </BlockReveal>
    </p>
              </div>
          </div>
        </div>
      </section>



      {/* it beagan section  6*/}
      <section className="it-began-section">
      <div className='container-fluid-custom'>
        <div className="row">

          <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
          <div className="it-began-left-col">
            <h2 className='it-began-left-col-head'>
            website design
            </h2>
            <p className='it-began-left-col-para-1'>Built to Keep the Energy Alive.
<br></br><span className='orange-at-one-color'>Digital Presence</span></p>
            <p className='it-began-left-col-para-2'>Bold. Playful. Full of Energy. </p>
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-12 col-lg-6">
            <div className='it-began-right-col'>
              <p className="it-began-right-col-para-1">The website couldn't be an afterthought to the can. </p>
              <p className='it-began-right-col-para-2'>We translated the visual language into a bold digital experience, pairing oversized headers with dark, moody backdrops and expressive product moments. Rather than presenting every flavour the same way, we gave each one a distinct character and narrative creating a digital shelf that feels varied yet connected through one unmistakable 1 AM design system. Motion, colour, and copy work together so it feels just as alive, loud, and unmissable as the physical one. 
</p>
              <p className="it-began-right-col-para-3">The digital shelf matches the brand’s attitude.
</p>
            </div>
          </div>

        </div>
      </div>
      </section>
      {/* it beagan section end 6*/}









      {/* website showcaase */}
      <section className='website-showcase-section'>
      <div className='container-fluid-custom'>
        <LazyVideo src="https://dndesigns.co.in/uploads/videos/websiteshowcasingvideoatoneamewhdj.mp4" className="website-showcase-video img-fluid" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
      </div>
      </section>




{/* brewed for section */}
<section className='brewed-for-section'>
  <div className='container-fluid-custom'>
    <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-9" className="sticky-section-text at-one-am-font">BREWED FOR</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-9" className="sticky-section-text at-one-am-font">THE HUSTLER</MomentumSection>
          </div>

<div>
          <div className='brewed-for-image-div'>
            <Image src="https://dndesigns.co.in/uploads/pages/brewed-for-image-1.jpg" className="img-fluid brewed-for-image-1" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee digital branding campaign" />
            <div className='brewed-for-image-2'>
            <Image src="https://dndesigns.co.in/uploads/pages/httpsdndesigns.co.inuploadspagesbr2systum.jpg" className="img-fluid " width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee digital brand experience" />
                  <p className="one-am-para-text-right">
      <BlockReveal>
        Built to Keep the Energy Alive
      </BlockReveal>
    </p>
    </div>
          </div>

           <div className='brewed-for-image-div'>
           <div className='brewed-for-image-4'>
            <Image src="https://dndesigns.co.in/uploads/pages/skipbasicimagatoneamvvvv.jpg" className="img-fluid brewed-for-image-4-img" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee digital branding visual" />
            <p className="one-am-para-text-left">
      <BlockReveal>
        The digital shelf matches the brand’s attitude. 
      </BlockReveal>
    </p>
            </div>

            <LazyVideo src="https://dndesigns.co.in/uploads/videos/ewkrhfjyug3erwpost2(1).mp4" className="img-fluid brewed-for-image-video-3" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
          </div>
          </div>
  </div>
</section>


{/* vending machine section */}

{/* vending machine div*/}
<section className='vending-machine-section'>
  <div className='container-fluid-custom'>
    <div className='vending-machine-img-div-1'>
      <Image src="https://dndesigns.co.in/uploads/pages/compressedcartenimgvendingmachineimg1.jpg.jpeg" className="vending-machine-img-1" width={0} height={0} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee vending machine branding" />
      <div className='vending-machine-img-2'>
      <Image src="https://dndesigns.co.in/uploads/pages/have1amvendingmachineimg2.jpg" className="img-fluid" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM cold coffee vending machine campaign" />
            <p className="one-am-para-text-right">
      <BlockReveal>
        
Turning an Hour Into a Brand

      </BlockReveal>
    </p>
      </div>
    </div>

    <div className='vending-machine-img-div-2'>
    <div className='vending-machine-img-3'>
      <Image src="https://dndesigns.co.in/uploads/pages/nightmodesectionimgfdjtshirt.jpg" className="img-fluid" width={1000} height={1000} sizes="100vw" loading="lazy" decoding="async" alt="1 AM branded apparel and coffee campaign" />
         <p className="one-am-para-text-left">
      <BlockReveal>
        The night looks different when you're building something.
      </BlockReveal>
    </p>
    </div>

      <LazyVideo src="https://dndesigns.co.in/uploads/videos/compressedatoneamwendingmachineimg4 (1).mp4" className="vending-machine-img-4" eager={false} preload="none" autoPlay loop muted playsInline rootMargin="600px" />
      
    </div>
  </div>
</section>








       {/* section 4*/}
      {/* blue background */}
      {/* <div className='blue-background-section'></div>
     <div className='banner-image-section'>
      <div className='container-fluid-custom'>
        <div className='banner-after-hero-div'>
          <img src="https://dndesigns.co.in/uploads/pages/atoneamcasestidybannerafetrhero.jpeg" className='img-fluid banner-after-hero-img' loading="lazy" decoding="async" alt="" />
        </div>
      </div>
      </div>

  <div className='negative-margin-text'>
    <div className='container-fluid-custom'>
        <div className='para-desc-para-section'>
    
          <MomentumSectionPara as="p" className="para-desc-para at-one-am-font" >
            Coffee is the medium. The real product is momentum. 1 AM transforms an everyday beverage into a badge of ambition for people whose most productive hours begin when the rest of the world switches off.
          </MomentumSectionPara>
        </div>
      </div>
      </div>

      <section className="sticky-section-parent" id="sticky-parent-2">
        <div className='container-fluid-custom'>

          <div className='sticky-section-div'>
            <MomentumSection triggerSelector="#sticky-parent-4" className="sticky-section-text at-one-am-font">LOREM IPSUM</MomentumSection>
            <MomentumSection triggerSelector="#sticky-parent-4" className="sticky-section-text at-one-am-font">LOREM IPSUM</MomentumSection>
          </div>

          <div className='sticky-section-img-div'>
           <img src="https://dndesigns.co.in/uploads/pages/3ewrcgyurgyu.webp" className='img-fluid sticky-section-img-right' loading="lazy" decoding="async" alt="" />
            <img src="https://dndesigns.co.in/uploads/pages/10.webp" className='img-fluid sticky-section-img-left' loading="lazy" decoding="async" alt="" />
          </div>

        </div>
      </section> */}





       {/* footer video */}
      <section className='footer-video-section'>
        <div className='container-fluid-custom'>
          <div className='footer-video-div'>
            <LazyVideo src="https://dndesigns.co.in/uploads/videos/footervideoatoneamMotion3 (1).mp4" className="footer-video footer-video-desktop" eager={false} media="(min-width: 768px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />

            <LazyVideo src="https://dndesigns.co.in/uploads/videos/atoneamfootermobileMotion-2-1 (1).mp4" className="footer-video footer-video-mobile" eager={false} media="(max-width: 767px)" preload="none" autoPlay loop muted playsInline rootMargin="600px" />
          </div>
        </div>
      </section>



      {/* footer sectio */}
      <section className='footer-section'>
      <div className='container-fluid-custom'>
        <div className='row'>
          <div className='col-12 col-sm-12 col-md-6'>
            <div className='btn-div-col'>
            <div className='btn-div'>
              <span className='blue-footer-btn'>BRANDING</span>
              <span className='orange-footer-btn'>STRATEGY</span>
              </div>

              <div className='btn-div'>
              <span className='orange-footer-btn'>IDENTITY</span>
              <span className='blue-footer-btn'>PACKAGING</span>
              <span className='orange-footer-btn'>MARKETING</span>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-12 col-md-6">
            <div className="footer-right-col">
              <h2 className='footer-right-col-head'>1: AM</h2>
              <p className='footer-right-col-para'>#SigningOff</p>
            </div>
          </div>
        </div>
      </div>
      </section>

    </div>
    </>
  )
}

export default page
