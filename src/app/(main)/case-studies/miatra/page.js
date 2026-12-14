export const dynamic = "force-dynamic";
export const revalidate = 0;


/* eslint-disable @next/next/no-img-element */
import './miatra-case-study.css';

// ---- client components (hover / scroll / click logic lives in these) ----
import CrownBar from '@/Components/MiatraCaseStudy/CrownBar';
import PackAnatomy from '@/Components/MiatraCaseStudy/PackAnatomy';
import FaqAccordion from '@/Components/MiatraCaseStudy/FaqAccordion';
// ---- server component + data ----
import MiatraDefs from '@/Components/MiatraCaseStudy/MiatraDefs';
import { FAQS } from '@/Components/MiatraCaseStudy/data';

import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";



// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/miatra", null, false);
  } catch (error) {
    return {
      title: "Miatra Case Study",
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
        pageData = await getPageById("case-studies/miatra", null, true);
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
    <div className="mt">

        {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/miatra"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      {/* hidden SVG symbols: lotus + arch */}
      <MiatraDefs />

      {/* client: teal crown band. Sits under the main site header, sticks to the top on scroll */}
      <CrownBar />

      <main>
        <section className="cover" data-ch="Miatra">
          <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studycover.webp" alt="The Miatra range by DN Designs: roasted makhana paper cans in Himalayan Salt, Honey Chilli, Peri Peri and Smoky BBQ in 80 g and 50 g, with Kesar Pista and Nariyal Delite makhana kheer mix pouches, on teal plinths with brass bowls of makhana and kheer" fetchPriority="high" />
          <a className="cdown" href="#start" aria-label="Scroll to the case study">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </a>
        </section>
        <section className="open col" id="start" data-ch="Miatra">
          <h1 className="kick">Makhana branding and packaging design</h1>
          <svg className="mark" viewBox="0 0 100 84" aria-hidden="true"><use href="#mtLotus" /></svg>
          <div className="word">miatra</div>
          <p className="lede">A roasted makhana brand that carries Mithila, the home of makhana and of Madhubani art, onto a modern shelf.</p>
          <ul className="tags">
            <li>Strategy</li>
            <li>Research</li>
            <li>Name story</li>
            <li>Identity</li>
            <li>Packaging</li>
            <li>Illustration</li>
            <li>Photography</li>
            <li>Retail and social</li>
          </ul>
          <div className="facts"><span>Snacks and makhana, India</span><span>Roasted Makhana in four flavours</span><span>Makhana Kheer Mix</span></div>
        </section>
        <div className="wide mrule" aria-hidden="true" />
        <section className="full" data-ch="Mithila">
          <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyhero.jpg" alt="Miatra roasted makhana Peri Peri can on a sunlit mud ledge in front of a Madhubani lotus and fish wall painting in Mithila" loading="lazy" className="madhubani-lotus-and-fish-img"/>
        </section>
        <section className="chap" data-ch="Origin story">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Makhana brand story
              </span>
              <span className="t">A healthy snack that tastes of somewhere.</span>
            </h2>
            <p className="sub">
              Miatra makes roasted makhana and makhana kheer for people aged 22 to 40 and their families. The brief: an identity and packaging that hold culture, health and modern life in one glance, and grow across flavours.
            </p>
          </div>
          <div className="wide fig name">
            <div className="nm"><span className="serif">mita</span><small>measured, in balance</small></div>
            <i>+</i>
            <div className="nm"><span className="serif">āhāra</span><small>food, nourishment</small></div>
            <i>=</i>
            <div className="nm on"><span className="serif">Mitahara</span><small>the Sanskrit principle of eating in moderation</small></div>
            <i>→</i>
            <div className="nm wm"><span className="serif">miatra</span><small>tradition, nourishment and measured joy</small></div>
          </div>
          <div className="col">
            <div className="rows">
              <div>
                <h3>The problem</h3>
                <p>Every makhana brand says &quot;healthy&quot; the same way. The snack is chosen with logic, not with feeling.</p>
              </div>
              <div>
                <h3>The scope</h3>
                <p>
                  Research, name story, logo, two packaging directions, four-flavour can range in two sizes, kheer mix pouch, guidelines, photography, retail and social.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="chap" data-ch="Research">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Food brand research
              </span>
              <span className="t">Three places to look before drawing anything.</span>
            </h2>
          </div>
          <div className="wide fig rj">
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyartist.jpg" alt="Madhubani artist's hands painting a double-outlined lotus border with natural pigments" loading="lazy" />
              <figcaption><b>01 Mithila, the place</b>Ponds, harvests, Madhubani walls, Sikki grass, festival food.</figcaption>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyshelf.jpg" alt="Supermarket shelf of pale makhana pouches with Miatra cans standing out" loading="lazy" />
              <figcaption><b>02 The category</b>The snack aisle and quick-commerce apps, pack by pack.</figcaption>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studydesk.jpg" alt="Hand reaching into a bowl of peri peri makhana at a work desk beside a Miatra can" loading="lazy" />
              <figcaption><b>03 The people</b>Desk snackers, families and gifters, and what makes them reach for a pack.</figcaption>
            </figure>
          </div>
        </section>
        <section className="chap" data-ch="Mithila">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Mithila makhana, a visual atlas
              </span>
              <span className="t">Makhana and Madhubani grow in the same ponds.</span>
            </h2>
            <p className="sub">
              Most of India&apos;s makhana is harvested in Mithila, north Bihar, and Mithila Makhana carries a GI tag. The same villages gave India Madhubani painting. DN Designs built the brand from what this place already looks like.
            </p>
          </div>
          <div className="wide fig atlas">
            <figure className="a1">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studypond.jpg" alt="Farmer harvesting makhana from a misty pond of giant leaves in Mithila at sunrise" loading="lazy" />
              <figcaption>The harvest, waist-deep at dawn</figcaption>
            </figure>
            <figure className="a2">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studypopping.jpg" alt="Makhana seeds being roasted in a large iron kadhai over a wood fire and popped by hand in a shed in Darbhanga" loading="lazy" />
              <figcaption>Roasted and popped by hand</figcaption>
            </figure>
            <figure className="a3">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studywallpaint.jpg" alt="Woman painting a Madhubani Kohbar mural of lotus and fish on the mud wall of her home in Mithila" loading="lazy" />
              <figcaption>Madhubani, painted on home walls</figcaption>
            </figure>
            <figure className="a4">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysupa.jpg" alt="Freshly popped makhana in a woven bamboo winnowing tray on a mud courtyard" loading="lazy" />
              <figcaption>Winnowed in a bamboo supa</figcaption>
            </figure>
            <figure className="a5">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysikki.jpg" alt="Hands weaving golden Sikki grass into a basket, with Sikki elephant and fish figurines" loading="lazy" />
              <figcaption>Sikki, Mithila&apos;s golden grass craft</figcaption>
            </figure>
            <figure className="a6">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studypagpaan.webp" alt="Red Mithila paag headgear, paan leaves in a brass box and a brass bowl of makhana" loading="lazy" />
              <figcaption>Pag, paan, makhan</figcaption>
            </figure>
          </div>
          <div className="col">
            <blockquote className="pq"><span className="serif">&quot;Pag, paan aur makhan.&quot;</span><small>The Maithil saying for what makes Mithila itself: the paag headgear, paan and makhana. In Mithila, makhana is not a health food. It is identity.</small></blockquote>
          </div>
          <section className="pano" aria-label="Boatman on a makhana pond at dusk">
            <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyboatman.webp" alt="A boatman poling through a vast makhana pond at dusk in Mithila, silhouetted against an orange and teal sky" loading="lazy" />
          </section>
          <div className="col">
            <div className="tr">
              <div><span className="h">What Madhubani does</span><i /><span className="h">What the Miatra pack does</span></div>
              <div><span><b>Double outlines</b>Every form drawn twice.</span><i>→</i><span><b>Gold double keylines</b>On the arch and borders.</span></div>
              <div><span><b>Borders frame everything</b></span><i>→</i><span><b>A lotus crown border</b>Closes the top of every pack.</span></div>
              <div><span><b>The lotus</b>Prosperity and the pond itself.</span><i>→</i><span><b>The lotus mark</b>Five petals on the wordmark.</span></div>
              <div><span><b>Line fills (kachni)</b>Hatching, not shading.</span><i>→</i><span><b>Hatched flavour art</b>Chillies, salt, honey, skewers.</span></div>
              <div><span><b>Natural pigments</b></span><i>→</i><span><b>An earth palette</b>Teal, chilli, gold, cream.</span></div>
            </div>
          </div>
        </section>
        <section className="qa" data-ch="Quality">
          <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysorting.webp" alt="Aerial view of a makhana grading yard in Mithila: villagers sort popped makhana by size on long bamboo mats, beside a lotus pond" loading="lazy" />
          <div className="qcard">
            <span className="qk">Sorted before it is sealed</span>
            <h2>Every pop, graded by hand.</h2>
            <p>
              In Mithila, popped makhana is spread on bamboo mats and graded by size, one sieve at a time. Miatra&apos;s promise of quality starts in yards like this one.
            </p>
            <p>
              DN Designs built the brand from this yard outward: the teal, the gold and the arch all start with the place and the hands that grade the makhana.
            </p>
          </div>
        </section>
        <section className="chap" data-ch="Insights">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Consumer insights for a snack brand
              </span>
              <span className="t">Three questions. Three answers.</span>
            </h2>
          </div>
          <div className="wide fig qs">
            <div>Can a healthy snack be craved, not just counted?</div>
            <div>How do we show where makhana comes from without making a souvenir?</div>
            <div>Can one system carry a savoury can and a dessert pouch?</div>
          </div>
          <div className="wide ins">
            <div className="i1">
              <b>Consumer insight</b>
              <p className="serif">People eat makhana because they should. Nobody has given them one they simply want.</p>
            </div>
            <div className="i2">
              <b>Cultural truth</b>
              <p className="serif">In Mithila, makhana isn&apos;t a health food. It is part of who people are.</p>
            </div>
            <div className="i3">
              <b>Brand belief</b>
              <p className="serif">Mitahara isn&apos;t eating less. It is eating well, and enjoying every bite.</p>
            </div>
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyshelf.jpg" alt="Supermarket shelf of pale makhana pouches with three teal and red Miatra roasted makhana cans standing out in the middle" loading="lazy" />
            <p className="cap">The gap on the shelf: pale &quot;healthy&quot; pouches everywhere, and nothing that says where makhana comes from.</p>
          </div>
          <div className="col" />
        </section>
        <section className="chap" data-ch="Two directions">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Packaging design directions
              </span>
              <span className="t">One lotus, taken to opposite ends.</span>
            </h2>
            <p className="sub">
              DN Designs always presents two directions, built from the same idea but pushed to opposite ends, so a founder chooses with both extremes in front of them. For Miatra, the shared idea was the Madhubani lotus. One direction made it a modern emblem on a bold, minimal can. The other let it frame the whole pack in heritage.
            </p>
            <div className="spec" aria-label="Direction 01 sits towards modern and minimal, Direction 02 towards rooted heritage">
              <div className="bar"><span className="pin" style={{ left: "22%", background: "#C8212F" }} /><span className="lab" style={{ left: "22%" }}>Direction 01</span><span className="pin" style={{ left: "80%", background: "var(--teal)" }} /><span className="lab" style={{ left: "80%" }}>Direction 02</span></div>
              <div className="ends"><span>Modern, minimal</span><span>Rooted heritage</span></div>
            </div>
            <div className="cmp">
              <div className="d1">
                <span className="n">Direction 01</span>
                <h3>Snack Loud. Live Light.</h3>
                <dl>
                  <dt>The lotus</dt>
                  <dd>A single emblem crowning the wordmark</dd>
                  <dt>Colour</dt>
                  <dd>Statement red, warm cream and turmeric</dd>
                  <dt>Flavour cue</dt>
                  <dd>Real makhana floating across the can</dd>
                  <dt>Feels like</dt>
                  <dd>A bold modern snack with an Indian accent</dd>
                  <dt>Palette</dt>
                  <dd className="chips"><i style={{ background: "#C8212F" }} /><i style={{ background: "#F3E2C1" }} /><i style={{ background: "#E9A93A" }} /><i style={{ background: "#2F7A73" }} /></dd>
                </dl>
              </div>
              <div className="d2">
                <span className="n">Direction 02</span>
                <h3>Heritage Framed, Flavour Engraved.</h3>
                <dl>
                  <dt>The lotus</dt>
                  <dd>A border across the top and a mark inside an arch</dd>
                  <dt>Colour</dt>
                  <dd>Deep teal, chilli red and fine gold</dd>
                  <dt>Flavour cue</dt>
                  <dd>Chillies drawn in Madhubani line art</dd>
                  <dt>Feels like</dt>
                  <dd>A gift from Mithila, made for today</dd>
                  <dt>Palette</dt>
                  <dd className="chips"><i style={{ background: "#1E4F4D" }} /><i style={{ background: "#D9432B" }} /><i style={{ background: "#C9A55A" }} /><i style={{ background: "#F5EDE0" }} /></dd>
                </dl>
                <span className="pick">Chosen by Miatra</span>
              </div>
            </div>
          </div>
        </section>
        <section className="dir done" data-ch="Direction 01">
          <span className="n">DIRECTION 01</span>
          <h2>Snack Loud. Live Light.<small>The modern Indian snack</small></h2>
        </section>
        <section data-ch="Direction 01">
          <div className="col chap" style={{ paddingTop: "clamp(64px,8vw,110px)" }}>
            <p className="sub" style={{ marginTop: "0" }}>
              This direction balanced now and nostalgia. DN Designs set a Madhubani lotus proud at the top of a minimal red can, with bold lines and clean petals, so the pack reads unmistakably Indian and instantly contemporary. Clean geometry and confident colour kept it fresh; the folk-art lotus kept it rooted.
            </p>
            <div className="kd">
              <div>
                <b>Bold, simple hierarchy</b>
                <p>Brand, product, flavour, benefit. Shoppers clock &quot;Roasted Makhana, Peri Peri&quot; in one glance.</p>
              </div>
              <div>
                <b>A lotus arch</b>
                <p>Culture without clutter. The arch frames the logo and acts as a beacon on a crowded shelf.</p>
              </div>
              <div>
                <b>Real product cues</b>
                <p>Floating makhana trigger taste memory and promise the crunch.</p>
              </div>
              <div>
                <b>Statement red on warm cream</b>
                <p>Red cues heat and appetite; cream steadies the contrast so type reads at a distance.</p>
              </div>
            </div>
          </div>
          <div className="wide fig grid4">
            <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyd1-arch.webp" alt="Direction 01 makhana can: red body, cream top and a white lotus arch on red and turmeric" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyd1-hand.jpg" alt="Hand lifting the Direction 01 Miatra Peri Peri can against red with floating makhana" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyd1-peri.jpg" alt="Two Direction 01 Miatra cans falling past large PERI type on orange" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyd1-chili.jpg" alt="Direction 01 Miatra can resting on a bed of red chillies" loading="lazy" />
          </div>
          <div className="wide">
            <p className="cap">Direction 01, as it was shown in the client presentation.</p>
          </div>
        </section>
        <section className="dir dtwo" data-ch="Direction 02">
          <span className="n">DIRECTION 02 · FINAL</span>
          <h2>Heritage Framed, Flavour Engraved.<small>Tradition, designed anew</small></h2>
        </section>
        <section data-ch="Direction 02">
          <div className="col chap" style={{ paddingTop: "clamp(64px,8vw,110px)" }}>
            <p className="sub" style={{ marginTop: "0" }}>
              This direction puts tradition front and centre. DN Designs ran a lotus Madhubani border across the top of the can and set the logo and product name inside an arch panel. Deep teal blocks and thin gold lines add a warm, premium feel while the layout stays clean. On the red body, the flavour sits beside chillies drawn in Madhubani style, so the arch guides the eye and the art tells you the taste.
            </p>
            <div className="kd">
              <div>
                <b>Lotus Madhubani border</b>
                <p>Drawn from the logo, it crowns the pack and grounds it in Indian craft.</p>
              </div>
              <div>
                <b>Arch panel for hierarchy</b>
                <p>A classic arch frames brand and product name and leads the eye from top to bottom.</p>
              </div>
              <div>
                <b>Madhubani chilli illustration</b>
                <p>Peri Peri is drawn, not photographed: cultural texture that still says the flavour.</p>
              </div>
              <div>
                <b>Premium gold accents</b>
                <p>Fine gold keylines add ceremonial warmth without weighing the pack down.</p>
              </div>
            </div>
            <p className="sub" style={{ marginTop: "44px" }}>
              Miatra chose Direction 02. It was the only one of the two that no other makhana brand could copy, because it is built from where makhana comes from. And it was built to scale: only the illustration and the body colour change per flavour.
            </p>
          </div>
          <div className="wide fig duo">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyhand.jpg" alt="Hand holding the Miatra roasted makhana Peri Peri can against a deep teal wall in hard sunlight" loading="lazy" />
            <img className="ph lo" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyjaali.jpg" alt="Miatra makhana can on a wooden window sill with a steel bowl of makhana and cutting chai, lotus jaali shadows on the wall" loading="lazy" />
          </div>
        </section>
        <section className="chap" data-ch="The mark">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Makhana logo design
              </span>
              <span className="t">From a village wall to a logo.</span>
            </h2>
          </div>
          <div className="wide fig jm">
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studywallpaint.jpg" alt="Madhubani lotus mural being painted on a mud wall" loading="lazy" />
              <figcaption><b>1 Reference</b>Lotuses as Mithila paints them.</figcaption>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysketch.webp" alt="Designer's sketchbook with pencil explorations of a Madhubani lotus logo, swatches and makhana" loading="lazy" />
              <figcaption><b>2 Sketch</b>Dozens of lotuses on paper.</figcaption>
            </figure>
            <figure>
              <div className="lin">
                <svg viewBox="0 0 100 84" aria-hidden="true"><use href="#mtLotus" /></svg>
              </div>
              <figcaption><b>3 Line</b>Five petals, a bowl, a double outline.</figcaption>
            </figure>
            <figure>
              <div className="fin">
                <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studylogo-final.jpg" alt="Final Miatra logo: Madhubani lotus over the miatra wordmark inside a teal arch" loading="lazy" />
              </div>
              <figcaption><b>4 Mark</b>Colour, arch and wordmark.</figcaption>
            </figure>
          </div>
        </section>
        <section className="chap" data-ch="Colour">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Brand colour palette
              </span>
              <span className="t">Every colour was found, not picked.</span>
            </h2>
          </div>
          <div className="wide fig cp">
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studylotuspond.jpg" alt="Teal pond water with lotus leaves and a pink lotus" loading="lazy" />
              <div className="sw" style={{ background: "#1E4F4D", color: "#F5EDE0" }}><b>Mithila Teal</b>#1E4F4D · pond water</div>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyartist.jpg" alt="Bowls of vermilion, turmeric, lamp black and indigo pigment beside a Madhubani painting" loading="lazy" />
              <div className="sw" style={{ background: "#D9432B", color: "#F5EDE0" }}><b>Chilli Red</b>#D9432B · vermilion pigment</div>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysikki.jpg" alt="Golden Sikki grass being woven" loading="lazy" />
              <div className="sw" style={{ background: "#C9A55A", color: "#1B2E2D" }}><b>Temple Gold</b>#C9A55A · Sikki grass and brass</div>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studysupa.jpg" alt="White popped makhana in a bamboo tray" loading="lazy" />
              <div className="sw" style={{ background: "#F5EDE0", color: "#1B2E2D" }}><b>Makhana Cream</b>#F5EDE0 · the seed itself</div>
            </figure>
          </div>
        </section>
        <section className="chap" data-ch="Visual language">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Madhubani icon design
              </span>
              <span className="t">A Madhubani icon set for everything else.</span>
            </h2>
            <p className="sub">DN Designs drew a set of line icons in the same double-outline hand, for the back of pack, social posts and the website.</p>
          </div>
          <div className="wide fig icons">
            <figure>
              <svg viewBox="0 0 64 64"><use href="#mtLotus" x="8" y="10" width="48" height="40" /></svg>
              <figcaption>Lotus</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M8 32Q22 16 40 26Q46 29 50 32Q46 35 40 38Q22 48 8 32Z" />
                <path d="M50 32L58 24V40Z" />
                <circle cx="16" cy="30" r="1.8" className="f" />
                <path d="M24 26Q28 32 24 38M30 25Q34 32 30 39M36 26Q40 32 36 38" className="t" />
              </svg>
              <figcaption>Fish</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="34" r="16" />
                <path d="M24 26Q32 22 40 26M22 34Q32 30 42 34M24 42Q32 38 40 42" className="t" />
                <circle cx="27" cy="31" r="1.5" className="f" />
                <circle cx="36" cy="38" r="1.5" className="f" />
              </svg>
              <figcaption>Makhana</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M6 44Q32 54 58 44L54 48Q32 56 10 48Z" />
                <circle cx="34" cy="16" r="3.5" />
                <path d="M34 20V36M34 26L28 32M34 26L42 22M30 44L34 36L38 44M44 8L22 58" />
              </svg>
              <figcaption>Boatman</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="10" />
                <path d="M32 8V16M32 48V56M8 32H16M48 32H56M15 15L21 21M43 43L49 49M15 49L21 43M43 21L49 15" />
                <circle cx="32" cy="32" r="5" className="t" />
              </svg>
              <figcaption>Sun</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M32 56C14 44 8 30 14 18C20 8 30 12 32 20C34 12 44 8 50 18C56 30 50 44 32 56Z" />
                <path d="M32 22V52M32 30L22 24M32 30L42 24M32 40L20 34M32 40L44 34" className="t" />
              </svg>
              <figcaption>Paan</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M14 18Q10 40 30 52Q48 58 54 50Q34 50 26 36Q20 26 22 18Z" />
                <path d="M14 18Q18 10 24 12L22 18" />
                <path d="M18 26L24 26M20 34L28 32M26 42L34 40" className="t" />
              </svg>
              <figcaption>Chilli</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M8 28H56Q54 48 32 50Q10 48 8 28Z" />
                <path d="M8 28Q32 22 56 28" />
                <path d="M24 50L22 56H42L40 50" />
                <path d="M16 36H48M18 42H46" className="t" />
              </svg>
              <figcaption>Brass bowl</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="34" r="22" />
                <path d="M32 34L32 12M32 34L52 26M32 34L50 46M32 34L32 56M32 34L14 46M32 34L12 26" className="t" />
                <path d="M32 34L40 12" />
              </svg>
              <figcaption>Makhana leaf</figcaption>
            </figure>
            <figure>
              <svg viewBox="0 0 64 64">
                <path d="M14 40Q14 18 32 14Q50 18 50 40Z" />
                <path d="M10 40H54V46H10Z" />
                <path d="M20 30Q32 24 44 30M18 36Q32 30 46 36" className="t" />
                <circle cx="32" cy="12" r="2" className="f" />
              </svg>
              <figcaption>Paag</figcaption>
            </figure>
          </div>
          <div className="wide fig">
            <div className="mrule big" aria-hidden="true" />
            <p className="cap">The double line with hatching (kachni) is used as the page and pack divider.</p>
          </div>
          <div className="col" />
        </section>
        <section className="chap" data-ch="The pack">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Makhana can label design
              </span>
              <span className="t">Ten parts, read top to bottom.</span>
            </h2>
            <p className="sub">
              DN Designs set one reading order for the can: heritage at the top, brand inside the arch, then product, then flavour, then the promise. The eye falls down the pack the way it falls down a temple doorway.
            </p>
          </div>
          <div className="wide fig">
            <PackAnatomy />
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflatlay.webp" alt="Miatra Peri Peri roasted makhana can standing on terracotta plaster with a brass bowl of peri peri makhana and dried red chillies" loading="lazy" />
          </div>
        </section>
        <section className="chap" data-ch="The range">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Snack packaging system
              </span>
              <span className="t">Crowned in culture, built to scale.</span>
            </h2>
            <p className="sub">
              DN Designs split the can into what never moves and what each flavour owns. The crown, the claims band, the arch and the mark stay fixed, so a row of Miatra reads as one brand from across the aisle. The body colour, the Madhubani ingredient drawing and a three-word taste line change, so every flavour feels new and still unmistakably Miatra.
            </p>
            <div className="two">
              <div>
                <h3>Always the same</h3>
                <p>Teal crown with lotus border</p>
                <p>Claims band: High Fiber, Zero Cholesterol, Not Fried, Light &amp; Crunchy</p>
                <p>Arch panel, lotus mark, wordmark, product name</p>
                <p>&quot;Taste of Mithila&quot; on the back of every can</p>
              </div>
              <div>
                <h3>Changes per flavour</h3>
                <p>Body colour</p>
                <p>Flavour title, lowercase over capitals</p>
                <p>Madhubani ingredient drawing</p>
                <p>Three-word taste line</p>
              </div>
            </div>
          </div>
          <div className="wide fig">
            <div className="flav">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflav-hs.jpg" alt="Miatra Himalayan Salt roasted makhana label front, pink body with Madhubani salt art" loading="lazy" />
                <figcaption><b>Himalayan Salt</b>Pure. Classic. Crunchy.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflav-hc.jpg" alt="Miatra Honey Chilli roasted makhana label front, orange body with Madhubani chilli and honeycomb art" loading="lazy" />
                <figcaption><b>Honey Chilli</b>Sweet. Spicy. Crunchy.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflav-pp.jpg" alt="Miatra Peri Peri roasted makhana label front, red body with Madhubani chillies" loading="lazy" />
                <figcaption><b>Peri Peri</b>Bold. Hot. Crunchy.</figcaption>
              </figure>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflav-bb.jpg" alt="Miatra Smoky BBQ roasted makhana label front, mustard body with Madhubani skewer art" loading="lazy" />
                <figcaption><b>Smoky BBQ</b>Sizzling. Savory. Crunchy.</figcaption>
              </figure>
            </div>
            <p className="cap">The four label fronts, from the print files.</p>
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyrange.jpg" alt="Four Miatra roasted makhana cans in a row: Himalayan Salt, Honey Chilli, Peri Peri and Smoky BBQ, in warm afternoon sun" loading="lazy" />
          </div>
          <div className="col fig">
            <h3 className="mini">Two sizes, one can</h3>
            <p className="sub" style={{ marginTop: "8px" }}>
              Every flavour comes in 80 g and 50 g. DN Designs kept the same can diameter and redrew the wrap for the shorter height: the crown, arch and flavour title keep their size, and the space between them tightens, so both sizes read as the same pack on shelf.
            </p>
          </div>
          <div className="wide fig duo">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studysizes.jpg" alt="Miatra Peri Peri roasted makhana in 80 g and 50 g cans side by side on teal" loading="lazy" />
            <div className="lo">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studywrap-pp.webp" alt="Full flat label wrap of Miatra Peri Peri 80 g: nutrition facts, claims band, front panel and Taste of Mithila back panel" loading="lazy" />
              <p className="cap">The full 80 g wrap. The back panel carries the range under &quot;Taste of Mithila&quot;.</p>
            </div>
          </div>
          <div className="col" />
        </section>
        <section className="chap" data-ch="Illustration">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Hand-drawn packaging illustration
              </span>
              <span className="t">Every flavour, drawn by hand.</span>
            </h2>
            <p className="sub">
              Nothing on the can is stock art. DN Designs sketched each flavour in pencil, inked it the Madhubani way, with double outlines, flower bands and kachni hatching, and only then coloured it for the label.
            </p>
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/drawdesk.jpg" alt="A designer inking a Madhubani-style chilli in a sketchbook, with pencil sketches of mountains, chillies, a honey dipper and skewers, a bowl of makhana and a Miatra Peri Peri can" loading="lazy" />
          </div>
          <div className="wide hand">
            <div className="hrow">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/sk-hs.jpg" alt="Pencil and ink sketch of the Himalayan Salt illustration in Madhubani style: layered peaks" loading="lazy" />
                <figcaption>Sketch</figcaption>
              </figure>
              <span className="harr" aria-hidden="true">&rarr;</span>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/ill-hs.jpg" alt="Final Himalayan Salt illustration on the Miatra roasted makhana label" loading="lazy" />
                <figcaption>On the can</figcaption>
              </figure>
              <div className="htx">
                <span className="hn">01</span>
                <h3>Himalayan Salt</h3>
                <p><b>Layered peaks.</b> Mountains drawn as Madhubani bands, so salt reads as a place, not a chemical.</p>
              </div>
            </div>
            <div className="hrow">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/sk-hc.jpg" alt="Pencil and ink sketch of the Honey Chilli illustration in Madhubani style: a chilli and a honey dipper" loading="lazy" />
                <figcaption>Sketch</figcaption>
              </figure>
              <span className="harr" aria-hidden="true">&rarr;</span>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/ill-hc.jpg" alt="Final Honey Chilli illustration on the Miatra roasted makhana label" loading="lazy" />
                <figcaption>On the can</figcaption>
              </figure>
              <div className="htx">
                <span className="hn">02</span>
                <h3>Honey Chilli</h3>
                <p><b>A chilli and a honey dipper.</b> Sweet and heat in one frame, tied together with honeycomb outlines.</p>
              </div>
            </div>
            <div className="hrow">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/sk-pp.jpg" alt="Pencil and ink sketch of the Peri Peri illustration in Madhubani style: two crossing chillies" loading="lazy" />
                <figcaption>Sketch</figcaption>
              </figure>
              <span className="harr" aria-hidden="true">&rarr;</span>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/ill-pp.jpg" alt="Final Peri Peri illustration on the Miatra roasted makhana label" loading="lazy" />
                <figcaption>On the can</figcaption>
              </figure>
              <div className="htx">
                <span className="hn">03</span>
                <h3>Peri Peri</h3>
                <p><b>Two crossing chillies.</b> The hottest flavour gets the biggest gesture: two chillies cutting across the label.</p>
              </div>
            </div>
            <div className="hrow">
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/sk-bb.jpg" alt="Pencil and ink sketch of the Smoky BBQ illustration in Madhubani style: skewers and smoke" loading="lazy" />
                <figcaption>Sketch</figcaption>
              </figure>
              <span className="harr" aria-hidden="true">&rarr;</span>
              <figure>
                <img src="https://dndesigns.co.in/uploads/pages/ill-bb.jpg" alt="Final Smoky BBQ illustration on the Miatra roasted makhana label" loading="lazy" />
                <figcaption>On the can</figcaption>
              </figure>
              <div className="htx">
                <span className="hn">04</span>
                <h3>Smoky BBQ</h3>
                <p><b>Skewers and smoke.</b> Grilled pieces filled with flowers, and smoke drawn as Madhubani curls.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="kh" data-ch="Kheer Mix">
          <div className="khhero">
            <img src="https://dndesigns.co.in/uploads/pages/kheer.jpg" alt="Makhana kheer with saffron, pistachio and almond in a brass bowl, steaming, beside a lotus leaf and a spoon of saffron" className="madhubani-lotus-and-fish-img" />
          </div>
          <div className="col khin">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Makhana kheer mix packaging
              </span>
              <span className="t">And then, dessert.</span>
            </h2>
            <p className="sub">
              In Mithila, makhana is not only roasted. It is simmered slowly in milk with saffron and nuts and served as kheer, at festivals, weddings and Sunday lunches. Miatra&apos;s Makhana Kheer Mix puts that bowl within five minutes of anyone&apos;s kitchen, in two flavours: Kesar Pista and Nariyal Delite.
            </p>
            <p className="sub">
              DN Designs gave the dessert its own mood without leaving the family. The roasted range is loud and hot; the kheer mix is warm, creamy and slow.
            </p>
          </div>
          <div className="wide fig duo khduo">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyspoon.jpg" alt="Spoon lifting thick saffron makhana kheer with pistachio, a ribbon of kheer dripping back into a brass bowl" loading="lazy"/>
            <img className="ph lo" src="https://dndesigns.co.in/uploads/pages/coconut.jpg" alt="Coconut makhana kheer with toasted coconut flakes in a brass bowl on a banana leaf, beside a cracked coconut" loading="lazy" />
          </div>
          <div className="col khin">
            <h3 className="mini">The pouch</h3>
            <p className="sub" style={{ marginTop: "8px" }}>
              DN Designs carried the can&apos;s system onto a stand-up pouch. The teal arch and lotus stay. The crown border changes colour by flavour, saffron for Kesar Pista and mint for Nariyal Delite. Everything else is about the bowl.
            </p>
            <div className="kd">
              <div>
                <b>The bowl as the hero</b>
                <p>A brass bowl of real kheer sits on a lotus leaf, so the pouch sells the dessert, not the powder.</p>
              </div>
              <div>
                <b>A boatman from the ponds</b>
                <p>A small silhouette poling through a makhana pond quietly tells you where it comes from.</p>
              </div>
              <div>
                <b>Flavour names you can taste</b>
                <p>&quot;kesar Pista&quot; and &quot;nariyal delite&quot; are set huge in deep teal, warm and lowercase like the wordmark.</p>
              </div>
              <div>
                <b>Four honest reasons</b>
                <p>Ready in minutes, rich in protein, no added flavours, enjoy with family: four small badges around the name.</p>
              </div>
            </div>
          </div>
          <div className="wide fig khlab">
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/label-kesar.jpg" alt="Miatra Makhana Kheer Mix Kesar Pista pouch front: saffron crown, teal arch, brass bowl of kheer on a lotus leaf" loading="lazy" />
              <figcaption><b>Kesar Pista</b>Saffron crown</figcaption>
            </figure>
            <figure>
              <img src="https://dndesigns.co.in/uploads/pages/label-nariyal.jpg" alt="Miatra Makhana Kheer Mix Nariyal Delite pouch front: mint crown, teal arch, brass bowl of coconut kheer on a lotus leaf" loading="lazy" />
              <figcaption><b>Nariyal Delite</b>Mint crown</figcaption>
            </figure>
          </div>
          <div className="col khin">
            <div className="steps">
              <div>
                <span>1</span>
                <b>Pour and mix</b>
                <p>50 g of mix into 500 ml of boiling milk.</p>
              </div>
              <div>
                <span>2</span>
                <b>Sweeten</b>
                <p>Sugar or jaggery, to taste.</p>
              </div>
              <div>
                <span>3</span>
                <b>Cook</b>
                <p>Stir on a low flame for 1 to 2 minutes, until thick.</p>
              </div>
              <div>
                <span>4</span>
                <b>Serve</b>
                <p>Garnish with nuts or saffron. Enjoy hot.</p>
              </div>
            </div>
            <p className="cap" style={{ color: "#C9B9A0" }}>&quot;Prepare in Minutes&quot;, as printed on the back of the pouch.</p>
          </div>
          <div className="wide fig duo khduo">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/pouch-kesar.jpg" alt="Miatra Makhana Kheer Mix Kesar Pista pouch standing beside a brass bowl of saffron makhana kheer on linen" loading="lazy" />
            <img className="ph lo" src="https://dndesigns.co.in/uploads/pages/pouch-nariyal.jpg" alt="Miatra Makhana Kheer Mix Nariyal Delite pouch beside a brass bowl of coconut makhana kheer and a cracked coconut" loading="lazy" />
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/family.jpg" alt="Family hands sharing small brass bowls of saffron makhana kheer around a large serving bowl, a diya and marigolds on the table" loading="lazy" />
          </div>
          <div className="col khin" />
        </section>
        <section className="chap" data-ch="Guidelines">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Brand guidelines
              </span>
              <span className="t">How Miatra looks, sounds and behaves.</span>
            </h2>
            <p className="sub">
              DN Designs wrote Miatra&apos;s guidelines so every new flavour, post and partner keeps the same balance of heritage and lightness. These are the rules behind the can.
            </p>
            <div className="gl">
              <h3><span>01</span>Positioning</h3>
              <p className="pos">Miatra is the modern Indian snack: makhana from Mithila, made with the wisdom of moderation and a lot of flavour.</p>
            </div>
            <div className="gl">
              <h3><span>02</span>Brand values</h3>
              <div className="pil">
                <div>
                  <b>Mindful nourishment</b>
                  <p>Better snacking, without lectures.</p>
                </div>
                <div>
                  <b>Authentic heritage</b>
                  <p>Mithila&apos;s craft, credited and respected.</p>
                </div>
                <div>
                  <b>Balanced living</b>
                  <p>Mitahara: enough, enjoyed fully.</p>
                </div>
                <div>
                  <b>Wholesome enjoyment</b>
                  <p>Taste first. Always.</p>
                </div>
                <div>
                  <b>Contemporary tradition</b>
                  <p>Old roots, current manners.</p>
                </div>
              </div>
            </div>
            <div className="gl">
              <h3><span>03</span>Personality</h3>
              <div className="sl">
                <div><span>Rooted</span><i style={{ "--v": "25%" }} /><span>Trendy</span></div>
                <div><span>Warm</span><i style={{ "--v": "18%" }} /><span>Clinical</span></div>
                <div><span>Crafted</span><i style={{ "--v": "15%" }} /><span>Generic</span></div>
                <div><span>Premium</span><i style={{ "--v": "30%" }} /><span>Mass</span></div>
                <div><span>Playful</span><i style={{ "--v": "42%" }} /><span>Serious</span></div>
              </div>
            </div>
            <div className="gl">
              <h3><span>04</span>Tone of voice</h3>
              <p>Short, warm, sure of itself. Taste words before health words. Culture is shown, never explained to death.</p>
              <div className="two" style={{ marginTop: "24px" }}>
                <div>
                  <h3>We say</h3>
                  <p>Bold. Hot. Crunchy.</p>
                  <p>Snack loud. Live light.</p>
                  <p>From the ponds of Mithila.</p>
                </div>
                <div>
                  <h3>We don&apos;t say</h3>
                  <p>Guilt-free superfood!</p>
                  <p>Zero-calorie detox snack</p>
                  <p>Ancient secret recipe</p>
                </div>
              </div>
            </div>
            <div className="gl">
              <h3><span>05</span>Logo use</h3>
              <div className="two" style={{ marginTop: "0" }}>
                <div>
                  <h3>Always</h3>
                  <p>Clear space of one lotus height on every side</p>
                  <p>At least 18 mm in print, 72 px on screen</p>
                  <p>Cream on teal, teal on cream, gold only as a keyline</p>
                </div>
                <div>
                  <h3>Never</h3>
                  <p>Recolour single petals or drop the lotus</p>
                  <p>Add shadows, glows or outlines</p>
                  <p>Place it on a busy photo without the arch</p>
                </div>
              </div>
            </div>
          </div>
          <div className="wide fig">
            <svg className="rules" viewBox="0 0 1040 340" role="img" aria-label="Miatra logo with clear space marked: one lotus height on every side">
              <rect x="320" y="30" width="400" height="280" fill="none" stroke="#B8913F" strokeDasharray="5 5" />
              <use href="#mtLotus" x="470" y="92" width="100" height="84" style={{ color: "#1E4F4D", "--g": "#FBF7F0" }} />
              <text x="520" y="236" textAnchor="middle" fontFamily="Gloock,Georgia,serif" fontSize="76" fill="#1E4F4D">miatra</text>
              <g stroke="#1B2E2D" strokeWidth="1">
                <path d="M330 170H392M648 170H710M520 40V84M520 252V300" />
              </g>
              <g fontFamily="Jost,sans-serif" fontStyle="italic" fontSize="16" fill="#1B2E2D">
                <text x="356" y="162">x</text>
                <text x="674" y="162">x</text>
                <text x="528" y="68">x</text>
                <text x="528" y="282">x</text>
              </g>
              <text x="320" y="332" fontFamily="Jost,sans-serif" fontSize="13" fill="#6E726B">
                x = the height of the lotus. Nothing enters the dashed area.
              </text>
            </svg>
          </div>
          <div className="col">
            <div className="gl">
              <h3><span>06</span>Colour</h3>
            </div>
          </div>
          <div className="wide">
            <div className="pal">
              <div style={{ background: "#1E4F4D", color: "#F5EDE0" }}><b>Mithila Teal</b>#1E4F4D · crown, arch, ink</div>
              <div style={{ background: "#D9432B", color: "#F5EDE0" }}><b>Chilli Red</b>#D9432B · Peri Peri body</div>
              <div style={{ background: "#C9A55A", color: "#1B2E2D" }}><b>Temple Gold</b>#C9A55A · keylines only</div>
              <div style={{ background: "#2F7A73", color: "#F5EDE0" }}><b>Peacock</b>#2F7A73 · backdrops</div>
              <div style={{ background: "#F5EDE0", color: "#1B2E2D", boxShadow: "inset 0 0 0 1px #E2D8C6" }}><b>Makhana Cream</b>#F5EDE0 · type on colour, grounds</div>
            </div>
          </div>
          <div className="col">
            <p className="sub" style={{ marginTop: "20px" }}>
              Teal holds the heritage and stays on every pack. The body colour belongs to the flavour. Gold is a line, never a fill, so it reads as craft rather than bling.
            </p>
            <div className="gl">
              <h3><span>07</span>Typography</h3>
              <div className="ty">
                <div className="serif">Aa<small>A soft, high-contrast serif for the wordmark and flavour names: the warmth of hand lettering with the poise of print.</small></div>
                <div style={{ fontWeight: "500" }}>Aa<small>A clean geometric sans for product names, claims and the back of pack, so small text reads at a glance.</small></div>
              </div>
            </div>
          </div>
        </section>
        <section className="full" data-ch="In the world">
          <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyjaali.jpg" alt="Miatra makhana can on a wooden window sill with a steel bowl of makhana and cutting chai, lotus jaali shadows on the wall" loading="lazy" />
        </section>
        <section className="chap" data-ch="In the world">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Food product photography
              </span>
              <span className="t">Shot like it lives somewhere.</span>
            </h2>
            <p className="sub">Real Indian rooms, hard afternoon light, few props, the label always straight.</p>
          </div>
          <div className="wide fig ph3">
            <img className="t1" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyhand.jpg" alt="Hand holding the Miatra Peri Peri can against a deep teal wall in hard sunlight" loading="lazy" />
            <img className="t2" src="https://dndesigns.co.in/uploads/pages/miatra-case-studydesk.jpg" alt="Miatra makhana can on a sunlit work desk with a bowl of makhana" loading="lazy" />
            <img className="t3" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflatlay.webp" alt="Miatra Peri Peri can standing on terracotta with a brass bowl of peri peri makhana and dried chillies" loading="lazy" />
          </div>
          <div className="wide fig grid3">
            <img src="https://dndesigns.co.in/uploads/pages/d2-split.jpg" alt="Direction 02 Miatra can on a split teal and red backdrop" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/d2-motif.jpg" alt="Two Direction 02 Miatra cans over gold Madhubani chilli motifs" loading="lazy" />
            <img src="https://dndesigns.co.in/uploads/pages/d2-arch.jpg" alt="Direction 02 Miatra can inside a painted Madhubani lotus arch set" loading="lazy" />
          </div>
          <div className="wide">
            <p className="cap">Studio worlds from the client presentation, before the photography moved into real rooms.</p>
          </div>
        </section>
        <section className="chap" data-ch="Retail">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Retail display, gift box and outdoor ads
              </span>
              <span className="t">The arch travels.</span>
            </h2>
            <p className="sub">The same crown, arch and lotus frame a floor stand, a festive gift box and a bus-shelter poster.</p>
          </div>
          <div className="wide fig duo">
            <figure className="m0">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/fsu.jpg" alt="Deep teal free-standing display unit with an arch header and lotus logo, stacked with Miatra makhana cans in a supermarket" loading="lazy" />
              <figcaption className="cap">Point of sale: a floor stand with the arch as its header.</figcaption>
            </figure>
            <figure className="m0 lo">
              <img className="ph" src="https://dndesigns.co.in/uploads/pages/giftbox.jpg" alt="Teal Miatra gift box with gold lotus border opened to show four makhana cans and a Taste of Mithila card" loading="lazy" />
              <figcaption className="cap">Unboxing: a festive box with a &quot;Taste of Mithila&quot; card.</figcaption>
            </figure>
          </div>
          <div className="wide fig">
            <img className="ph" src="https://dndesigns.co.in/uploads/pages/miatra-case-studyooh.webp" alt="Bus shelter poster in an Indian city with a Miatra Peri Peri can and the headline Taste of Mithila" loading="lazy" />
            <p className="cap">Out of home: one can, one line.</p>
          </div>
          <div className="col" />
        </section>
        <section className="chap" data-ch="Social">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Snack brand social media launch
              </span>
              <span className="t">A feed that feels like a trip to Mithila.</span>
            </h2>
            <p className="sub">Place, product and dessert, in turns, so the grid reads as one story.</p>
          </div>
          <div className="fig phone" aria-label="Instagram profile mockup for Miatra">
            <div className="pf">
              <div className="av">
                <svg viewBox="0 0 100 84" aria-hidden="true"><use href="#mtLotus" style={{ color: "#E8763E", "--g": "#1E4F4D" }} /></svg>
              </div>
              <div><b>miatra</b><span>Taste of Mithila. Roasted makhana and makhana kheer.</span></div>
            </div>
            <div className="ig">
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyboatman.webp" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyrange.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/kheer.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyhand.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studywallpaint.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyflatlay.webp" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyspoon.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studyjaali.jpg" alt="" loading="lazy" />
              <img src="https://dndesigns.co.in/uploads/pages/miatra-case-studypopping.jpg" alt="" loading="lazy" />
            </div>
          </div>
          <div className="col" />
        </section>
        <section className="chap" data-ch="The work">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                What DN Designs delivered
              </span>
              <span className="t">From a pond in Mithila to a shelf in Mumbai.</span>
            </h2>
            <ol className="dl">
              <li>Mithila and Madhubani research</li>
              <li><a href="https://dndesigns.co.in/brand-strategy" className="inter-linking-link">Brand strategy</a>: makhana category and shelf study</li>
              <li><a href="https://dndesigns.co.in/logo-designing" className="inter-linking-link">Logo design</a>: lotus mark and wordmark</li>
              <li>Two packaging directions</li>
              <li><a href="https://dndesigns.co.in/packaging-design" className="inter-linking-link">Packaging design</a>: final can and flavour system, Himalayan Salt, Honey Chilli, Peri Peri, Smoky BBQ</li>
              <li>80 g and 50 g label wraps</li>
              <li>Makhana Kheer Mix pouches: Kesar Pista and Nariyal Delite</li>
              <li><a href="https://dndesigns.co.in/brand-identity-design-services" className="inter-linking-link">Brand identity</a> and brand guidelines</li>
              <li><a href="https://dndesigns.co.in/photography" className="inter-linking-link">Product photography</a> direction</li>
              <li>Retail, gifting and out-of-home concepts</li>
              <li>Social media launch grid</li>
            </ol>
            <div className="cred">
              <h3>Project credits</h3>
              <div><span>Strategy and research</span><b>DN Designs</b></div>
              <div><span>Identity and packaging</span><b>DN Designs</b></div>
              <div><span>Madhubani illustration</span><b>DN Designs</b></div>
              <div><span>Photography direction</span><b>DN Designs</b></div>
              <div><span>Client</span><b>Miatra</b></div>
            </div>
          </div>
        </section>
        <section className="chap" data-ch="Questions">
          <div className="col">
            <h2 className="hd">
              <span className="tab">
                <svg aria-hidden="true"><use href="#mtArch" /></svg>
                Makhana packaging design FAQ
              </span>
              <span className="t">Good questions.</span>
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>
        <section className="chap cta" data-ch="Contact">
          <div className="col">
            <div className="ctabox">
              <h2 className="hd">
                <span className="tab">
                  <svg aria-hidden="true"><use href="#mtArch" /></svg>
                  Snack and food packaging design agency, India
                </span>
                <span className="t">Building a snack or food brand? Let&apos;s talk.</span>
              </h2>
              <p className="sub">
                DN Designs builds brand identity and packaging for makhana, snack, dessert and FMCG food brands, from research and naming to the final printed pack. Tell us about your product and we&apos;ll come back with an approach and a quote.
              </p>
              <div className="ctab"><a className="btn" href="https://dndesigns.co.in/contact-us">Start a project</a><a className="btn o" href="https://wa.me/9416011100" rel="noopener">WhatsApp us</a></div>
              <p className="more">More from DN Designs: <a href="https://dndesigns.co.in/food-beverage-branding">Food and beverage branding</a> · <a href="https://dndesigns.co.in/packaging-design">Packaging design</a> · <a href="https://dndesigns.co.in/fmcg-branding">FMCG branding</a> · <a href="https://dndesigns.co.in/blog/brand-design-for-makhana-with-marketing-strategies">Brand design for makhana</a></p>
            </div>
          </div>
        </section>
        <section className="end col" data-ch="Miatra">
          <svg className="mark" viewBox="0 0 100 84" aria-hidden="true"><use href="#mtLotus" /></svg>
          <div className="word" style={{ fontSize: "clamp(52px,8vw,88px)" }}>miatra</div>
          <p className="lede">Tradition, nourishment and measured joy, in one can.</p>
          <div className="next"><span>Next case study</span><a href="https://dndesigns.co.in/case-studies/1am">1 AM</a></div>
        </section>
      </main>

      <div className="foot" aria-hidden="true" />
    </div>
  );
}
