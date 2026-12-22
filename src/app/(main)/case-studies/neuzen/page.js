export const dynamic = "force-dynamic";
export const revalidate = 0;


/* eslint-disable @next/next/no-img-element */
import './neuzen-case-study.css';

// ---- client components (canvas / scroll / click logic lives in these) ----
import NeuzenShell from '@/Components/NeuzenCaseStudy/NeuzenShell';
import Preloader from '@/Components/NeuzenCaseStudy/Preloader';
import TopBar from '@/Components/NeuzenCaseStudy/TopBar';
import HeroWave from '@/Components/NeuzenCaseStudy/HeroWave';
import HeroMedia from '@/Components/NeuzenCaseStudy/HeroMedia';
import StatementSection from '@/Components/NeuzenCaseStudy/StatementSection';
import IdeaSection from '@/Components/NeuzenCaseStudy/IdeaSection';
import LogoSection from '@/Components/NeuzenCaseStudy/LogoSection';
import PackagingTrack from '@/Components/NeuzenCaseStudy/PackagingTrack';
import Gallery from '@/Components/NeuzenCaseStudy/Gallery';
import WebsitePreview from '@/Components/NeuzenCaseStudy/WebsitePreview';
import CloseWave from '@/Components/NeuzenCaseStudy/CloseWave';
import FaqAccordion from '@/Components/NeuzenCaseStudy/FaqAccordion';
// ---- data ----
import { FAQS } from '@/Components/NeuzenCaseStudy/data';

import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";


// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/neuzen", null, false);
  } catch (error) {
    return {
      title: "Neuzen case study",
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
        pageData = await getPageById("case-studies/neuzen", null, true);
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
    <div className="super-main-div">
        {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/neuzen"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

    <NeuzenShell>
      <Preloader />

      <TopBar />

      <main>
        <section className="hero" id="s-hero" data-tab="Intro">
          <div className="wrap">
            <div className="hero-top">
              <h1 className="rv">
                <span className="label h1-k">
                  <svg width="44" height="10" viewBox="0 0 44 10" aria-hidden="true">
                    <path d="M1 5C6 0 11 0 16 5S26 10 31 5 39 0 43 5" fill="none" stroke="#EF2C82" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  Functional drink branding
                  &amp;
                  can design · Neuzen
                </span>
                <span className="h1-t">Let the focus <i>flow.</i></span>
              </h1>
              <p className="sub rv">
                DN Designs rebuilt Neuzen, a mental clarity drink from India, as a calm functional drink brand around one idea: turning noise into clarity, by the milligram.
              </p>
            </div>
            <HeroWave />
            <div className="tags rv"><span>Brand strategy</span><span>Identity</span><span>Packaging</span><span>Photography</span><span>UI/UX</span><span>D2C website</span></div>
            <dl className="meta rv">
              <div>
                <dt>Client</dt>
                <dd>Neuzen</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>Functional drink</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>2026</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>DN Designs, Noida</dd>
              </div>
            </dl>
          </div>
          <HeroMedia />
        </section>
        <StatementSection />
        <section className="sv" id="s-visuals">
          <div className="wrap">
            <figure className="sv-wide rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p21.jpg" style={{ "--g": "rgba(239,44,130,.35)" }}>
              <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p21.jpg" alt="Three Neuzen cans on glossy black with rose, red and green glows" loading="lazy" />
            </figure>
            <div className="sv-row">
              <figure className="rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-pom2.webp" style={{ "--g": "rgba(236,29,39,.45)" }}>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-pom2.webp" alt="A Pomegranate Ginger can among whole and split pomegranates and fresh ginger, under the words warm, bright, grounded" loading="lazy" />
                <figcaption><i style={{ background: "#EC1D27" }} />Pomegranate Ginger</figcaption>
              </figure>
              <figure className="rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-lychee5.webp" style={{ "--g": "rgba(239,44,130,.45)" }}>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-lychee5.webp" alt="A Lychee Rose can on dark stone with peeled lychees and roses, under the words soft, floral, quiet" loading="lazy" />
                <figcaption><i style={{ background: "#EF2C82" }} />Lychee Rose</figcaption>
              </figure>
              <figure className="rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-wm2.webp" style={{ "--g": "rgba(84,181,54,.45)" }}>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-fl-wm2.webp" alt="A Watermelon Mojito can set into a split watermelon with mint, under the words cool, crisp, clean" loading="lazy" />
                <figcaption><i style={{ background: "#54B536" }} />Watermelon Mojito</figcaption>
              </figure>
            </div>
            <div className="sv-two">
              <figure className="rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p15.jpg" style={{ "--g": "rgba(236,29,39,.35)" }}>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p15.jpg" alt="A Pomegranate Ginger can in a brass urli of dark water" loading="lazy" />
              </figure>
              <figure className="rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p23.jpg" style={{ "--g": "rgba(236,29,39,.35)" }}>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p23.jpg" alt="A can standing still as blurred people rush past" loading="lazy" />
              </figure>
            </div>
          </div>
        </section>
        <section className="pad" id="s-brief" data-tab="The brief">
          <div className="wrap">
            <div className="brief-grid">
              <div>
                <h2 className="big rv"><span className="label hk" style={{ marginBottom: "22px" }}>01 · Functional beverage brand strategy</span>A new formula needed a <i>new voice.</i></h2>
              </div>
              <div className="rv">
                <p className="lede">
                  Neuzen came to DN Designs with a stronger L-theanine formula and a brand that still looked like an energy drink. The task was to reposition it as a premium functional drink for calm, jitter-free focus: a productivity drink credible enough to print every dose and quiet enough to stand apart on a loud beverage shelf. Then to carry that calm into product photography, a D2C website and the social media relaunch.
                </p>
                <ul className="deliv">
                  <li><a href="https://dndesigns.co.in/brand-strategy">Positioning</a></li>
                  <li><a href="https://dndesigns.co.in/brand-identity-design-services">Brand book 3.0</a></li>
                  <li><a href="https://dndesigns.co.in/logo-designing">Logo system</a></li>
                  <li>Colour theory</li>
                  <li><a href="https://dndesigns.co.in/packaging-design">Can design</a></li>
                  <li><a href="https://dndesigns.co.in/photography">Photography and art direction</a></li>
                  <li>UI/UX design</li>
                  <li>D2C website</li>
                  <li>Social relaunch strategy</li>
                </ul>
              </div>
            </div>
            <div className="cards" id="cards">
              <div className="card shelf-full-card">
                <span className="n">CHALLENGE 1</span>
                <h3>A shelf full of loud</h3>
                <p>Every energy drink in the fridge shouts. Neuzen, a calm focus drink, had to win by being the quiet one.</p>
              </div>
              <div className="card shelf-full-card">
                <span className="n">CHALLENGE 2</span>
                <h3>Focus is invisible</h3>
                <p>Mental clarity is a feeling. The brand had to make it something you can see on a can.</p>
              </div>
              <div className="card shelf-full-card">
                <span className="n">CHALLENGE 3</span>
                <h3>Proof over promise</h3>
                <p>Shoppers distrust “focus blends”. DN Designs chose to print the dose, not hide it.</p>
              </div>
            </div>
          </div>
        </section>
        <IdeaSection />
        <LogoSection />
        <section className="calm-sec" id="s-calm" data-tab="Calm head">
          <img className="calm-bg" src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-character.jpg" alt="The Neuzen calm head: a pink profile with eyes closed as colour ribbons flow across into the mind" loading="lazy" width="1800" height="1190" />
          <div className="wrap calm-wrap">
            <div className="calm-panel rv" id="calm">
              <h2><span className="label hk" style={{ marginBottom: "16px" }}>04 · Brand character design</span>The mind, <i>made visible.</i></h2>
              <p>
                A quiet profile with closed eyes: not asleep, settled. DN Designs drew the Neuzen character to show what a mental clarity drink does, without a single word.
              </p>
              <ol className="calm-list" id="calmList">
                <li><b>01</b><span>Ribbons arrive from the left, scattered and bright.</span></li>
                <li><b>02</b><span>They gather into one line as they reach the mind.</span></li>
                <li><b>03</b><span>Eyes closed, a soft smile: calm, and fully present.</span></li>
                <li><b>04</b><span>Always in profile, always facing right.</span></li>
              </ol>
            </div>
          </div>
        </section>
        <PackagingTrack />
        <section className="pad" id="s-type" data-tab={"Type & voice"}>
          <div className="wrap">
            <h2 className="big rv"><span className="label hk" style={{ marginBottom: "20px" }}>06 · Brand typography and tone of voice</span>Two typefaces. <i>One calm voice.</i></h2>
            <figure className="tvh rv">
              <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-window.webp" alt="A woman sits calmly on the floor by a bright window, a Neuzen can beside her" loading="lazy" />
              <figcaption className="tvh-rv-neuzen"><small>Headline · Behind The Nineties, light italic</small><span className="tvh-line">Let the focus flow.</span><span className="tvh-sub">Mental clarity, by the milligram.</span><span className="tvh-desc">MENTAL CLARITY · 250 ML</span></figcaption>
            </figure>
            <div className="tvc">
              <figure className="rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-platform2.webp" alt="A young woman sits calmly with eyes closed on a busy railway platform, a Neuzen can beside her" loading="lazy" />
                <figcaption>
                  <small>We say</small>
                  <b>Calm focus.</b>
                  <s>Energy boost, power up</s>
                </figcaption>
              </figure>
              <figure className="rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-night2.webp" alt="A young woman works late at a desk with a Neuzen can and the city lit behind her" loading="lazy" />
                <figcaption>
                  <small>We say</small>
                  <b>200 mg L-theanine.</b>
                  <s>Secret focus blend</s>
                </figcaption>
              </figure>
              <figure className="rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p18.jpg" alt="Blurred people rushing down a red-lit corridor" loading="lazy" />
                <figcaption>
                  <small>We say</small>
                  <b>Calm, never loud.</b>
                  <s>All-natural brain booster</s>
                </figcaption>
              </figure>
            </div>
            <div className="pos-head rv">
              <h3>Positioning, <i>out loud.</i></h3>
              <p>
                The Neuzen tone of voice at full volume: short positioning statements, real faces and one calm character, set as a grid for the website, a hoarding or an Instagram feed.
              </p>
            </div>
            <div className="pos">
              <article className="pc pc-ly rv">
                <span className="pc-k">calm &rarr;</span>
                <h4>Lychee Rose</h4>
                <p>200 mg L-theanine with lychee and rose. The slow, clear kind of focus that lasts the whole afternoon.</p>
                <img className="pc-char" src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-character.jpg" alt="The Neuzen character: a calm pink head, eyes closed, with rainbow ribbons flowing in" />
              </article>
              <figure className="pp pp-tall rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p20.jpg" alt="A woman with eyes closed as ribbons of coloured light flow across her face" loading="lazy" />
                <figcaption>Noise in.<br />Clarity out.</figcaption>
              </figure>
              <figure className="pp pp-wide rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-pos-lounge.webp" alt="Calm young people sipping Neuzen in an all-white café under a flowing wave artwork" loading="lazy" />
                <figcaption>Calm is the<br />new loud.</figcaption>
              </figure>
              <article className="pc pc-wm rv">
                <span className="pc-k">fresh &rarr;</span>
                <h4>Watermelon Mojito</h4>
                <p>Cool mint and watermelon for a clear head on the hottest, busiest days.</p>
              </article>
              <article className="pc pc-pg rv">
                <span className="pc-k">steady &rarr;</span>
                <h4>Pomegranate Ginger</h4>
                <p>A warm ginger edge for long sessions. Steady, never wired.</p>
              </article>
              <div className="pmark rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-logo-white.png" alt="neuzen" />
              </div>
              <figure className="pp pp-half rv">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-p19.jpg" alt="A soft profile of a woman in pink haze with a rainbow of light" loading="lazy" />
                <figcaption>Focus, without<br />the jitters.</figcaption>
              </figure>
              <article className="pc pc-st rv">
                <span className="pc-k">our promise &rarr;</span>
                <h4>Not an energy drink. <i>A focus drink.</i></h4>
                <p>No crash, no buzz, no noise. Just the dose on the can, and a calmer you.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="pad" id="s-photo" data-tab="Photography">
          <div className="wrap">
            <h2 className="big rv" style={{ maxWidth: "16ch" }}><span className="label hk" style={{ marginBottom: "20px" }}>07 · Beverage product photography</span>Stillness in the rush. <i>One light in the dark.</i></h2>
            <p className="lede rv" style={{ marginTop: "22px" }}>
              DN Designs built one product photography language for Neuzen and shot the drink in three worlds: the studio, the day and the Neuzen bar. The rules never change, so every frame reads as Neuzen before you see the logo.
            </p>
            <div className="rules rv">
              <div><b>Camera, not render</b>Real lenses, real grain, real places.</div>
              <div><b>One flavour light</b>A single rose, ember or leaf glow per frame.</div>
              <div><b>The still one</b>Calm people, quiet moments, nothing rushed.</div>
              <div><b>The whole can</b>Never cropped. The wave always in view.</div>
            </div>
          </div>
          <figure className="pour rv" id="pour" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-pour-lychee.webp">
            <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-pour-lychee.webp" alt="A hand pours a Lychee Rose can, a thin blush-pink stream falling through hazy sky into pink roses, peonies and fresh lychees" loading="lazy" />
            <figcaption><span className="pour-k">Lychee Rose</span><span className="pour-t">Poured back into<br /><i>the garden it came from.</i></span></figcaption>
          </figure>
          <div className="wrap">
            <div className="chap">
              <div className="chap-head rv">
                <h3>The studio: <i>dark ground, one glow.</i></h3>
                <p>
                  Product frames sit on black. The flavour colour arrives only as light, a rim, a beam or a ripple, exactly as Colour 3.0 asks. Tap any frame to open it.
                </p>
              </div>
              <Gallery />
            </div>
            <div className="chap">
              <div className="chap-head rv">
                <h3>In daylight: <i>out of the studio.</i></h3>
                <p>
                  A film-camera series for the website and lifestyle posts. Warm sun, real walls, everyday moments. The flavour still leads, and the wave turns up in shadows and paint.
                </p>
              </div>
              <figure className="wf rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-hand-wm-land.webp" id="dhw">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-hand-wm-land.webp" alt="A hand holds a Watermelon Mojito can before a mint wall with a painted green wave" loading="lazy" />
                <figcaption><span>01</span>The wave, painted on the wall.</figcaption>
              </figure>
              <div className="row2">
                <figure className="wf rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-still-wm.webp">
                  <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-still-wm.webp" alt="A Watermelon Mojito can on oak with watermelon, mint and lime in hard sunlight" loading="lazy" />
                  <figcaption><span>02</span>Watermelon Mojito, afternoon sun.</figcaption>
                </figure>
                <figure className="wf rv" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-still-pom.webp">
                  <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-d-still-pom.webp" alt="A Pomegranate Ginger can on travertine with pomegranate and ginger against a terracotta wall" loading="lazy" />
                  <figcaption><span>03</span>Pomegranate Ginger, golden hour.</figcaption>
                </figure>
              </div>
            </div>
            <div className="chap">
              <div className="chap-head rv">
                <h3>On the table: <i>a morning, on screen.</i></h3>
                <p>
                  All three flavours on a botanical print of the fruit and flowers inside them, shot in hard morning sun and framed like an old TV. Warm, a little faded, and easy to linger on.
                </p>
              </div>
              <figure className="wf rv" id="tablecrt" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-table-crt.webp">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-table-crt.webp" alt="Three Neuzen cans on a vintage botanical print reading Mental clarity, with lychees and pomegranate, framed in a curved retro TV screen" loading="lazy" />
                <figcaption><span>04</span>Three flavours, one slow morning.</figcaption>
              </figure>
            </div>
            <div className="chap">
              <div className="chap-head rv">
                <h3>The Neuzen bar: <i>white space, moving colour.</i></h3>
                <p>
                  A bar built only for Neuzen. Everything is white and still, and the only colour is the character: the calm face on the band, its ribbons flowing along the band and down the back wall. Five white stools wait for someone to slow down. The brand becomes a place you can walk into.
                </p>
              </div>
              <figure className="wf rv" id="lounge" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-bar.webp">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-bar.webp" alt="An empty all-white Neuzen bar with white stools, the closed-eye character and flowing rainbow ribbons on a wall-wide band that run down the back wall behind shelves of Neuzen cans" loading="lazy" />
                <figcaption><span>05</span>The Neuzen bar. One character, one flowing line.</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="pad web" id="s-web" data-tab="Website">
          <div className="wrap">
            <h2 className="big rv" style={{ maxWidth: "15ch" }}><span className="label hk" style={{ marginBottom: "20px" }}>08 · D2C beverage website design</span>A shop that <i>turns down the noise.</i></h2>
            <p className="lede rv" style={{ marginTop: "22px" }}>
              DN Designs designed the Neuzen D2C website as the brand book in motion. Every page opens a little noisy and settles as you scroll. Underneath the calm, it is a hard-working beverage ecommerce store: flavour pickers, packs and bundles, a sticky buy bar and doses on every product page.
            </p>
            <div className="stats rv">
              <div><b>8</b><span>Page templates, from home to blog post</span></div>
              <div><b>6</b><span>Signature interactions, one idea each</span></div>
              <div><b>390 px</b><span>Mobile-first, then scaled up to desktop</span></div>
              <div><b>1</b><span>Motion rule: noise becomes one line</span></div>
            </div>
            <WebsitePreview />
          </div>
          <div className="strip-wrap">
            <div className="wrap">
              <div className="label rv">Scroll the homepage</div>
              <h3 className="rv" style={{ fontFamily: "var(--display)", fontWeight: "300", fontSize: "clamp(32px,4vw,56px)", lineHeight: "1.05", margin: "16px 0 26px" }}>From noise <i>to the cart.</i></h3>
            </div>
            <div className="strip-line" />
            <div className="strip" id="strip">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-noise.webp" alt="Homepage opening on tangled coloured lines" loading="lazy" />
                <figcaption><span>01</span>Arrive in the noise.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-hero.webp" alt="Lines converging into the three cans" loading="lazy" />
                <figcaption><span>02</span>Scroll, and the lines find the cans.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-statement.webp" alt="Statement text coming into focus word by word" loading="lazy" />
                <figcaption><span>03</span>The statement sharpens, word by word.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-lychee.webp" alt="Lychee Rose flavour chapter in pink" loading="lazy" />
                <figcaption><span>04</span>Each flavour floods the screen with its colour.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-pom.webp" alt="Pomegranate Ginger flavour chapter in red" loading="lazy" />
                <figcaption><span>05</span>Pomegranate Ginger takes over.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-formula.webp" alt="Dark formula section with the ingredient arc and doses" loading="lazy" />
                <figcaption><span>06</span>Tap the arc, meet the formula.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-moments.webp" alt="Three moments to drink Neuzen on a timeline" loading="lazy" />
                <figcaption><span>07</span>One can, before the moment that matters.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-bundles.webp" alt="Bundles and the build your own box tool" loading="lazy" />
                <figcaption><span>08</span>The more you focus, the less you pay.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-ui-home-close.webp" alt="Closing line Let the focus flow with the club sign-up" loading="lazy" />
                <figcaption><span>09</span>Every line ends in one point.</figcaption>
              </figure>
            </div>
          </div>
          <div className="wrap" style={{ marginTop: "110px" }}>
            <div className="label rv">Mobile first</div>
            <h3 className="rv" style={{ fontFamily: "var(--display)", fontWeight: "300", fontSize: "clamp(32px,4vw,56px)", lineHeight: "1.05", margin: "16px 0 0" }}>Designed for the thumb, <i>then the desk.</i></h3>
            <p className="lede rv" style={{ marginTop: "16px" }}>
              Most Neuzen shoppers arrive from Instagram on a phone. The sticky buy bar stays one tap away on every screen.
            </p>
          </div>
          <div className="phones" id="phones">
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-home-noise.webp" alt="Mobile homepage opening" loading="lazy" />
              </div>
              <p>Home: the noise.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-home-about.webp" alt="Mobile homepage, not an energy drink" loading="lazy" />
              </div>
              <p>Not an energy drink.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-home-flavour.webp" alt="Mobile flavour chapter" loading="lazy" />
              </div>
              <p>Flavour chapters.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-home-doses.webp" alt="Mobile doses grid" loading="lazy" />
              </div>
              <p>Doses you can read.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-pdp.webp" alt="Mobile product page" loading="lazy" />
              </div>
              <p>Product page.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-sci-actives.webp" alt="Mobile science page actives" loading="lazy" />
              </div>
              <p>Meet the five actives.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-about-mute.webp" alt="Mobile about page hold to mute" loading="lazy" />
              </div>
              <p>Hold to mute.</p>
            </div>
            <div className="phone rv">
              <div className="ph">
                <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-m-home-bundles.webp" alt="Mobile bundles" loading="lazy" />
              </div>
              <p>Bundles.</p>
            </div>
          </div>
        </section>
        <figure className="ocean rv" id="ocean" data-src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-ocean.webp">
          <img src="https://dndesigns.co.in/uploads/pages/neuzen-case-study-image-ocean.webp" alt="A woman seen from behind in a calm dawn sea sips a Lychee Rose can as the character's rainbow ribbons flow into her head beneath the Neuzen logo" loading="lazy" />
        </figure>
        <section className="pad sx" id="s-work" data-tab="The work">
          <div className="wrap">
            <h2 className="big rv"><span className="label hk" style={{ marginBottom: "20px" }}>09 · What DN Designs delivered</span>From a loud shelf <i>to one calm line.</i></h2>
            <div className="sx-grid">
              <ol className="dl rv">
                <li><span><a href="https://dndesigns.co.in/brand-strategy">Brand strategy</a>: functional drink category and shelf study</span></li>
                <li><span>Positioning: not an energy drink, a mental clarity drink</span></li>
                <li><span><a href="https://dndesigns.co.in/logo-designing">Logo design</a>: the wordmark with a wave through the z</span></li>
                <li><span>Brand character: the calm head and its ribbons</span></li>
                <li><span><a href="https://dndesigns.co.in/brand-identity-design-services">Brand identity</a>: Brand Book 3.0, colour theory and typography</span></li>
                <li><span><a href="https://dndesigns.co.in/packaging-design">Packaging design</a>: 250 ml can range, Lychee Rose, Pomegranate Ginger and Watermelon Mojito</span></li>
                <li><span><a href="https://dndesigns.co.in/photography">Product photography</a> and art direction: studio, daylight and the Neuzen bar</span></li>
                <li><span>UI/UX and D2C website design: 8 page templates, mobile first</span></li>
                <li><span>Social media relaunch strategy</span></li>
              </ol>
              <div className="cred rv">
                <h3>Project credits</h3>
                <div><span>Strategy and positioning</span><b>DN Designs</b></div>
                <div><span>Identity and can design</span><b>DN Designs</b></div>
                <div><span>Photography and art direction</span><b>DN Designs</b></div>
                <div><span>UI/UX and website design</span><b>DN Designs</b></div>
                <div><span>Client</span><b>Neuzen</b></div>
              </div>
            </div>
          </div>
        </section>
        <section className="pad sx" id="s-faq" data-tab="FAQ">
          <div className="wrap">
            <h2 className="big rv"><span className="label hk" style={{ marginBottom: "20px" }}>10 · Functional drink branding FAQ</span>Good <i>questions.</i></h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>
        <section className="close" id="s-close" data-tab="Close">
          <div className="wrap">
            <CloseWave />
            <h2 className="rv">Let the focus <i>flow.</i></h2>
            <p className="close-k rv">Beverage branding and packaging design agency, India</p>
            <p className="close-sub rv">
              Building a functional drink or beverage brand? DN Designs builds brand identity, can and packaging design, product photography and D2C websites for beverage, FMCG and food brands, from strategy to the final printed can. Tell us about your product and we&apos;ll come back with an approach and a quote.
            </p>
            <div className="close-ctas"><a className="cta" href="https://dndesigns.co.in/contact-us">Start a project with DN Designs</a><a className="cta cta-o" href="https://wa.me/919416011100" rel="noopener">WhatsApp us</a></div>
            <p className="close-more rv">More from DN Designs: <a href="https://dndesigns.co.in/food-beverage-branding">Food and beverage branding</a> · <a href="https://dndesigns.co.in/packaging-design">Packaging design</a> · <a href="https://dndesigns.co.in/fmcg-branding">FMCG branding</a> · <a href="https://dndesigns.co.in/case-studies/miatra">Miatra case study</a></p>
            <div className="foot"><span>Neuzen · Functional drink branding, can design, photography and website · 2026</span><span>Next case study: <a href="https://dndesigns.co.in/case-studies/1am" target="_blank" rel="noopener">1 AM</a></span></div>
          </div>
        </section>
      </main>
    </NeuzenShell>
    </div>
  );
}
