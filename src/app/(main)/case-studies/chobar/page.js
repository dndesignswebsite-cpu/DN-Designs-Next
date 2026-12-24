export const dynamic = "force-dynamic";
export const revalidate = 0;

/* eslint-disable @next/next/no-img-element */
import './chobar-case-study.css';

// ---- client components (video clips, scroll + click logic live in these) ----
import ChobarShell from '@/Components/ChobarCaseStudy/ChobarShell';
import Clip from '@/Components/ChobarCaseStudy/Clip';
import DrawSection from '@/Components/ChobarCaseStudy/DrawSection';
import PaletteSlide from '@/Components/ChobarCaseStudy/PaletteSlide';
import LogoVersions from '@/Components/ChobarCaseStudy/LogoVersions';
import Cassette from '@/Components/ChobarCaseStudy/Cassette';
import FaqAccordion from '@/Components/ChobarCaseStudy/FaqAccordion';
// ---- server component + data ----
import ChobarDefs from '@/Components/ChobarCaseStudy/ChobarDefs';
import { FAQS } from '@/Components/ChobarCaseStudy/data';


import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";


// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/chobar", null, false);
  } catch (error) {
    return {
      title: "Chobar case study",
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
          pageData = await getPageById("case-studies/chobar", null, true);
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
          key={`schema-page-${pageData._id || "case-studies/chobar"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}
      
    <ChobarShell>
      <ChobarDefs />

      <div>
        <section id="top">
          <Clip
            names={{ d: "https://dndesigns.co.in/uploads/videos/chobar-case-study-video-dawn.mp4", m: "https://dndesigns.co.in/uploads/videos/chobar-case-study-video-tall.mp4" }}
            source={{ media: "(max-width:760px),(max-aspect-ratio:1/1)", srcSet: "https://dndesigns.co.in/uploads/pages/chobar-case-study-tall.webp" }}
            img={{
              src: "https://dndesigns.co.in/uploads/pages/chobar-case-study-dawn.webp",
              width: 2100,
              height: 1181,
              alt: "The Chobar can on a brick wall beside a wheat field at dawn",
              fetchPriority: "high",
            }}
          />
          <h1><span lang="pa">ਚੋਬਰ</span><span className="vh"> Chobar: energy drink packaging design and branding case study</span></h1>
          <div className="under">
            <p className="kadd">
              <svg viewBox="0 0 2309.75 277.25" role="img" aria-label="Kadd diye grari?"><use href="#chKadd" /></svg>
            </p>
            <p>A productivity drink that walks out of Punjab.</p>
          </div>
        </section>
        <dl className="facts">
          <div>
            <dt>Client</dt>
            <dd>Truechobar Pvt. Ltd.</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>Productivity drink, 250 ml can</dd>
          </div>
          <div>
            <dt>Work</dt>
            <dd>Brand identity, packaging, merchandise, UI/UX</dd>
          </div>
          <div>
            <dt>Home</dt>
            <dd>Punjab, India</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>2026</dd>
          </div>
        </dl>
        <p className="intro">
          Chobar is a zero-sugar productivity drink from Punjab, made for a shelf full of loud energy drinks. DN Designs created its bilingual logo, brand identity and can design, then carried the same drawing onto packs and clothing.
        </p>
        <section className="sec" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
          <h2>Chobar is a surname. We treated it as a type of person.</h2>
          <p className="lead">Works hard. Stays loyal. Leads quietly.</p>
          <div className="faces">
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-face-window.webp" width="1400" height="1750" alt="Punjabi man in a mustard turban looking through a cobalt village window with a Chobar can over one eye" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-face-trunk.webp" width="1400" height="1750" alt="Six Chobar cans on a steel trunk among old bricks in crimson light, a friend in a checked chadra beside them" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-face-truck.webp" width="1400" height="1750" alt="Punjabi woman in a yellow suit leaning on a painted truck with a Chobar can" loading="lazy" />
          </div>
        </section>
        <section className="sec" style={{ paddingTop: "0", paddingBottom: "clamp(32px,4vw,64px)" }}>
          <h2>Before this can, we let a few go.</h2>
        </section>
        <div className="bleed wide board">
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-sketch-logos.webp" width="2400" height="1350" alt="Pen sketches of the rejected Chobar logos and lettering, with the brush version circled and a rough can beside them" loading="lazy" />
        </div>
        <div className="bleed wide board" style={{ margin: "var(--gap) 0 clamp(72px,10vw,170px)" }}>
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-sketch-cans.webp" width="2400" height="1350" alt="Tablet showing line sketches of four rejected Chobar cans: boombox, peace signs, phulkari wrap and crossing roads" loading="lazy" />
        </div>
        <section className="sec ch" style={{ paddingTop: "0" }}>
          <article className="txt">
            <div className="t">
              <h3>Energy drinks shout.</h3>
              <p>This one stands still. A cream label, one drawing and plenty of empty sky.</p>
            </div>
          </article>
          <article>
            <img className="one" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-toss.webp" style={{ "--m": "38%" }} width="2100" height="1181" alt="Chobar can tossed in front of a painted Punjabi truck" loading="lazy" />
            <div className="t">
              <h3>Punjab is easy to turn into a cliché.</h3>
              <p>So the pack has no dancers, no trucks and no turban. Just a man, seen from behind, on his way.</p>
            </div>
          </article>
          <article>
            <img className="one" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-macro.webp" width="2100" height="1181" style={{ "--m": "50%" }} alt="Close view of the top of the can, with the Punjabi name in the skyline" loading="lazy" />
            <div className="t">
              <h3>Two scripts had to share one slim can.</h3>
              <p>ਚੋਬਰ lives inside the drawing. CHOBAR is brushed across the bottom.</p>
            </div>
          </article>
          <article>
            <img className="one" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-door.webp" width="1400" height="1751" style={{ aspectRatio: "5/4", objectFit: "cover", objectPosition: "50% 74%" }} alt="Chobar can on the step of an old haveli" loading="lazy" />
            <div className="t">
              <h3>The village and the city both had to own it.</h3>
              <p>One road joins them, so nobody has to pick a side.</p>
            </div>
          </article>
        </section>
        <DrawSection />
        <section className="sec">
          <ul className="read">
            <li>
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-z-wheat.jpg" width="480" height="640" alt="" loading="lazy" />
              <span lang="pa">ਕਣਕ</span>
              Wheat, where he starts.
            </li>
            <li>
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-z-road.jpg" width="480" height="640" alt="" loading="lazy" />
              <span lang="pa">ਰਾਹ</span>
              The road, never straight.
            </li>
            <li>
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-z-man.jpg" width="480" height="640" alt="" loading="lazy" />
              <span lang="pa">ਚੋਬਰ</span>
              No face, so he can be anyone.
            </li>
            <li>
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-z-city.jpg" width="420" height="560" alt="" loading="lazy" />
              <span lang="pa">ਸ਼ਹਿਰ</span>
              The world’s cities on one skyline.
            </li>
          </ul>
          <h2 style={{ marginTop: "clamp(96px,12vw,200px)" }}>The palette is what he is wearing, and where he is walking.</h2>
          <PaletteSlide />
        </section>
        <section className="sec logo">
          <h2>The logo took one day and six tries.</h2>
          <LogoVersions />
        </section>
        <div className="bleed wide">
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-mural.webp" width="2100" height="1181" alt="Sign painter finishing the Chobar logo on a village wall" loading="lazy" />
        </div>
        <div className="two" style={{ paddingTop: "var(--gap)" }}>
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-print.webp" width="2100" height="1181" alt="The Chobar logo screen printed on cotton" loading="lazy" />
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-shop.webp" width="2100" height="1181" alt="The Chobar logo as a lit shop sign" loading="lazy" />
        </div>
        <section className="sec can" style={{ marginTop: "var(--gap)" }}>
          <div>
            <h2>One can. Nothing to add.</h2>
            <dl>
              <div>
                <dt>Top band</dt>
                <dd>Roots &amp; Routes, in his two colours.</dd>
              </div>
              <div>
                <dt>Middle</dt>
                <dd>The drawing, with ਚੋਬਰ standing in the skyline.</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>The brush name, then two plain words: productivity drink.</dd>
              </div>
            </dl>
            <a className="go" href="#talk">Plan your drink can</a>
          </div>
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-front-dhd.webp" width="579" height="1500" alt="Front of the final Chobar can" loading="lazy" />
          <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-back.webp" width="579" height="1500" alt="Back of the final Chobar can" loading="lazy" />
        </section>
        <Cassette />
        <section className="part">
          <div className="ph">
            <h2 lang="pa">ਸਵੇਰ</h2>
            <p>Morning</p>
          </div>
          <div className="bleed">
            <Clip
              name="https://dndesigns.co.in/uploads/videos/chobar-case-study-video-drive.mp4"
              img={{
                src: "https://dndesigns.co.in/uploads/pages/chobar-case-study-dash.webp",
                width: 2100,
                height: 1181,
                style: { "--m": "36%" },
                alt: "Chobar can on a truck dashboard, wheat fields ahead",
                loading: "lazy",
              }}
            />
          </div>
          <div className="row r2">
            <div className="f p">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-glasses.webp" width="1400" height="1751" alt="Woman in amber glasses at a blue table with a Chobar can and three glasses of chilled Chobar" loading="lazy" />
            </div>
            <div className="f">
              <img className="w" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-radio.webp" width="2100" height="1181" alt="Chobar can beside an old cassette player" loading="lazy" />
            </div>
          </div>
          <div className="bleed face">
            <picture>
              <source media="(max-width:760px)" srcSet="https://dndesigns.co.in/uploads/pages/chobar-case-study-yaar3.webp" />
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-yaar-wide.webp" width="2100" height="1181" alt="Laughing man in a red turban holding up a Chobar can, his three friends on the canal bridge behind him" loading="lazy" />
            </picture>
          </div>
        </section>
        <section className="part noon">
          <div className="ph">
            <h2 lang="pa">ਦੁਪਹਿਰ</h2>
            <p>Noon</p>
          </div>
          <div className="bleed">
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-dhaba-thali.webp" width="2100" height="1181" style={{ "--m": "36%" }} alt="Chobar can on a steel thali with parathas and a glass of chilled Chobar at a highway dhaba" loading="lazy" />
          </div>
          <div className="row r1">
            <div className="f">
              <img className="w" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-hands.webp" width="2100" height="1181" alt="Four hands meeting with Chobar cans over a red durrie" loading="lazy" />
            </div>
            <div className="f p">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-arms.webp" width="1400" height="1751" alt="Hands in bangles and kadas reaching for a Chobar can" loading="lazy" />
            </div>
          </div>
          <div className="bleed tub">
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-ice-tub.webp" width="2560" height="1097" alt="Punjabi woman in glass bangles lifting a cold Chobar can out of a steel tub of ice" loading="lazy" />
          </div>
        </section>
        <section className="part eve">
          <div className="ph">
            <h2 lang="pa">ਸ਼ਾਮ</h2>
            <p>Evening</p>
          </div>
          <div className="bleed">
            <Clip
              name="https://dndesigns.co.in/uploads/videos/chobar-case-study-video-kite.mp4"
              img={{
                src: "https://dndesigns.co.in/uploads/pages/chobar-case-study-kite.webp",
                width: 2100,
                height: 1181,
                style: { "--m": "30%" },
                alt: "Chobar can and a kite spool on a rooftop at sunset",
                loading: "lazy",
              }}
            />
          </div>
          <div className="row r2">
            <div className="f p">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-bhangra.webp" width="1400" height="1751" alt="Bhangra dancers leaping behind a Chobar can" loading="lazy" />
            </div>
            <div className="f">
              <img className="w" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-dhol.webp" width="2100" height="1181" alt="Dhol player beside a Chobar can" style={{ objectPosition: "80% 50%" }} loading="lazy" />
            </div>
          </div>
          <div className="row r1" style={{ paddingTop: "0" }}>
            <div className="f">
              <img className="w" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-fridge.webp" width="2000" height="1599" style={{ objectPosition: "58% 50%" }} alt="Chobar can standing on other drinks in an open fridge door" loading="lazy" />
            </div>
            <div className="f p">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-boombox.webp" width="1400" height="1751" alt="Chobar can beside a boombox, microphone, gold chain and aviators on a velvet table" loading="lazy" />
            </div>
          </div>
        </section>
        <section className="part dark">
          <div className="ph">
            <h2 lang="pa">ਰਾਤ</h2>
            <p>Night</p>
          </div>
          <div className="bleed">
            <Clip
              name="https://dndesigns.co.in/uploads/videos/chobar-case-study-video-gig.mp4"
              img={{
                src: "https://dndesigns.co.in/uploads/pages/chobar-case-study-gig.webp",
                width: 2100,
                height: 1181,
                style: { "--m": "12%" },
                alt: "Chobar can on a speaker at a Punjabi hip-hop night",
                loading: "lazy",
              }}
            />
          </div>
          <div className="row r1">
            <div className="f">
              <img className="w" src="https://dndesigns.co.in/uploads/pages/chobar-case-study-ice.webp" width="2100" height="1181" alt="Chobar cans in a tub of ice at a village fair" loading="lazy" />
            </div>
            <div className="f p">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-bike.webp" width="1400" height="1751" alt="Chobar can on a motorcycle seat by a canal" loading="lazy" />
            </div>
          </div>
        </section>
        <div className="bleed wide board">
          <Clip
            name="https://dndesigns.co.in/uploads/videos/chobar-case-study-video-board.mp4"
            img={{
              src: "https://dndesigns.co.in/uploads/pages/chobar-case-study-board.webp",
              width: 1920,
              height: 1080,
              alt: "Chobar brand board in motion: a gear turns the day from morning to night while the can spins and the tiles change size",
              loading: "lazy",
            }}
          />
        </div>
        <section className="sec">
          <h2>Then he takes the road with him.</h2>
          <div className="packs">
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-pack.webp" width="1400" height="1751" alt="Chobar pack of four tied to a bicycle" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-tee-full.webp" width="1400" height="1751" alt="Man in a T-shirt printed all over with the Chobar artwork, skyline to hem" loading="lazy" />
            <div className="c k">
              <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-pack4.webp" width="900" height="1007" alt="Chobar pack of four" loading="lazy" />
            </div>
          </div>
        </section>
        <section className="sec how">
          <h2>How we designed a drink brand from Punjab.</h2>
          <div className="steps">
            <div>
              <h3>The brief</h3>
              <p>
                Truechobar wanted a clean, functional drink that young Punjab would be proud to hold. It had to stand beside the big energy drink brands without copying them: less noise, more confidence and no postcard Punjab.
              </p>
            </div>
            <div>
              <h3>Brand identity</h3>
              <p>
                Everything grows from one person. A chobar works hard, stays loyal and leads quietly, so the brand does too. One man, one road, five colours from his clothes and his fields, and one line: Kadd diye grari?
              </p>
            </div>
            <div>
              <h3>Punjabi logo design</h3>
              <p>Six versions took the name from two stacked scripts to one rough brush mark. ਚੋਬਰ belongs to the place. CHOBAR is the one you read across a shop.</p>
            </div>
            <div>
              <h3>Can design</h3>
              <p>
                A slim can gives you very little room. The front keeps one drawing, two scripts and two plain words. The back holds the ingredients, nutrition table, FSSAI details and daily limit, so the front can stay calm.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section id="end">
        <img src="https://dndesigns.co.in/uploads/pages/chobar-case-study-tail.webp" width="2100" height="1181" alt="The Chobar logo painted on the back of a truck at dusk" loading="lazy" />
      </section>

      <section className="sec faq" id="faq">
        <h2>Before you design your own drink.</h2>
        <div>
          <FaqAccordion items={FAQS} />
          <p className="more">Read more on <a href="https://dndesigns.co.in/blog/energy-drink-packaging-design">energy drink packaging design</a> and <a href="https://dndesigns.co.in/blog/beverage-packaging-design">beverage packaging design</a>.</p>
        </div>
      </section>

      <section className="talk" id="talk">
        <h2>Building a drink with roots?</h2>
        <div>
          <p className="ask">Tell us three things: what the drink is, the can or bottle size, and when you want to launch.</p>
          <a className="go" href="https://dndesigns.co.in/contact-us">Talk to DN Designs</a>
          <p><a href={"mailto:info@dndesigns.co.in?subject=Packaging%20design%20for%20my%20drink&body=The%20drink%3A%0ACan%20or%20bottle%20size%3A%0ALaunch%20date%3A"}>info@dndesigns.co.in</a><a href="tel:+919416011100">+91 94160 11100</a></p>
        </div>
      </section>

      <div className="cred">
        <h2 className="kadd">
          <svg viewBox="0 0 2309.75 277.25" role="img" aria-label="Kadd diye grari?"><use href="#chKadd" /></svg>
        </h2>
        <p>Brand identity, packaging, merchandise and UI/UX by DN Designs for Truechobar Pvt. Ltd., Punjab.</p>
        <div className="nv" role="navigation" aria-label="More from DN Designs"><a href="https://dndesigns.co.in/case-studies/1am">1 AM cold coffee case study</a><a href="https://dndesigns.co.in/case-studies/nectarpure">Nectarpure case study</a><a href="https://dndesigns.co.in/packaging-design">Packaging design</a><a href="https://dndesigns.co.in/brand-identity-design-services">Brand identity design</a></div>
      </div>
    </ChobarShell>
    </>
  );
}
