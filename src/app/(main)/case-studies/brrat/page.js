export const dynamic = "force-dynamic";
export const revalidate = 0;


/* eslint-disable @next/next/no-img-element */
import './brrat-case-study.css';

// ---- client components (animation / scroll / click logic lives in these) ----
import HeroBanner from '@/Components/BrratCaseStudy/HeroBanner';
import ScrollLitText from '@/Components/BrratCaseStudy/ScrollLitText';
import CrashReveal from '@/Components/BrratCaseStudy/CrashReveal';
import FlavourSwap from '@/Components/BrratCaseStudy/FlavourSwap';
import FaqAccordion from '@/Components/BrratCaseStudy/FaqAccordion';
// ---- data ----
import { FAQS } from '@/Components/BrratCaseStudy/data';



import { notFound } from "next/navigation";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";

// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/brrat", null, false);
  } catch (error) {
    return {
      title: "Brrat case study",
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


// Top bar: sits in the normal flow right under the main website header,
// then sticks to the top of the screen once you scroll past it.
function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="studio">DN Designs <span>/ Case Studies</span></div>
        <div className="tnav">
          <a href="#making">The Making</a>
          <a href="#challenges">Challenges</a>
          <a href="#identity">Identity</a>
          <a href="#can">Can Design</a>
          <a href="#standout">Standing Out</a>
          <a href="#plan">Campaign</a>
          <a href="#faq">FAQ</a>
        </div>
      </div>
    </div>
  );
}

export default async function Page() {

  // ---
      await connectDB();
      let pageData;
      try {
        pageData = await getPageById("case-studies/brrat", null, true);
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
    <div className="brrat">
        {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/brrat"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}

      <TopBar />

      <HeroBanner />

      <div className="wrap pt">
        <video autoPlay muted loop playsInline src="https://dndesigns.co.in/uploads/videos/brrat-case-study-3d-video.mp4" className="img-fluid brrat-case-study-3d-video-class">
</video>
      </div>

      <section className="pad">
        <div className="wrap">
          <ScrollLitText className="kin" accent="permission.">
            Caffeine is the medium. The real product is permission. BRRAT turns a can of energy into a membership card for the misfits, the night-shifters and the gloriously weird who were never cast in an energy drink ad.
          </ScrollLitText>
        </div>
      </section>

      <section id="making">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink branding case study</div>
              <h2 className="t">An Energy Drink Brand <span className="a">BRRAT.</span></h2>
              <div className="sub">Turning chaos into a brand.</div>
            </div>
            <div className="copy">
              <p className="lead">Every energy drink is shouting at the same guy.</p>
              <p>
                Velmore Foods and Beverages, Ludhiana, came to DN Designs with a drink and nothing else: no name, no face, no voice. A 250 ml can with 75 mg of caffeine, taurine, L-theanine and L-arginine, built for focus as much as kick.
              </p>
              <p>
                DN Designs built everything around it. The name, the line, the skull, six cans across two ranges, the launch shoot, the Instagram rollout and the street launch were all made by one studio around one idea.
              </p>
              <p className="end">The goal: a can a misfit puts on their desk on purpose.</p>
            </div>
          </div>
          <div className="brief">
            <div>
              <h3>The objective</h3>
              <p>
                An energy drink brand identity and can packaging that a new beverage company could launch against global giants, with a voice young India would actually wear.
              </p>
            </div>
            <div>
              <h3>The problem</h3>
              <p>
                The energy drink aisle is a wall of black cans, claws, flames and wings, all chasing the same alpha. A new brand that shouts the same way disappears. One that whispers is never picked up.
              </p>
            </div>
            <div>
              <h3>The scope</h3>
              <p>
                Brand strategy, brand naming, tagline, logo and skull character design, six-SKU can packaging design, product photography direction, social media launch, campaign planning and street launch.
              </p>
            </div>
          </div>
          <div className="split"><span>Sip the</span><span>Chaos</span></div>
          <div className="grid g2">
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-ig1.webp" alt="Alt girl biting a BRRAT can" />
              <figcaption className="cap">BRRAT stands for permission, not perfection.</figcaption>
            </figure>
            <figure className="off">
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-fisheye.webp" alt="Fisheye shot of an alt girl on a flyover" />
              <figcaption className="cap">It&apos;s not a phase. It&apos;s a flavour.</figcaption>
            </figure>
          </div>
          <div className="big3d">Stay a BRRAT</div>
          <div className="grid g2">
            <figure className="off">
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-dog.webp" alt="Snarling street dog in a spiked collar" />
              <figcaption className="cap">Bite back.</figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-ig5.webp" alt="Misfit sitting on a giant BRRAT can at night" />
              <figcaption className="cap">The can is the monument. The crew is the cast.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="thought" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink brand strategy</div>
              <h2 className="t">Everything <span className="a">We Built.</span></h2>
              <div className="sub">The idea. The insight. The audience. Before the brand came alive.</div>
            </div>
            <div className="copy">
              <p className="lead">BRRAT isn&apos;t an energy drink. It&apos;s a side you pick.</p>
              <p>
                Walk the cold aisle and the category tells one story: extreme sports, gym pump, RGB esports, claws and chrome. Every can is aimed at the same alpha, and every brand is fighting to be him.
              </p>
              <p>
                DN Designs looked the other way, at the kids who were never in those ads. The one cramming at 4am on a hostel floor. The coder in the only quiet stall in the building. The rooftop smoker with a sketchbook. The LAN-party gremlins. They don&apos;t drink energy to be extreme. They drink it to keep going at the thing nobody asked them to do.
              </p>
              <p className="end">So DN Designs stopped selling adrenaline and started selling belonging.</p>
            </div>
          </div>
          <ScrollLitText className="kin sm" accent="flag.">
            Other brands sold the stunt. DN Designs sold the gang. Think of the nerds in a 90s bike-brawl game: the ones doing something gloriously stupid with total commitment. BRRAT is their fuel and their flag.
          </ScrollLitText>
          <div className="own">
            <div>
              <h4>The Wings</h4>
              <small>Owns</small>
              <p>Extreme sport, altitude, the stunt. Cannot claim the kid who&apos;s never been near a ramp.</p>
            </div>
            <div>
              <h4>The Claws</h4>
              <small>Owns</small>
              <p>Gaming, metal, aggression. Cannot claim humour, or anyone who&apos;s in on the joke.</p>
            </div>
            <div>
              <h4>The Value Can</h4>
              <small>Owns</small>
              <p>Price and volume in every kirana. Cannot claim identity, or anything worth wearing.</p>
            </div>
            <div className="us">
              <h4>BRRAT</h4>
              <small>The gap</small>
              <p>The misfit. Nobody owns the weird kid. So we built the brand they&apos;d put a sticker of on their laptop.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="challenges" className="pad" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Branding challenges</div>
              <h2 className="t">Five Problems. <span className="a">Five Decisions.</span></h2>
              <div className="sub">What DN Designs had to solve before drawing a single line.</div>
            </div>
            <div className="copy">
              <p className="lead">Every strong brand starts as a list of problems. DN Designs wrote BRRAT&apos;s down first.</p>
              <p>
                Before a name or a sketch, DN Designs mapped the obstacles: a category owned by giants, a colour every rival already uses, labelling rules, and an audience allergic to being marketed to. Each one became a design decision.
              </p>
            </div>
          </div>
          <ol className="chal">
            <li>
              <h3><small>Challenge 01</small>A new brand against global budgets</h3>
              <p><b>How DN Designs solved it</b>No celebrity and no sponsorship deal. DN Designs made the can the media plan: a pack recognisable from across the aisle, built so the shelf itself does the advertising.</p>
            </li>
            <li>
              <h3><small>Challenge 02</small>Black is the category&apos;s colour</h3>
              <p><b>How DN Designs solved it</b>Instead of running from black, DN Designs flattened it into a matte canvas and gave each flavour one loud, flat paint colour. Rivals use black to look tough. BRRAT uses black to make its colour scream.</p>
            </li>
            <li>
              <h3><small>Challenge 03</small>Edgy without being hostile</h3>
              <p><b>How DN Designs solved it</b>A skull can scare a parent or a retailer. DN Designs gave it drippy X eyes, little horns and a grin, so it reads as mischief rather than menace. The brand is rude, never cruel.</p>
            </li>
            <li>
              <h3><small>Challenge 04</small>Labelling rules that change the words</h3>
              <p><b>How DN Designs solved it</b>The launch shoot ran on labels that said &quot;Energy drink&quot;; production labels say &quot;Caffeinated Beverage&quot;. DN Designs built a system where descriptors can change without touching the spine, the skull or the colour, so compliance never costs the attitude.</p>
            </li>
            <li>
              <h3><small>Challenge 05</small>One idea across six SKUs and two ranges</h3>
              <p><b>How DN Designs solved it</b>DN Designs fixed everything that builds recognition and let only the paint colour, flavour name and range box move. All Day Chaos and Instant Chaos read as one family, and the next flavour drops in without a redesign.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Gen Z consumer insight</div>
              <h2 className="t">Drawn by Behaviour, <span className="a">Not by Age.</span></h2>
              <div className="sub">Three misfits. One can.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs never wrote &quot;18 to 24, urban, male&quot;.</p>
              <p>
                The team wrote scenes instead. Each one is a person doing something slightly unhinged with complete conviction, at an hour when the rest of the house is asleep. If a scene made the studio laugh and wince at once, that was the BRRAT consumer.
              </p>
            </div>
          </div>
          <div className="grid g3">
            <div className="persona">
              <img src="https://dndesigns.co.in/uploads/pages/brrat-scene-roof.jpg" alt="Rooftop misfit at blue hour with a BRRAT can" />
              <h3>The Rooftop Rebel</h3>
              <small>Blue hour, above the noise</small>
              <p>The one who goes up when everyone else goes out. Sketchbook, headphones, a can on the parapet and the whole city under their boots.</p>
            </div>
            <div className="persona" style={{ marginTop: "clamp(0px,6vw,90px)" }}>
              <img src="https://dndesigns.co.in/uploads/pages/brrat-scene-coder.jpg" alt="Coder on a toilet in a graffiti stall with a BRRAT can" />
              <h3>The Stall Coder</h3>
              <small>The only quiet room in the building</small>
              <p>Ships the fix from a graffiti-covered toilet stall because it&apos;s the one door that locks. No shame, all focus.</p>
            </div>
            <div className="persona">
              <img src="https://dndesigns.co.in/uploads/pages/brrat-scene-lan.jpg" alt="LAN party crew with BRRAT cans" />
              <h3>The LAN Gremlins</h3>
              <small>Seven screens, one extension cord</small>
              <p>A room that smells like Maggi and overheating laptops. They don&apos;t need a pro team to feel like one.</p>
            </div>
          </div>
        </div>
      </section>

      <CrashReveal />

      <section className="dark pad" style={{ paddingTop: "clamp(40px,5vw,80px)" }}>
        <div className="wrap">
          <ScrollLitText className="kin" accent="flag.">DN Designs didn&apos;t build a drink people use. It built a flag people fly.</ScrollLitText>
        </div>
      </section>

      <section id="name" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Beverage brand naming</div>
              <h2 className="t">A Sound Before <span className="a">a Word.</span></h2>
              <div className="sub">Shout it. Tag it. Wear it.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs started with a product and a blank page.</p>
              <p>
                The brand name had to work in a hostel corridor, on a wall and on a tee before it ever worked on a shelf. Short, rude, easy to shout, impossible to mishear.
              </p>
              <p className="end">BRRAT is a name you don&apos;t drink. You become it.</p>
            </div>
          </div>
          <div className="eq"><span>Brat</span><i>+</i><span>Rat</span><i>+</i><span>RR</span><i>=</i><b>BRRAT</b></div>
          <div className="eqk">
            <div>
              <h4>Brat</h4>
              <p>The attitude. Talks back, breaks rules, gets away with it. Every misfit has been called one.</p>
            </div>
            <div>
              <h4>Rat</h4>
              <p>The animal. Nocturnal, scrappy, unbothered, and impossible to get rid of. Thrives where nobody else wants to be.</p>
            </div>
            <div>
              <h4>RR</h4>
              <p>The rev. The doubled R is an engine catching before it takes off, and the buzz after the first sip.</p>
            </div>
          </div>
          <div className="gap" />
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-joyride.webp" alt="Two misfits in an open black Gypsy on a Delhi flyover at night clink All Day Chaos Classic and Watermelon cans" />
            <figcaption className="cap">Nocturnal, scrappy, unbothered. The rat was always in the name.</figcaption>
          </figure>
          <div className="big3d r2">Sip the chaos.</div>
        </div>
      </section>

      <section id="identity" className="dark pad lime-a">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Logo &amp; brand identity design</div>
              <h2 className="t">A Skull With <span className="a">Many Layers.</span></h2>
              <div className="sub">One mark. Multiple meanings.</div>
            </div>
            <div className="copy">
              <p className="lead">The challenge was drawing a feeling, not a product.</p>
              <p>
                DN Designs drew the wordmark heavy, squared and cut with blades. It runs up the full height of a slim can the way a number runs down the side of a racing bike.
              </p>
              <p>
                The skull is the before and the after in one drawing. The bone-white skull is you walking up to the fridge. The spray paint on top is what the can does to you.
              </p>
              <p className="end">Because BRRAT is all of it at once.</p>
            </div>
          </div>
          <div className="grid g2">
            <div className="tile t-ink" style={{ border: "1px solid #2f2a2b" }}>
              <img src="https://dndesigns.co.in/uploads/pages/brrat-logo-duo.webp" alt="BRRAT logo, two-tone, on asphalt" />
            </div>
            <div className="tile t-pink">
              <img src="https://dndesigns.co.in/uploads/pages/brrat-logo-white.webp" alt="BRRAT logo in white on hot pink" />
            </div>
          </div>
          <div className="gap" />
          <ol className="anat">
            <li>
              <div>
                <h4>Drippy X Eyes</h4>
                <p>Knocked out and wide awake at once. The drips are spray paint, so the mark belongs on a wall before it belongs on a shelf.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Horns</h4>
                <p>The brat. A little devil that says the trouble is the fun part, not the warning.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>The Grin</h4>
                <p>In on the joke. BRRAT never takes itself as seriously as the category does.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>The Bolt</h4>
                <p>The hit of caffeine, cut across the top corner of every can at the same angle. It is the one diagonal in a vertical system.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>The Wordmark Spine</h4>
                <p>A broken B, twin Rs, a fang in the A and a blade T, set vertically so the can reads like a racing number from across the store.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Bone on Asphalt</h4>
                <p>The skull never changes colour. Only the paint does, so every flavour is the same character in a different mood.</p>
              </div>
            </li>
          </ol>
          <div className="gap" />
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-mascot-masks.webp" alt="BRRAT skull mascot masks hanging on twine against a red backdrop, each sprayed in a flavour colour: sky blue, hot pink, yellow, violet and lime" loading="lazy" />
            <figcaption className="cap">Meet the mascot. One skull, a different mood in every flavour.</figcaption>
          </figure>
          <div className="gap" />
          <div className="pal">
            <div className="pal-row r2">
              <div className="pc lt" style={{ background: "#73D2F0" }}>
                <h4>Sky Riot</h4>
                <small>All Day Classic</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>73D2F0</dd>
                  <dt>RGB</dt>
                  <dd>115, 210, 240</dd>
                  <dt>CMYK</dt>
                  <dd>C 52  M 13  Y 0  K 6</dd>
                </dl>
              </div>
              <div className="pc" style={{ background: "#EE1F86" }}>
                <h4>Hot Bite</h4>
                <small>All Day Watermelon</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>EE1F86</dd>
                  <dt>RGB</dt>
                  <dd>238, 31, 134</dd>
                  <dt>CMYK</dt>
                  <dd>C 0  M 87  Y 44  K 7</dd>
                </dl>
              </div>
              <div className="pc lt" style={{ background: "#FAB70B" }}>
                <h4>Sunburn</h4>
                <small>All Day Tropical</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>FAB70B</dd>
                  <dt>RGB</dt>
                  <dd>250, 183, 11</dd>
                  <dt>CMYK</dt>
                  <dd>C 0  M 27  Y 96  K 2</dd>
                </dl>
              </div>
              <div className="pc" style={{ background: "#6F40A3" }}>
                <h4>Bruise</h4>
                <small>Instant Classic</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>6F40A3</dd>
                  <dt>RGB</dt>
                  <dd>111, 64, 163</dd>
                  <dt>CMYK</dt>
                  <dd>C 32  M 61  Y 0  K 36</dd>
                </dl>
              </div>
              <div className="pc lt" style={{ background: "#B5DC18" }}>
                <h4>Toxic</h4>
                <small>Instant Tropical</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>B5DC18</dd>
                  <dt>RGB</dt>
                  <dd>181, 220, 24</dd>
                  <dt>CMYK</dt>
                  <dd>C 18  M 0  Y 89  K 14</dd>
                </dl>
              </div>
              <div className="pc" style={{ background: "#DC1C2C" }}>
                <h4>Siren</h4>
                <small>Instant Watermelon</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>DC1C2C</dd>
                  <dt>RGB</dt>
                  <dd>220, 28, 44</dd>
                  <dt>CMYK</dt>
                  <dd>C 0  M 87  Y 80  K 14</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        <div className="gap" />
        <div className="mq" aria-hidden="true">
          <div>Loud <b>✕</b> Not Tidy <b>✕</b> Built for the Night <b>✕</b> Sip the Chaos <b>✕</b> Stay a BRRAT <b>✕</b> Loud <b>✕</b> Not Tidy <b>✕</b> Built for the Night <b>✕</b> Sip the Chaos <b>✕</b> Stay a BRRAT <b>✕</b>{' '}</div>
        </div>
      </section>

      <section id="nooff" className="noff">
        <div className="wrap">
          <div className="st">
            <div className="kick">Energy drink campaign line</div>
            <h2 className="big"><span>No</span><span>Off</span><span className="r">Switch.</span></h2>
            <p className="cap2">75 mg caffeine · Taurine · L-theanine · L-arginine</p>
            <p>
              DN Designs wrote BRRAT&apos;s energy line the way its audience talks: short, loud and a little rude. The skull is not on the can for decoration. It is the face you wear at 3 AM when everyone else has logged off.
            </p>
          </div>
          <figure className="tall">
            <img width="1300" height="5200" src="https://dndesigns.co.in/uploads/pages/brrat-mascot-tall.webp" alt="Night fisheye photo from above: a misfit on a wet neon street holds a giant BRRAT skull mascot mask up to the lens where his face should be" loading="lazy" />
          </figure>
        </div>
      </section>

      <section id="can" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink can design</div>
              <h2 className="t">Built to Start Trouble. <span className="a">Shelf Impact</span></h2>
              <div className="sub">Black. Unmissable.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs didn&apos;t design a can. It designed a dare.</p>
              <p>
                In a fridge full of chrome and claws, the loudest thing you can be is black. DN Designs made every BRRAT can asphalt first, with a bone-white skull, so one flavour colour hits like a neon sign on a dark street.
              </p>
              <p>
                The label is one continuous wrap: the wordmark spine on the left, the line across the top, the skull and bolt on the front, and a back of pack that plays it straight.
              </p>
              <p className="end">Black can. One loud colour. Zero apologies.</p>
            </div>
          </div>
          <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-bar-pour.webp" alt="An emo misfit at a basement gig bar tips a Watermelon Instant Chaos BRRAT can toward the lens, the energy drink pouring out and splashing on a bar crowded with Instant Chaos cans" />
          <div className="gap" />
          <ScrollLitText className="kin sm" accent="fight.">
            Six SKUs. Two ranges. One skull. A strict system: wordmark spine left, skull front, one paint colour per flavour. Dark enough to own the fridge. Loud enough to start a fight.
          </ScrollLitText>
          <div className="gap" />
          <div className="grid g2">
            <div className="range">
              <h3>All Day Chaos</h3>
              <small>Classic · Watermelon · Tropical</small>
              <p>
                The daylight palette. Sky blue, hot pink and sunburn yellow: bright, sweet-looking colours that are still dripping off a skull. Chaos you can carry to class.
              </p>
              <div className="dots"><i style={{ background: "var(--blue)" }} /><i style={{ background: "var(--pink)" }} /><i style={{ background: "var(--yel)" }} /></div>
            </div>
            <div className="range">
              <h3>Instant Chaos</h3>
              <small>Classic · Tropical · Watermelon</small>
              <p>The after-dark palette. Violet, toxic lime and siren red: the colours of a gig poster and a warning light. Same skull, sharper mood.</p>
              <div className="dots"><i style={{ background: "var(--vio)" }} /><i style={{ background: "var(--lime)" }} /><i style={{ background: "var(--red)" }} /></div>
            </div>
          </div>
          <div className="gap" />
          <div className="grid g3">
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-classic-allday.webp" alt="All Day Chaos Classic front label" />
              </div>
              <h3 style={{ color: "#1fa9d6" }}>Classic</h3>
              <small>All Day Chaos · Sky Riot</small>
              <p>The original. Sky blue is the calmest colour on the shelf until it&apos;s dripping off a skull, which is exactly the point.</p>
            </div>
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-watermelon-allday.webp" alt="All Day Chaos Watermelon front label" />
              </div>
              <h3 style={{ color: "var(--pink)" }}>Watermelon</h3>
              <small>All Day Chaos · Hot Bite</small>
              <p>Sweet with teeth. Hot pink takes the cute out of watermelon and hands it back with a grin.</p>
            </div>
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-tropical-allday.webp" alt="All Day Chaos Tropical front label" />
              </div>
              <h3 style={{ color: "#e29e00" }}>Tropical</h3>
              <small>All Day Chaos · Sunburn</small>
              <p>A holiday you didn&apos;t ask for. Yellow is the first colour the eye finds in a fridge, so Tropical is the range&apos;s flare.</p>
            </div>
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-classic-instant.webp" alt="Instant Chaos Classic front label" />
              </div>
              <h3 style={{ color: "var(--vio)" }}>Classic</h3>
              <small>Instant Chaos · Bruise</small>
              <p>The night shift. Violet reads as late, loud and a little bit bruised, the Classic for after the lights go off.</p>
            </div>
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-tropical-instant.webp" alt="Instant Chaos Tropical front label" />
              </div>
              <h3 style={{ color: "#8fb20a" }}>Tropical</h3>
              <small>Instant Chaos · Toxic</small>
              <p>Lime that looks radioactive on purpose. The most acidic colour in the system for the sharpest flavour story.</p>
            </div>
            <div className="sku">
              <div className="lab">
                <img src="https://dndesigns.co.in/uploads/pages/brrat-front-watermelon-instant.webp" alt="Instant Chaos Watermelon front label" />
              </div>
              <h3 style={{ color: "var(--red)" }}>Watermelon</h3>
              <small>Instant Chaos · Siren</small>
              <p>Red alert. The same fruit as its pink sibling, turned up to a warning light.</p>
            </div>
          </div>
          <div className="gap" />
          <div className="head" style={{ marginBottom: "clamp(28px,3vw,40px)" }}>
            <div>
              <div className="kick">Packaging design system</div>
              <h2 className="t" style={{ fontSize: "clamp(34px,4vw,60px)" }}>What Stays. <span className="a">What Flexes.</span></h2>
            </div>
            <div className="copy">
              <p><b>Fixed on every can:</b> asphalt ground and bone skull, the vertical wordmark spine, &quot;Sip the chaos. Stay a BRRAT.&quot; across the top, the bolt angle and the back-of-pack grid.</p>
              <p><b>Flexes per flavour:</b> one paint colour across the Rs, bolt, horns, eyes and grin; the flavour name; the range box; the nutrition panel.</p>
              <p className="end">
                The launch shoot ran on the first label, which said &quot;Energy drink&quot;. For production the front moved to &quot;Caffeinated Beverage&quot;. Regulation changed the words, not the attitude.
              </p>
            </div>
          </div>
          <FlavourSwap />
        </div>
      </section>

      <section id="standout" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Shelf impact &amp; competitor analysis</div>
              <h2 className="t">One Black Shelf. <span className="a">Six Loud Cans.</span></h2>
              <div className="sub">How DN Designs made BRRAT impossible to miss.</div>
            </div>
            <div className="copy">
              <p className="lead">The energy aisle is a wall of black, chrome and claws. We didn&apos;t fight it with more noise. We fought it with clarity.</p>
              <p>
                Stand in front of any energy-drink fridge in India and squint. The big players melt into one dark mass: navy flames, green scratches, silver stripes, metallic gradients that all reflect the same tube light. Every brand is shouting the same thing, so nobody is heard.
              </p>
              <p>
                Our job as DN Designs was to make a new brand from Ludhiana win a three-second glance against names with decades of head start and global ad budgets. The can had to do all the work.
              </p>
              <p className="end">If you can&apos;t outspend them, out-see them.</p>
            </div>
          </div>
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-shelf-aisle.jpg" alt="Supermarket energy drink shelf where a block of six BRRAT cans in sky blue, hot pink, yellow, violet, lime and red stands out among dark rival cans, packaging design by DN Designs" />
            <figcaption className="cap">The squint test: the rivals turn into one dark mass, and BRRAT stays six colours and a grin.</figcaption>
          </figure>
          <div className="squint">
            <div>
              <strong>3 sec</strong>
              <span>The glance</span>
              <p>A shopper decides in about three seconds. Brand, flavour and attitude all have to land before they look away.</p>
            </div>
            <div>
              <strong>3 m</strong>
              <span>The distance</span>
              <p>Every SKU had to be identifiable from the end of the aisle, before a single word is readable.</p>
            </div>
            <div>
              <strong>100 px</strong>
              <span>The thumbnail</span>
              <p>On quick-commerce apps the can shows up at the size of a fingernail. It had to work there too.</p>
            </div>
          </div>
          <div className="gap" />
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-shelf-aisle.jpg" alt="Convenience-store fridge of dark rival energy drinks with one shelf of six BRRAT flavours popping out, energy drink can design by DN Designs" />
            <figcaption className="cap">Same test, cold-aisle version: one shelf of BRRAT, and the fridge has a focal point.</figcaption>
          </figure>
          <div className="gap" />
          <ScrollLitText className="kin sm" accent="paint.">
            The category sells chrome. We sold paint. Flat, loud, honest colour on matte black, the way a misfit tags a wall.
          </ScrollLitText>
          <div className="gap" />
          <div className="kick">The category code vs the BRRAT move</div>
          <table className="codes">
            <thead>
              <tr>
                <th>What everyone else does</th>
                <th>What we did instead</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Chrome &amp; gradients</b>Metallic fades and foil effects that look premium up close and turn to grey mush across an aisle.</td>
                <td><b>Matte black + one flat colour</b>Asphalt black with a single spray-paint colour per SKU. Nothing to blend, nothing to reflect, maximum contrast.</td>
              </tr>
              <tr>
                <td><b>Abstract symbols</b>Claws, flames, wings and bulls: marks that signal &quot;extreme&quot; but say nothing about who drinks them.</td>
                <td><b>A face that grins</b>The skull with drippy X eyes is a face, and eyes find faces first. It&apos;s funny, not angry, and that&apos;s the brand in one look.</td>
              </tr>
              <tr>
                <td><b>Horizontal logo, centre front</b>Disappears the moment cans are faced tight or a price strip cuts across the bottom.</td>
                <td><b>The vertical spine</b>BRRAT runs top to bottom down the left edge, so it reads on every can in a tightly packed row, even half hidden.</td>
              </tr>
              <tr>
                <td><b>Aggression as the mood</b>Gym pump, metal, adrenaline. Every brand chasing the same alpha.</td>
                <td><b>Misfit humour</b>&quot;Sip the chaos. Stay a BRRAT.&quot; A wink to the kids who were never in those ads.</td>
              </tr>
              <tr>
                <td><b>Flavour as the hero</b>Fruit photos and flavour names fighting the logo for attention.</td>
                <td><b>Moment as the hero</b>Two ranges, All Day Chaos and Instant Chaos, so you pick by mood first and flavour second.</td>
              </tr>
            </tbody>
          </table>
          <div className="gap" />
          <div className="head" style={{ marginBottom: "clamp(20px,3vw,40px)" }}>
            <div>
              <div className="kick">Our Approach</div>
              <h2 className="t">Eight Ways <span className="a">We Broke the Aisle.</span></h2>
              <div className="sub">Every decision earns its place on the shelf.</div>
            </div>
          </div>
          <ol className="ways">
            <li>
              <div>
                <h4>Black as a canvas, not a mood</h4>
                <p>
                  Rivals use dark cans to look tough. We used black as a blank wall, so the only thing on it is the colour and the skull. Dark backgrounds make bright colours look brighter, so every flavour hits like neon on a night street.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>One colour per flavour, zero gradients</h4>
                <p>
                  Sky blue, hot pink, sunburn yellow, violet, toxic lime and siren red. Each SKU owns exactly one flat ink. Flat colour survives fluorescent light, glass doors, phone cameras and cheap print better than any metallic effect.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>The six-colour billboard</h4>
                <p>
                  Faced together, the six SKUs form a spectrum block that reads as one giant sign. The system is built to be stocked in colour order. One can is a product; six in a row is an ad.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>A face the eye can&apos;t skip</h4>
                <p>
                  People notice faces before anything else. The skull&apos;s X eyes and dripping grin give BRRAT a face in a category of claws and flames, and the grin tells you it&apos;s in on the joke.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>A spine that survives the shelf</h4>
                <p>
                  The vertical wordmark sits on the left edge of every can. Price strips, rails and tight facings can hide the bottom and the sides of a can, but never the whole spine.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>A line across the lid</h4>
                <p>
                  &quot;Sip the chaos. Stay a BRRAT.&quot; runs around the top of the label, the part you see first when you look down into a fridge or cooler. The attitude lands before the shopper even picks the can up.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>Two ranges you can read in a glance</h4>
                <p>
                  All Day Chaos takes the daylight palette, Instant Chaos the after-dark one. Same skull, different mood, so the range grows without a redesign and the shelf stays organised.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>Built for the thumbnail</h4>
                <p>
                  We designed every SKU to hold up at quick-commerce size. At 100 pixels the claws and flames of rivals turn to noise, but a flat colour, a black can and a white skull still read instantly.
                </p>
              </div>
            </li>
          </ol>
          <div className="gap" />
          <ScrollLitText className="kin sm" accent="first.">Recognisable before readable. Remembered before tasted. Picked first.</ScrollLitText>
        </div>
      </section>

      <section className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Product photography direction</div>
              <h2 className="t">A Can That Lives <span className="a">After Dark.</span></h2>
              <div className="sub">Rooftops. Gigs. Flyovers.</div>
            </div>
            <div className="copy">
              <p className="lead">Every visual choice says main-character energy for side characters.</p>
              <p>
                DN Designs directed the product photography where the misfits actually are: on a parapet at blue hour, on a stage monitor in a basement gig, on a kerb under a flyover. Never on a podium, never in a gym.
              </p>
            </div>
          </div>
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-wild-roof2.jpg" alt="Instant Chaos Watermelon can on a Delhi rooftop parapet at blue hour" />
            <figcaption className="cap">Instant Chaos Watermelon on a Delhi rooftop.</figcaption>
          </figure>
          <div className="gap" style={{ height: "clamp(12px,1.6vw,22px)" }} />
          <div className="grid g2">
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-wild-gig.jpg" alt="Instant Chaos Classic can on a stage monitor at a basement gig" />
              <figcaption className="cap">Instant Chaos Classic at a basement gig.</figcaption>
            </figure>
            <figure className="off">
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-wild-flyover.jpg" alt="All Day Chaos Tropical can on a kerb under a Mumbai flyover" />
              <figcaption className="cap">All Day Chaos Tropical under a Mumbai flyover.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="colour" className="dark pad">
        <div className="wrap">
          <div className="kick">Brand colour palette &amp; typography</div>
          <h2 className="ct">Colour wasn&apos;t decoration.<br />It was <span>spray paint.</span></h2>
          <div className="head" style={{ margin: "clamp(40px,5vw,64px) 0 clamp(40px,5vw,64px)" }}>
            <div />
            <div className="copy lime-a">
              <p className="lead">DN Designs didn&apos;t pick colours that looked good. It picked colours you could tag a wall with.</p>
              <p>
                Two neutrals hold the system still: asphalt and bone. Six paint colours do all the shouting, one per flavour, never two on one can. Three typefaces carry the voice, from a shout to the small print.
              </p>
            </div>
          </div>
          <div className="pal">
            <div className="pal-row r1">
              <div className="aa" style={{ backgroundImage: "url(https://dndesigns.co.in/uploads/pages/brrat-wild-gig.jpg)" }}><span className="g" style={{ fontFamily: "var(--font-blare)" }}>Aa</span><b style={{ fontFamily: "var(--font-blare)", fontWeight: "400" }}>BLARE</b><small>Display &amp; flavour names</small></div>
              <div className="pc" style={{ background: "#231F20", border: "1px solid #3a3435" }}>
                <h4>Asphalt</h4>
                <small>The ground of every can</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>231F20</dd>
                  <dt>RGB</dt>
                  <dd>35, 31, 32</dd>
                  <dt>CMYK</dt>
                  <dd>C 0  M 0  Y 0  K 100</dd>
                </dl>
              </div>
              <div className="pc lt" style={{ background: "#ECE8E1" }}>
                <h4>Bone</h4>
                <small>The skull, never changes</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>ECE8E1</dd>
                  <dt>RGB</dt>
                  <dd>236, 232, 225</dd>
                  <dt>CMYK</dt>
                  <dd>C 0  M 2  Y 5  K 7</dd>
                </dl>
              </div>
            </div>
            <div className="pal-row r3">
              <div className="aa" style={{ backgroundImage: "url(https://dndesigns.co.in/uploads/pages/brrat-crew.webp)" }}><span className="g" style={{ fontFamily: "var(--font-barlow)" }}>Aa</span><b style={{ fontFamily: "var(--font-barlow)", fontWeight: "400", textTransform: "uppercase" }}>Barlow Condensed SemiBold</b><small>Claims &amp; headlines</small></div>
              <div className="aa" style={{ backgroundImage: "url(https://dndesigns.co.in/uploads/pages/brrat-fisheye.webp)" }}><span className="g" style={{ fontFamily: "var(--font-montserrat)", fontWeight: "700" }}>Aa</span><b style={{ fontFamily: "var(--font-montserrat)", fontWeight: "700" }}>Montserrat</b><small>Body &amp; back of pack</small></div>
            </div>
          </div>
        </div>
      </section>

      <section id="plan" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink marketing &amp; campaign planning</div>
              <h2 className="t">A Launch Planned <span className="a">Like a Prank.</span></h2>
              <div className="sub">How DN Designs planned BRRAT&apos;s way into the world.</div>
            </div>
            <div className="copy">
              <p className="lead">
                DN Designs planned the launch the way a misfit plans a stunt: tease it, drop it, tag the streets, then keep the story going.
              </p>
              <p>
                The campaign plan came out of the same strategy as the can. Every beat answers one question: would a misfit share this? If a post, poster or shoot could belong to any other energy drink brand, DN Designs cut it.
              </p>
              <p className="end">Plan the chaos. Then let it loose.</p>
            </div>
          </div>
          <div className="plan">
            <div style={{ "--c": "var(--blue)" }}>
              <small>Phase 01</small>
              <h3>Tease</h3>
              <p>Glitch type, half-seen skulls and dares in BLARE. The brand arrives as a rumour before it arrives as a product.</p>
            </div>
            <div style={{ "--c": "var(--pink)" }}>
              <small>Phase 02</small>
              <h3>Drop</h3>
              <p>The launch shoot and a six-post Instagram carousel that reads as one dare, built to be screenshotted and sent to a friend.</p>
            </div>
            <div style={{ "--c": "var(--yel)" }}>
              <small>Phase 03</small>
              <h3>Tag</h3>
              <p>Street posters of the six labels and the carousel, wheat-pasted in market lanes, so BRRAT shows up where its audience actually walks.</p>
            </div>
            <div style={{ "--c": "var(--lime)" }}>
              <small>Phase 04</small>
              <h3>Keep it loud</h3>
              <p>
                A campaign world of 90s print-ad energy: the crew on a Maruti 800, the well of death, a fuel pump that pours BRRAT. Content pillars the brand can run for years.
              </p>
            </div>
          </div>
          <div className="own" style={{ marginTop: "clamp(40px,5vw,72px)" }}>
            <div>
              <h4>Channel</h4>
              <small>Instagram first</small>
              <p>DN Designs planned the rollout around the feed, where the BRRAT audience discovers brands and decides what&apos;s worth wearing.</p>
            </div>
            <div>
              <h4>Tone</h4>
              <small>Contrast lines</small>
              <p>Short, rude, funny copy. Never &quot;beast mode&quot;. Always in on the joke.</p>
            </div>
            <div>
              <h4>Look</h4>
              <small>Flash at 3am</small>
              <p>Hard flash, real alt kids, too close and too late. No studio smiles.</p>
            </div>
            <div className="us">
              <h4>Rule</h4>
              <small>The test</small>
              <p>If it could be any other energy drink&apos;s post, it doesn&apos;t run.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="feed" className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Social media launch</div>
              <h2 className="t">A Feed Built to <span className="a">Pick a Fight.</span></h2>
              <div className="sub">Six posts. One dare.</div>
            </div>
            <div className="copy">
              <p className="lead">No studio smiles. Real alt kids, too much flash, slightly wrong on purpose.</p>
              <p>
                DN Designs wrote the launch carousel as a dare in six panels. Glitch type in BLARE, contrast-line copy and red against blue. Each frame is shot like a scene photographer would: too close, too late at night, and fully committed.
              </p>
              <p className="end">This feed was built for the ones who never log off.</p>
            </div>
          </div>
          <div className="grid g3 feed">
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide1.jpg" alt="BRRAT social media launch post 1: girl biting a BRRAT can" />
              <figcaption className="cap">01 The bite<small>Introduce the attitude before the product.</small></figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide2.jpg" alt="BRRAT social media launch post 2: Side effects include" />
              <figcaption className="cap">02 The side effects<small>Zero patience for average.</small></figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide3.jpg" alt="BRRAT social media launch post 3: This isn't commercial" />
              <figcaption className="cap">03 The challenge<small>Take the can. Face the chaos.</small></figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide4.jpg" alt="BRRAT social media launch post 4: Take it or stay boring" />
              <figcaption className="cap">04 The ultimatum<small>Take it, or stay boring.</small></figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide5.jpg" alt="BRRAT social media launch post 5: misfit sitting on a giant can" />
              <figcaption className="cap">05 The monument<small>The can as landmark.</small></figcaption>
            </figure>
            <figure>
              <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-slide6.jpg" alt="BRRAT social media launch post 6: Red or blue" />
              <figcaption className="cap">06 The choice<small>Red or blue? Pick a side.</small></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="campaign" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink campaign</div>
              <h2 className="t">Chaos Is the <span className="a">Product Shot.</span></h2>
              <div className="sub">90s print ads. Bike brawls. Flash at 3am.</div>
            </div>
            <div className="copy">
              <p className="lead">Some of the strongest frames have no can in them at all.</p>
              <p>
                DN Designs built the energy drink campaign from 90s print ads, bike-brawl games and party flash photography. The crew on a Maruti 800, the well of death, a street dog in a spiked collar. If the frame feels like BRRAT, the logo can wait.
              </p>
              <p className="end">Recognisable before readable.</p>
            </div>
          </div>
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-crew.webp" alt="Misfit crew piled on a white Maruti 800 at night" />
            <figcaption className="cap">Bring the whole crew.</figcaption>
          </figure>
          <div className="split" style={{ marginTop: "clamp(60px,8vw,120px)" }}><span>Gravity is a</span><span>Suggestion</span></div>
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-well.jpg" alt="Misfits screaming at the well of death" />
          </figure>
          <div className="split" style={{ marginTop: "clamp(60px,8vw,120px)" }}><span>Fill It Up</span><span>With Chaos</span></div>
          <figure style={{ maxWidth: "760px", margin: "0 auto" }}>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-station.webp" alt="A nerdy misfit at a BRRAT-branded fuel station at night fills a rusty, mud-caked 80s hatchback with red Watermelon Instant Chaos straight from the pump" />
            <figcaption className="cap">No petrol. No diesel. 250 ml of Instant Chaos, straight from the pump.</figcaption>
          </figure>
        </div>
      </section>

      <section className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Name to market</div>
              <h2 className="t">One Studio. <span className="a">Every Touchpoint.</span></h2>
              <div className="sub">From a blank page to a cold fridge.</div>
            </div>
            <div className="copy">
              <p className="lead">Each stage handed the next a finished asset.</p>
              <p>Because DN Designs held the idea from the name to the street, the brand arrived in market already speaking with one voice.</p>
            </div>
          </div>
          <ol className="steps">
            <li>
              <h4>Naming</h4>
              <p>BRRAT and the line &quot;Sip the chaos. Stay a BRRAT.&quot;</p>
            </li>
            <li>
              <h4>Identity</h4>
              <p>Wordmark, skull character and colour system.</p>
            </li>
            <li>
              <h4>Packaging</h4>
              <p>Six labels across All Day Chaos and Instant Chaos.</p>
            </li>
            <li>
              <h4>Content</h4>
              <p>The launch shoot and the six-post carousel.</p>
            </li>
            <li>
              <h4>Launch</h4>
              <p>Instagram rollout and street posters.</p>
            </li>
          </ol>
          <div className="gap" />
          <div className="kick">What DN Designs delivered</div>
          <h2 className="t" style={{ fontSize: "clamp(34px,4vw,60px)" }}>One Idea, <span className="a">Carried Through Ten Pieces of Work.</span></h2>
          <ul className="deliv">
            <li><b>Brand strategy</b>Positioning, audience and the misfit insight</li>
            <li><b>Competitor analysis</b>The energy drink aisle, studied before drawing</li>
            <li><b>Brand naming</b>BRRAT, and the line &quot;Sip the chaos. Stay a BRRAT.&quot;</li>
            <li><b>Logo design</b>The vertical wordmark and the skull character</li>
            <li><b>Brand identity</b>Colour palette, typography and tone of voice</li>
            <li><b>Packaging design</b>Six can labels across two ranges</li>
            <li><b>Photography direction</b>The launch shoot and in-the-wild product shots</li>
            <li><b>Social media launch</b>The six-post Instagram carousel</li>
            <li><b>Campaign planning</b>Tease, drop, tag and the campaign world</li>
            <li><b>Street launch</b>Posters wheat-pasted in market lanes</li>
          </ul>
          <div className="gap" />
          <figure>
            <img className="r" src="https://dndesigns.co.in/uploads/pages/brrat-scene-wall.jpg" alt="BRRAT posters wheat-pasted in a market lane" />
            <figcaption className="cap">Street launch: the six labels and the carousel, wheat-pasted in a market lane.</figcaption>
          </figure>
        </div>
      </section>

      <section id="faq" className="soft pad">
        <div className="wrap">
          <div className="kick" style={{ textAlign: "center" }}>Energy drink branding FAQ</div>
          <h2 className="t" style={{ textAlign: "center" }}>Good <span className="a">Questions.</span></h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="dark close">
        <div className="wrap">
          <div className="tags"><span>Branding</span><span>Strategy</span><span>Naming</span><span>Identity</span><span>Packaging</span><span>Campaign</span></div>
          <h2>BRRAT</h2>
          <div className="hash">#SigningOff</div>
          <p>Your Brand. Our Expertise. Let&apos;s Build Something Worth Noticing.</p>
          <div className="kick" style={{ color: "#8d8682", marginTop: "56px" }}>Energy drink branding and packaging design agency, India</div>
          <h3 style={{ font: "400 clamp(30px,3.4vw,52px)/1 var(--font-barlow),sans-serif", textTransform: "uppercase", marginTop: "12px" }}>
            Building a beverage brand? Let&apos;s talk.
          </h3>
          <p style={{ fontWeight: "400", maxWidth: "60ch", fontSize: "16px", color: "#cfc8c2" }}>
            DN Designs builds brand identity and packaging for energy drink, beverage and FMCG brands, from strategy and naming to the final printed can. Tell us about your product and we&apos;ll come back with an approach and a quote.
          </p>
          <div className="cta"><a className="p" href="https://dndesigns.co.in/contact-us" target="_blank" rel="noopener">Start a project</a><a href="https://dndesigns.co.in/case-studies" target="_blank" rel="noopener">More case studies</a></div>
        </div>
        <div className="brfoot">
          <div className="wrap"><span>DN Designs · Branding &amp; packaging design agency, Noida</span><span>BRRAT · Marketed by Velmore Foods and Beverages, Ludhiana</span></div>
        </div>
      </section>
    </div>
  );
}
