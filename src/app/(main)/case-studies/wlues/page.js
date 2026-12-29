export const dynamic = "force-dynamic";
export const revalidate = 0;

/* eslint-disable @next/next/no-img-element */
import './wlues-case-study.css';

// ---- client components (animation / scroll / click logic lives in these) ----
import PageFlags from '@/Components/WluesCaseStudy/PageFlags';
import HeroBanner from '@/Components/WluesCaseStudy/HeroBanner';
import Ticker from '@/Components/WluesCaseStudy/Ticker';
import ScrollLitText from '@/Components/WluesCaseStudy/ScrollLitText';
import BeforeAfter from '@/Components/WluesCaseStudy/BeforeAfter';
import ProblemRows from '@/Components/WluesCaseStudy/ProblemRows';
import LogoDraw from '@/Components/WluesCaseStudy/LogoDraw';
import ColourSwatches from '@/Components/WluesCaseStudy/ColourSwatches';
import FlavourCards from '@/Components/WluesCaseStudy/FlavourCards';
import PackFill from '@/Components/WluesCaseStudy/PackFill';
import CraveBites from '@/Components/WluesCaseStudy/CraveBites';
import FlavourFour from '@/Components/WluesCaseStudy/FlavourFour';
import CanShowcase from '@/Components/WluesCaseStudy/CanShowcase';
import VictoryLap from '@/Components/WluesCaseStudy/VictoryLap';
import BigPour from '@/Components/WluesCaseStudy/BigPour';
import PacksFilm from '@/Components/WluesCaseStudy/PacksFilm';
import ThrowMakhana from '@/Components/WluesCaseStudy/ThrowMakhana';
// ---- data ----
import { IMG } from '@/Components/WluesCaseStudy/data';


import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";


// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/wlues", null, false);
  } catch (error) {
    return {
      title: "Wlues Case Study",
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








export default async function Page() {


   // ---
    await connectDB();
    let pageData;
    try {
      pageData = await getPageById("case-studies/wlues", null, true);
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
    <div className="wlues">


      {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/wlues"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema    fdkjkj ends   here */}

    


      <PageFlags />

      <HeroBanner />

      <div className="wl-main">
        <section className="intro band">
            <h2>Makhana branding, from boring to bold</h2>
          <ScrollLitText className="big">{"Wlue's had a very old snack and a very young audience. Everyone respected makhana. Nobody bragged about it. DN Designs took that on as a challenge, and planned the brand identity, logo and packaging design around changing it."}</ScrollLitText>
            <dl>
              <div><dt>Client</dt><dd>Wlue&apos;s</dd></div>
              <div><dt>Category</dt><dd>Makhana (fox nuts), healthy snacks</dd></div>
              <div><dt>Work</dt><dd><a href="https://dndesigns.co.in/brand-strategy">Brand strategy</a>, <a href="https://dndesigns.co.in/logo-designing">logo design</a>, <a href="https://dndesigns.co.in/packaging-design">packaging design</a></dd></div>
              <div><dt>Year</dt><dd>2025</dd></div>
            </dl>
        </section>

        <Ticker />

        <section>
            <div className="band blue split under">
              <h2><span>Good for you.</span> <span>Bad for its image.</span></h2>
              <p className="lead">Most makhana brands lean on heritage and Ayurveda. That earns respect, but it also tells a 20-year-old that this snack belongs to their parents. Wlue&apos;s had a good healthy snack. Gen Z had no reason to pick it up.</p>
            </div>
          <BeforeAfter />
        </section>

        <ProblemRows />

        <section className="plan" id="plan">
          <div className="rays" aria-hidden="true"></div>
          <div className="band">
            <h2>Challenge accepted</h2>
            <p className="big">We started with brand strategy, not design. The usual question is how to make makhana look healthier. We asked who it should be for. The answer runs through every choice on this page: only for winners.</p>
            <div className="trio">
              <div><h3>Sell the win</h3><p>The promise moves from being good to feeling like a champion. Health backs it up, but it doesn&apos;t lead.</p></div>
              <div><h3>Own one symbol</h3><p>One emblem does the heavy lifting, whether it sits on a pack, a sports vest or a phone screen.</p></div>
              <div><h3>Build a system</h3><p>Logo, colour, type and packaging follow fixed rules, so every new flavour or format already knows how to look.</p></div>
            </div>
          </div>
        </section>

        <LogoDraw />

        <section className="band split">
          <h2><span>Colour gets there</span> <span>before words</span></h2>
          <p className="lead">Shoppers see a colour long before they read a name. So we left the quiet, earthy health-food look behind and picked four loud brand colours, each with a job to do.</p>
        </section>

        <ColourSwatches />

        <section className="band split">
          <h2><span>Loud first,</span> <span>friendly second</span></h2>
          <p className="lead">Packaging design has two jobs: stop the shopper, then win them over. We gave each job its own typeface.</p>
        </section>

        <section className="type">
          <figure><img src={IMG.periPeriMakhanaPackaging} alt="Peri peri makhana packaging design, with the name in heavy capitals and the health claims in a rounder type" /></figure>
          <div>
            <h3>Etrusco Now Condensed</h3>
            <p>Stops them. Heavy, tight capitals fill the pack from edge to edge, so nobody has to guess what&apos;s inside.</p>
            <h3>Affect</h3>
            <p>Wins them over. Round and a little odd, it carries the health claims without sounding like a lecture.</p>
          </div>
        </section>

        <FlavourCards />
        <PackFill />
        <CraveBites />
        <FlavourFour />
        <CanShowcase />
        <VictoryLap />
        <BigPour />
        <PacksFilm />
        <ProblemRows won />

        <section className="ask-us band" id="questions">
          <h2>Planning a snack brand? Start here</h2>
          <div className="qa">
            <details open><summary><h3>What does a makhana branding agency do?</h3></summary><p className="lead">It turns a good product into a brand people recognise and ask for. For Wlue&apos;s, DN Designs planned the <a href="https://dndesigns.co.in/brand-strategy">brand strategy</a>, <a href="https://dndesigns.co.in/logo-designing">logo design</a>, colours, typography, <a href="https://dndesigns.co.in/packaging-design">packaging design</a> for three flavours, and a premium can.</p></details>
            <details><summary><h3>What should I decide before packaging design starts?</h3></summary><p className="lead">Decide who the snack is for, what it stands for, and where it will sell. Then list your flavours and pack sizes. With those answers, every design choice has a reason. Without them, you are only picking colours.</p></details>
            <details><summary><h3>How do I make makhana packaging stand out?</h3></summary><p className="lead">Give the brand one symbol, give each flavour one colour, and make the product name easy to read from a distance. Then keep those rules on every pack. We cover more in our guide to <a href="https://dndesigns.co.in/blog/brand-design-for-makhana-with-marketing-strategies">makhana packaging design and branding</a>.</p></details>
            <details><summary><h3>Should I choose a pouch or a can?</h3></summary><p className="lead">It depends on the job. A pouch suits everyday, single-serve snacking. A can suits sharing, gifting and a premium price. Wlue&apos;s uses both: a 24 g pack, and cans in 51 g and 78 g.</p></details>
            <details><summary><h3>What has to be on a makhana label in India?</h3></summary><p className="lead">Expect to show the food name, ingredients, nutrition facts, net quantity, batch number, dates, the veg mark, the maker&apos;s name and address, and your FSSAI licence number. Plan the space for these early, and check the current FSSAI rules before you print.</p></details>
            <details><summary><h3>How much does snack branding and packaging cost?</h3></summary><p className="lead">It depends on what you need: strategy, a name, a logo, the number of flavours and pack sizes, and photography. Tell us what you&apos;re launching and we&apos;ll plan the scope with you.</p></details>
            <details><summary><h3>Does DN Designs work with other food and D2C brands?</h3></summary><p className="lead">Yes. We&apos;re based in Noida and work on <a href="https://dndesigns.co.in/food-beverage-branding">food and beverage branding</a>, <a href="https://dndesigns.co.in/fmcg-branding">FMCG branding</a> and <a href="https://dndesigns.co.in/d2c-branding">D2C branding</a>, as well as wellness and skincare. See more in our <a href="https://dndesigns.co.in/case-studies">case studies</a>.</p></details>
          </div>
        </section>

        <ThrowMakhana />
      </div>
    </div>
  );
}
