export const dynamic = "force-dynamic";
export const revalidate = 0;

/* eslint-disable @next/next/no-img-element */
import './nectarpure-case-study.css';

// ---- client components ----
import ChapterRail from '@/Components/NectarpureCaseStudy/ChapterRail';
import LogoClearSpace from '@/Components/NectarpureCaseStudy/LogoClearSpace';
import LabelAnatomy from '@/Components/NectarpureCaseStudy/LabelAnatomy';
import RangeStepper from '@/Components/NectarpureCaseStudy/RangeStepper';
import PourReveal from '@/Components/NectarpureCaseStudy/PourReveal';
import FaqAccordion from '@/Components/NectarpureCaseStudy/FaqAccordion';
// ---- server component (CSS-only motion) + data ----
import CascadeMarquee from '@/Components/NectarpureCaseStudy/CascadeMarquee';
import { FAQS } from '@/Components/NectarpureCaseStudy/data';


import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";

// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/nectarpure", null, false);
  } catch (error) {
    return {
      title: "Nectarpure case study",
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



/* --------------------------- small helpers --------------------------- */
// "The | Brief" lockup + keyword line
function Head({ a, b, kw }) {
  return (
    <h2 className="hd">
      <span className="lk"><b>{a}</b><i>{b}</i></span>
      <span className="kw">{kw}</span>
    </h2>
  );
}

// 3 quiet rows: title + sentence
function Rows({ items }) {
  return (
    <div className="rows">
      {items.map(([h, p]) => (
        <div key={h}><h3>{h}</h3><p>{p}</p></div>
      ))}
    </div>
  );
}

// small NECTARPURE watermark for social tiles
function Wm() {
  return <span className="wm"><b>NECTAR</b><i><span>PURE</span></i></span>;
}

/* ------------------------------ static data ------------------------------ */
const PERSONALITY = [
  ['Calm', 'Loud', 18],
  ['Premium', 'Mass', 15],
  ['Friendly', 'Clinical', 30],
  ['Modern', 'Traditional', 20],
  ['Minimal', 'Decorative', 10],
];

const PALETTE = [
  { f: 6, bg: '#fff', label: 'White #FFFFFF', line: true },
  { f: 2, bg: '#3B485A', label: 'Slate #3B485A' },
  { f: 1, bg: '#000', label: 'Black' },
  { f: 1, bg: '#D6D6D6', label: 'Grey' },
];

const SHOOT_GROUPS = [
  {
    label: 'The morning run', n: '01',
    imgs: [
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpuredrink.jpg', alt: 'Woman drinking from a Nectarpure shaker after a run, against a blue sky in hard sun' },
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurejump.jpg', alt: 'Man in white tee and grey shorts jumping, shot from below against a pale blue sky' },
    ],
  },
  {
    label: 'The gym hour', n: '02',
    imgs: [
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurecurl.jpg', alt: 'Man doing a dumbbell curl with a Nectarpure whey protein tub on the bench beside him' },
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpuretread.jpg', alt: "Runner's legs blurred on a treadmill beside a Nectarpure whey protein tub" },
    ],
  },
  {
    label: 'Getting there', n: '03',
    imgs: [
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurebag.jpg', alt: 'Woman swinging a black gym tote as a Nectarpure tub, shaker, earbuds, towel and keys float out of it' },
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurehold.jpg', alt: 'Man in a slate training tee holding a Nectarpure whey protein tub and an iced latte shake in warm sun' },
    ],
  },
  {
    label: 'The ritual', n: '04',
    imgs: [
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurescoop.jpg', alt: 'Scoop of whey protein powder pouring into a shaker of cold milk in hard sunlight' },
      { src: 'https://dndesigns.co.in/uploads/pages/necatarpurekitchen.jpg', alt: 'Hands closing a shaker next to a Nectarpure whey protein tub on a kitchen counter before work' },
    ],
  },
];

/* -------------------------------- PAGE -------------------------------- */
 export default async function Page() {

  // ---
    await connectDB();
    let pageData;
    try {
      pageData = await getPageById("case-studies/nectarpure", null, true);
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
    <div className="nc">


       {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/nectarpure"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}


      {/* client: left rail (chapter name + progress) */}
      <ChapterRail />

      

        <main>

          {/* ---------- opening ---------- */}
          <section className="open" data-ch="FILM">
           <div class="youtube-video">
  {/* <iframe
    src="https://www.youtube.com/embed/s-PQhgPFPjE?autoplay=1&mute=1&controls=0&loop=1&playlist=s-PQhgPFPjE&modestbranding=1&rel=0&iv_load_policy=3"
    title="Video"
    frameborder="0"
    allow="autoplay; encrypted-media; picture-in-picture"
    allowfullscreen
  ></iframe> */}
  <video className="nectarpure-case-study-hero-video" autoPlay muted playsInline loop>
    <source src="https://dndesigns.co.in/uploads/videos/nectarpure-new-case-study-hero-banner-video-new.mp4"></source>
  </video>
</div>
          </section>


          <div className="page">


          
          {/* ---------- opening ---------- */}
          <section className="chap col" data-ch="Nectarpure">
            <h1 className="kick">Whey protein branding and packaging design</h1>
            <div>
              <div className="lk big"><b>NECTAR</b><i>PURE</i></div>
              <div className="descr">Premier nutrition</div>
            </div>
            <p className="st" style={{ marginTop: 64 }}>
              A premium whey protein for everyday life, dressed in white in a category that wears black.
            </p>
            <div className="base">
              <span>Sports nutrition, India</span>
              <span>Strategy, logo, guidelines, packaging, 3D film</span>
              <span><a href="https://www.nectarpure.in/">nectarpure.in</a></span>
            </div>
          </section>

          {/* ---------- the brief ---------- */}
          <section className="chap" data-ch="The brief">
            <div className="col">
              <Head a="The" b="Brief" kw="Protein brand strategy" />
              <p className="st">Not a gym protein. <strong>A daily one.</strong></p>
              <p className="sub">
                Nectarpure Fusion Max is a whey protein with BC30™ probiotics and digestive enzymes, made for an easier gut. The founders wanted it seen as a premium lifestyle supplement, launched in India against sports nutrition brands with far bigger budgets.
              </p>
              <Rows
                items={[
                  ['The objective', 'A supplement brand identity and protein packaging that feel premium, trustworthy and easy to live with, not only to train with.'],
                  ['The problem', 'Indian whey protein shelves are a wall of black tubs, flames and capital letters. A new brand that shouts the same way disappears. One that only whispers is never picked up.'],
                  ['The scope', 'Brand strategy, logo design, brand guidelines, label and packaging design for Fusion Max Whey and Creatine, photography direction and a 3D product film.'],
                ]}
              />
            </div>
            <div className="wide fig">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/necatarpurebrief2.jpg" alt="Morning kitchen counter with pale blue tiles: a hand levels a scoop of whey over an open Nectarpure Fusion Max Iced Latte whey protein tub beside a glass of cold milk" />
            </div>
            <div className="wide tri">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/necatarpuremix.jpg" alt="Hand holding a glass of water with protein powder dissolving smoothly, no clumps, against a pale blue wall" loading="lazy" />
                <figcaption>Mixes clean</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/necatarpu3egwdjredish.jpg" alt="Whey protein powder and BC30 probiotic granules in two glass dishes on a pale lilac surface" loading="lazy" />
                <figcaption>Whey, plus BC30™</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/necatarpuredesk.jpg" alt="Hands typing on a laptop at a light wooden desk beside a protein shake and a Nectarpure whey protein tub" loading="lazy" />
                <figcaption>Sits light at a desk</figcaption>
              </figure>
            </div>
          </section>

          {/* ---------- the shelf ---------- */}
          <section className="chap" data-ch="The shelf">
            <div className="col">
              <Head a="The" b="Shelf" kw="Supplement category research" />
              <p className="st">Every tub in the aisle is black. <strong>So this one isn&apos;t.</strong></p>
              <p className="sub">
                DN Designs studied the protein aisle, online and offline, before drawing anything. Dark tubs and loud claims own intensity. They cannot own calm, clean or everyday. DN Designs chose that gap as the place for Nectarpure to stand.
              </p>
              <Rows
                items={[
                  ['What the category owns', 'Black, red and gold. Size, aggression and "mass".'],
                  ['What it cannot claim', 'Calm, digestion, and the everyday buyer who trains three times a week and works a desk job.'],
                  ['Where Nectarpure stands', 'A clean, premium daily protein that is found by colour before it is read.'],
                ]}
              />
            </div>
            <div className="wide fig">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/necatarpureshelf4.jpg" alt="A hand in a blue office shirt lifts the white Nectarpure whey protein tub out of a row of black protein tubs on a store shelf" />
            </div>
          </section>

          {/* ---------- the idea ---------- */}
          <section className="chap" data-ch="The idea">
            <div className="col">
              <Head a="The" b="Idea" kw="Packaging design concept" />
              <p className="st">White is the statement. <strong>Everything else steps back.</strong></p>
              <p className="sub">
                DN Designs made white the whole idea. One hero per face: the product name leads, the digestion benefit follows, and slate blue keeps it premium without feeling clinical. On a shelf of black, the tub is recognisable before it is readable.
              </p>
            </div>
            <div className="wide fig duo">
              <img className="ph r45 up" src="https://dndesigns.co.in/uploads/pages/necatarpurehand.jpg" alt="Hand holding the white Nectarpure whey protein tub against a slate blue wall in hard sunlight" />
              <img className="ph r45" src="https://dndesigns.co.in/uploads/pages/necatarpurelatte3.jpg" alt="Nectarpure Iced Latte whey protein tub next to a glass of iced protein shake" />
            </div>
          </section>

          {/* ---------- the mark ---------- */}
          <section className="chap" data-ch="The mark">
            <div className="col">
              <Head a="The" b="Mark" kw="Logo design" />
              <p className="st">The source, left open. <strong>The promise, sealed in.</strong></p>
              <p className="sub">
                DN Designs built the wordmark as a label on the label. NECTAR sits light inside an outline, the source left open. PURE is reversed out of a solid block, the promise sealed in. Together they close into one rectangle that holds up on a tub lid, a lanyard and a phone screen.
              </p>
            </div>
            <div className="wide fig slide">
              <div className="sp pic">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpurecrew2.jpg" alt="Three young Indian friends in a modern editorial portrait for the Nectarpure brand" />
                <div className="ov">
                  <div className="lk big wh"><b>NECTAR</b><i>PURE</i></div>
                  <div className="descr" style={{ color: '#fff' }}>Premier nutrition</div>
                </div>
              </div>
              <div className="sp pic">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpurelid.jpg" alt="White protein tub lid with the Nectarpure logo blind-embossed, on a slate surface" />
              </div>
            </div>
          </section>

          {/* ---------- guidelines ---------- */}
          <section className="chap" data-ch="Guidelines">
            <div className="col">
              <Head a="The" b="Guidelines" kw="Brand guidelines" />
              <p className="st">One way of behaving, <strong>on every shelf, screen and scoop.</strong></p>
              <p className="sub">
                DN Designs wrote the Nectarpure brand guidelines so every new product, post and partner speaks with one voice. These are the rules behind the identity.
              </p>

              <div className="gl">
                <h3><span>01</span>Positioning</h3>
                <p className="pos">
                  Nectarpure is the premium daily protein for people who train for life, not for the stage. <strong>Clean on the inside, calm on the shelf.</strong>
                </p>
              </div>

              <div className="gl">
                <h3><span>02</span>Brand pillars</h3>
                <div className="pil">
                  <div><b>Purity</b><p>Clean formulas and an honest label.</p></div>
                  <div><b>Digestion</b><p>BC30™ probiotics and enzymes for an easier gut.</p></div>
                  <div><b>Everyday</b><p>Built for routines, not competitions.</p></div>
                  <div><b>Quiet confidence</b><p>Premium without shouting.</p></div>
                </div>
              </div>

              <div className="gl">
                <h3><span>03</span>Personality</h3>
                <div className="sl">
                  {PERSONALITY.map(([l, r, v]) => (
                    <div key={l}><span>{l}</span><i style={{ '--v': `${v}%` }} /><span>{r}</span></div>
                  ))}
                </div>
              </div>

              <div className="gl">
                <h3><span>04</span>Tone of voice</h3>
                <p>Short sentences. Facts before adjectives. No shouting and no all-caps claims.</p>
                <div className="two" style={{ marginTop: 28 }}>
                  <div><h3>We say</h3><p>Easy on the gut.</p><p>25 g protein in every scoop.</p><p>Made for every day.</p></div>
                  <div><h3>We don&apos;t say</h3><p>Insane gains.</p><p>Beast mode.</p><p>Shred fast.</p></div>
                </div>
              </div>

              <div className="gl">
                <h3><span>05</span>Logo use</h3>
                <div className="two" style={{ marginTop: 0 }}>
                  <div><h3>Always</h3><p>Clear space of one PURE-block height</p><p>At least 24 mm in print, 96 px on screen</p><p>Slate on white, white on slate, black on white</p></div>
                  <div><h3>Never</h3><p>Stretch, tilt or outline it</p><p>Add shadows, glows or gradients</p><p>Place it on a busy photo</p></div>
                </div>
              </div>
            </div>

            <div className="wide fig">
              {/* client: SVG that crops itself on mobile */}
              <LogoClearSpace />
            </div>
          </section>

          {/* ---------- the label ---------- */}
          <section className="chap" data-ch="The label">
            <div className="col">
              <Head a="The" b="Label" kw="Protein tub label design" />
              <p className="st">One order on every pack. <strong>Room for every product after it.</strong></p>
              <p className="sub">
                DN Designs set one reading order for every label: range, name, benefit, proof, flavour, facts. A buyer knows what the tub is within three seconds, and the next product drops in without a redesign.
              </p>
              <div className="two">
                <div><h3>Always the same</h3><p>White tub, black lid band</p><p>Vertical range strip, left</p><p>Name first, benefit second</p><p>Logo top centre</p></div>
                <div><h3>Changes per product</h3><p>Flavour chip colour</p><p>Flavour cue</p><p>Product name</p><p>Hero number</p></div>
              </div>
            </div>
            <div className="wide fig">
              {/* client: hover legend lights up the marker on the tub */}
              <LabelAnatomy />
            </div>
            <div className="wide fig">
              <img className="ph r169" src="https://dndesigns.co.in/uploads/pages/necatarpureflat4.jpg" alt="Flat lay of the Nectarpure whey protein tub, lid, scoop of powder and coffee beans" />
            </div>
          </section>

          {/* ---------- the range (sticky stepper) ---------- */}
          <RangeStepper />

          {/* ---------- full-screen iced latte ---------- */}
          <section className="full" data-ch="Iced latte">
            <img src="https://dndesigns.co.in/uploads/pages/necatarpurespill.jpg" alt="Nectarpure Iced Latte whey protein tub beside a Nectarpure shaker, with spilled iced latte reflecting the label and dripping over a white counter" />
          </section>

          {/* ---------- colour ---------- */}
          <section className="chap" data-ch="Colour">
            <div className="col">
              <Head a="The" b="Palette" kw="Colour palette and typography" />
              <p className="st">Close to white, <strong>on purpose.</strong></p>
              <p className="sub">
                DN Designs kept the palette almost silent: mostly white, a band of slate, a line of black, and grey for support. Two typefaces do all the work, TT Wellingtons for names and numbers and Corbert for everything read slowly.
              </p>
            </div>
            <div className="wide">
              <div className="pal">
                {PALETTE.map((c) => (
                  <div
                    key={c.label}
                    style={{
                      '--f': c.f,
                      background: c.bg,
                      ...(c.line ? { boxShadow: 'inset 0 0 0 1px var(--line)' } : {}),
                    }}
                  >
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
              <div className="type">
                <div style={{ fontWeight: 600 }}>Aa<small>TT Wellingtons Bold</small></div>
                <div style={{ fontWeight: 400 }}>Aa<small>Corbert Medium</small></div>
              </div>
            </div>
            <div className="wide fig">
              {/* server component: marquee is pure CSS */}
              <CascadeMarquee />
            </div>
          </section>

          {/* ---------- pour reveal (client) ---------- */}
          <PourReveal
            src="https://dndesigns.co.in/uploads/pages/necatarpurepour.jpg"
            alt="Hand pouring Nectarpure Iced Latte whey protein shake from a white jug into a white cup, with a steel protein scoop and coffee beans in warm sunlight"
          />

          {/* ---------- out there ---------- */}
          <section className="chap" data-ch="Out there">
            <div className="col">
              <Head a="Out" b="There" kw="The brand in use" />
              <p className="st">On a floor full of black kit, <strong>it is the brightest thing in the room.</strong></p>
              <p className="sub">
                DN Designs took the identity past the tub, into gym kit, lockers, desks and athlete passes. Every touchpoint follows the same rule: white first, one black line, the mark in its place.
              </p>
            </div>
            <div className="wide fig">
              <img className="ph r169" src="https://dndesigns.co.in/uploads/pages/necatarpureathlete.jpg" alt="Woman in white and slate activewear holding the Nectarpure whey protein tub at her hip in warm light" />
            </div>
            <div className="wide fig duo">
              <img className="ph r45 up" src="https://dndesigns.co.in/uploads/pages/necatarpurelocker.jpg" alt="Nectarpure protein tub and shaker in an open grey gym locker" />
              <img className="ph r45" src="https://dndesigns.co.in/uploads/pages/necatarpuredesk.jpg" alt="Man at a desk with an iced protein shake and the Nectarpure tub" />
            </div>
            <div className="col fig">
              <img className="ph r45 pass" src="https://dndesigns.co.in/uploads/pages/necatarpurepass.jpg" alt="Athlete in white training wear with a plain Nectarpure lanyard pass" />
              <p className="cap">The athlete pass. White card, black logo, a name. Nothing else.</p>
            </div>
          </section>

          {/* ---------- the shoot ---------- */}
          <section className="chap" data-ch="The shoot">
            <div className="col">
              <Head a="The" b="Shoot" kw="Protein photography direction" />
              <p className="st">Real days, <strong>not studio days.</strong></p>
              <p className="sub">
                DN Designs directed the photography around the hours Nectarpure is actually used: the early run, the gym hour, the scoop before work. Hard sun, real sweat and muted backdrops. The tub is never posed as a trophy. It sits where a person would put it down.
              </p>
              <div className="dir">
                <div><h3>Light</h3><p>Hard sun, one long shadow. No studio gloss.</p></div>
                <div><h3>People</h3><p>Real skin, real sweat, caught mid-move.</p></div>
                <div><h3>Product</h3><p>Small in frame, label straight, never the hero pose.</p></div>
              </div>
            </div>

            <div className="hero">
              <img src="https://dndesigns.co.in/uploads/pages/necatarpuresteps.jpg" alt="Man tying his trainer on pale stadium steps in early morning sun" />
              <div className="card">
                <small>6:40 am</small>
                <p>Before the city wakes. <strong>Before the laptop opens.</strong></p>
              </div>
            </div>

            {SHOOT_GROUPS.map((g) => (
              <div key={g.n}>
                <div className="eg">
                  {g.imgs.map((im) => <img key={im.src} src={im.src} alt={im.alt} />)}
                </div>
                <div className="egl"><span>{g.label}</span><span>{g.n}</span></div>
              </div>
            ))}
          </section>

          {/* ---------- the box ---------- */}
          <section className="chap" data-ch="The box">
            <div className="col">
              <Head a="The" b="Box" kw="D2C unboxing kit" />
              <p className="st">Opened once. <strong>Remembered every scoop.</strong></p>
              <p className="sub">
                DN Designs carried the label system into the D2C mailer: a slate box, one white line inside the lid, and a white insert that holds the tub, shaker, scoop and welcome card in one row. The box opens in the same order the label reads.
              </p>
            </div>
            <div className="wide fig">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/necatarpurebox.jpg" alt="Open slate grey Nectarpure mailer box with a whey protein tub, shaker, scoop and welcome card in a white insert" />
            </div>
          </section>

          {/* ---------- the feed ---------- */}
          <section className="chap" data-ch="The feed">
            <div className="col">
              <Head a="The" b="Feed" kw="Social media and launch assets" />
              <p className="st">Facts first. <strong>Then the feeling.</strong></p>
              <p className="sub">
                DN Designs set one rule for every post: one photo, one fact, one line, in the label&apos;s own type. Science reads as short sentences, never as a chart, so even the information-heavy posts stay quiet.
              </p>
            </div>

            <p className="wide fig fcap">Before launch: three teasers</p>
            <div className="wide feed">
              <div className="tile">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpu3egwdjredish.jpg" alt="Nectarpure launch teaser social post: whey protein powder and probiotics in glass dishes" style={{ objectPosition: '50% 8%' }} />
                <Wm />
                <p className="tx">Something lighter <strong>is coming.</strong></p>
              </div>
              <div className="tile tsl">
                <Wm />
                <span className="big">Real?</span>
                <p className="tx">Whey that doesn&apos;t sit heavy. <strong>Really.</strong></p>
              </div>
              <div className="tile">
                <Wm />
                <span className="big">03</span>
                <p className="tx">days until the <strong>white tub lands.</strong></p>
              </div>
            </div>

            <p className="wide fcap" style={{ marginTop: 56 }}>After launch: one fact per post</p>
            <div className="wide feed">
              <div className="tile pt">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpurehold.jpg" alt="Nectarpure social media post: man holding the whey protein tub and an iced protein shake, 25 g protein per scoop" />
                <Wm />
                <p className="tx"><strong>25 g protein</strong><br />in every scoop.</p>
              </div>
              <div className="tile tsl">
                <Wm />
                <span className="big">BC30<sup>™</sup></span>
                <p className="tx">Probiotics and digestive enzymes, <strong>so it sits light.</strong></p>
              </div>
              <div className="tile pt">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpuredrink.jpg" alt="Nectarpure social media post: woman drinking a protein shake after a run, easy on the gut" />
                <Wm />
                <p className="tx">Easy on the gut. <strong>All day.</strong></p>
              </div>
              <div className="tile">
                <Wm />
                <p className="ls"><span>No amino spiking.</span><span>No added sugar.</span><span>No banned substances.</span></p>
                <p className="tx">What we leave out <strong>matters too.</strong></p>
              </div>
              <div className="tile pt">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpurescoop.jpg" alt="Nectarpure social media post: scoop of whey protein poured into a shaker" />
                <Wm />
                <p className="tx">One scoop. Cold milk. <strong>Shake.</strong></p>
              </div>
              <div className="tile pt">
                <img src="https://dndesigns.co.in/uploads/pages/necatarpuresteps.jpg" alt="Nectarpure social media post: man tying his shoe on stadium steps after work" style={{ objectPosition: '72% 50%' }} />
                <Wm />
                <p className="tx">Clock out. <strong>Show up for yourself.</strong></p>
              </div>
            </div>
          </section>

          {/* ---------- positioning banner ---------- */}
          <section className="shift" data-ch="Positioning">
            <div className="sh">
              <img src="https://dndesigns.co.in/uploads/pages/necatarpureshift.jpg" alt="After work: a man in a loosened tie pushes a weighted sled across an outdoor concrete court at sunset, his laptop bag, blazer and a Nectarpure Fusion whey protein tub on the ledge behind him" />
              <div className="sht">
                <h2 className="shh">Clock out.<br /><strong>Show up for yourself.</strong></h2>
                <p className="shb">The everyday whey for people who work a full day and still train after it.</p>
              </div>
            </div>
          </section>

          {/* ---------- the work ---------- */}
          <section className="chap" data-ch="The work">
            <div className="col">
              <Head a="The" b="Work" kw="What DN Designs delivered" />
              <p className="st">One idea, <strong>carried through six pieces of work.</strong></p>
              <ol className="dl">
                <li>Brand strategy and positioning</li>
                <li><a href="https://dndesigns.co.in/logo-designing" className="inter-linikng-nectarpure">Logo design</a></li>
                <li><a href="https://dndesigns.co.in/brand-identity-design-services" className="inter-linikng-nectarpure">Brand identity</a> and brand guidelines</li>
                <li><a href="https://dndesigns.co.in/packaging-design" className="inter-linikng-nectarpure">Supplement packaging design</a>: label and tub for Fusion Max Whey and Creatine</li>
                <li>Product photography direction</li>
                <li>3D product film</li>
              </ol>
              <p className="sub" style={{ marginTop: 40 }}>
                The Nectarpure packaging was featured on <a href="https://packagingoftheworld.com/2025/08/nectarpure.html" rel="noopener" className="inter-linikng-nectarpure">Packaging of the World</a>.
              </p>
            </div>
          </section>

          {/* ---------- FAQ ---------- */}
          <section className="chap" data-ch="Questions">
            <div className="col">
              <Head a="Good" b="Questions" kw="FAQ" />
              {/* <div className="faq">
                {FAQS.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div> */}
              <FaqAccordion items={FAQS} />
            </div>
          </section>

          {/* ---------- contact ---------- */}
          <section className="chap cta" data-ch="Contact">
            <div className="col">
              <Head a="Your" b="Brand" kw="Supplement branding and packaging design agency, India" />
              <p className="st">Building a protein or supplement brand? <strong>Let&apos;s talk.</strong></p>
              <p className="sub">
                DN Designs builds brand identity and packaging for protein, sports nutrition, nutraceutical and FMCG brands, from strategy to the final printed pack. Tell us about your product and we&apos;ll come back with an approach and a quote.
              </p>
              <div className="ctab">
                <a className="btn" href="https://dndesigns.co.in/contact-us">Start a project</a>
                <a className="btn o" href="https://wa.me/9416011100" rel="noopener">WhatsApp us</a>
              </div>
            </div>
          </section>

          {/* ---------- end ---------- */}
          <section className="end col" data-ch="Nectarpure">
            <div>
              <div className="lk big"><b>NECTAR</b><i>PURE</i></div>
              <div className="descr">Premier nutrition</div>
            </div>
            <div className="next">
              <span>Next</span>
              <a href="https://dndesigns.co.in/case-studies/1am">1 AM</a>
            </div>
          </section>
          </div>
        </main>
      

    </div>
  );
}
