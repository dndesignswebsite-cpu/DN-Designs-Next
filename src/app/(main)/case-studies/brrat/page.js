export const dynamic = "force-dynamic";
export const revalidate = 0;


/* eslint-disable @next/next/no-img-element */
import './brrat-case-study.css';

// ---- client components (animation / scroll / click logic lives in these) ----
import Cover from '@/Components/BrratCaseStudy/Cover';
import ScrollLitText from '@/Components/BrratCaseStudy/ScrollLitText';
import CrashReveal from '@/Components/BrratCaseStudy/CrashReveal';
import AlleyTorch from '@/Components/BrratCaseStudy/AlleyTorch';
import OwnCards from '@/Components/BrratCaseStudy/OwnCards';
import Challenges from '@/Components/BrratCaseStudy/Challenges';
import FlavourSwap from '@/Components/BrratCaseStudy/FlavourSwap';
// ---- data ----
import { IMG } from '@/Components/BrratCaseStudy/assets';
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



// Top bar: sits under the main website header, then sticks to the top on scroll.
function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="studio">
          DN Designs <span>/ Case Studies</span>
        </div>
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

    <>
    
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
     
      
      <Cover />

      <div className="wrap pt">
        {/* <div className="vid" role="img" aria-label="Placeholder for the BRRAT energy drink 3D can video by DN Designs">
          3D video
        </div> */}
        {/* <div className="wrap pt"> */}
        <video autoPlay muted loop playsInline src="https://dndesigns.co.in/uploads/videos/brrat-case-study-3d-video.mp4" className="img-fluid brrat-case-study-3d-video-class">
</video>
      {/* </div> */}
      </div>


      <section className="pad">
        <div className="wrap">
          <ScrollLitText className="kin" accent="permission.">
            {
              'Caffeine is the medium. The real product is permission. BRRAT turns a can of energy into a membership card for the misfits, the night-shifters and the gloriously weird who were never cast in an energy drink ad.'
            }
          </ScrollLitText>
        </div>
      </section>
      <section id="making">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink branding case study</div>
              <h2 className="t">
                An energy drink brand <span className="a">BRRAT.</span>
              </h2>
              <div className="sub">Turning chaos into a brand.</div>
            </div>
            <div className="copy">
              <p className="lead">Every energy drink is shouting at the same guy.</p>
              <p>
                Velmore Foods and Beverages, Ludhiana, came to DN Designs with a drink and nothing else: no name, no face, no voice. A 250
                ml can with 75 mg of caffeine, taurine, L-theanine and L-arginine, built for focus as much as kick.
              </p>
              <p>
                DN Designs built everything around it. The name, the line, the skull, three flavours of one loud can, the launch shoot, the
                Instagram rollout and the street launch were all made by one studio around one idea.
              </p>
              <p className="end">The goal: a can a misfit puts on their desk on purpose.</p>
            </div>
          </div>
          <div className="brief">
            <div>
              <h3>The objective</h3>
              <p>
                An energy drink brand identity and can packaging that a new beverage company could launch against global giants, with a
                voice young India would actually wear.
              </p>
            </div>
            <div>
              <h3>The problem</h3>
              <p>
                The energy drink aisle is a wall of black cans, claws, flames and wings, all chasing the same alpha. A new brand that shouts
                the same way disappears. One that whispers is never picked up.
              </p>
            </div>
            <div>
              <h3>The scope</h3>
              <p>
                Brand strategy, brand naming, tagline, logo and skull character design, three-flavour can packaging design, product
                photography direction, social media launch, campaign planning and street launch.
              </p>
            </div>
          </div>
          <div className="big3d pair l">Sip the chaos.</div>
          <div className="grid g2">
            <figure>
              <img className="r" src={IMG.ig1} alt="Alt girl biting a BRRAT can" />
              <figcaption className="cap">BRRAT stands for permission, not perfection.</figcaption>
            </figure>
            <figure className="off">
              <img
                className="r"
                src={IMG.fisheye}
                alt="Night fisheye flash shot of an alt girl crouching on an empty flyover under sodium street lights"
              />
              <figcaption className="cap">It&apos;s not a phase. It&apos;s a flavour.</figcaption>
            </figure>
          </div>
          <div className="big3d pair r">Stay a BRRAT.</div>
          <div className="grid g2">
            <figure className="off">
              <img className="r" src={IMG.dog} alt="Snarling street dog in a spiked collar" />
              <figcaption className="cap">Bite back.</figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.ig5} alt="Misfit sitting on a giant BRRAT can at night" />
              <figcaption className="cap">The can is the monument. The crew is the cast.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="thought" className="pad dark ill">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink brand strategy</div>
              <h2 className="t">
                Everything <span className="a">we built.</span>
              </h2>
              <div className="sub">The idea. The insight. The audience. Before the brand came alive.</div>
            </div>
            <div className="copy">
              <p className="lead">BRRAT isn&apos;t an energy drink. It&apos;s a side you pick.</p>
              <p>
                Walk the cold aisle and the category tells one story: extreme sports, gym pump, RGB esports, claws and chrome. Every can is
                aimed at the same alpha, and every brand is fighting to be him.
              </p>
              <p>
                DN Designs looked the other way, at the kids who were never in those ads. The one cramming at 4am on a hostel floor. The
                coder in the only quiet stall in the building. The rooftop smoker with a sketchbook. The LAN-party gremlins. They don&apos;t
                drink energy to be extreme. They drink it to keep going at the thing nobody asked them to do.
              </p>
              <p className="end">So DN Designs stopped selling adrenaline and started selling belonging.</p>
            </div>
          </div>
          <AlleyTorch />
          <OwnCards>
            <div>
              <i className="own-art">
                <img src={IMG.illWings} alt="Hand-drawn wings with a stunt rider" loading="lazy" />
              </i>
              <h4>The wings</h4>
              <small>Owns</small>
              <p>Extreme sport, altitude, the stunt. Cannot claim the kid who&apos;s never been near a ramp.</p>
              <span className="nope">Not the misfit</span>
            </div>
            <div>
              <i className="own-art">
                <img src={IMG.illClaws} alt="Hand-drawn claw scratches with a controller and chain" loading="lazy" />
              </i>
              <h4>The claws</h4>
              <small>Owns</small>
              <p>Gaming, metal, aggression. Cannot claim humour, or anyone who&apos;s in on the joke.</p>
              <span className="nope">Not the joke</span>
            </div>
            <div>
              <i className="own-art">
                <img src={IMG.illValue} alt="Hand-drawn pyramid of blank cans with a price tag" loading="lazy" />
              </i>
              <h4>The value can</h4>
              <small>Owns</small>
              <p>Price and volume in every kirana. Cannot claim identity, or anything worth wearing.</p>
              <span className="nope">Not the identity</span>
            </div>
            <div className="us">
              <i className="own-art">
                <img src={IMG.skullWatermelonAllday} alt="The BRRAT skull, drippy X eyes, horns and grin" loading="lazy" />
              </i>
              <h4>BRRAT</h4>
              <small>The gap</small>
              <p>The misfit. Nobody owns the weird kid. So we built the brand they&apos;d put a sticker of on their laptop.</p>
            </div>
          </OwnCards>
        </div>
      </section>
      <Challenges />
      <section className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Gen Z consumer insight</div>
              <h2 className="t">
                Drawn by behaviour, <span className="a">not by age.</span>
              </h2>
              <div className="sub">Three misfits. One can.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs never wrote &quot;18 to 24, urban, male&quot;.</p>
              <p>
                The team wrote scenes instead. Each one is a person doing something slightly unhinged with complete conviction, at an hour
                when the rest of the house is asleep. If a scene made the studio laugh and wince at once, that was the BRRAT consumer.
              </p>
            </div>
          </div>
          <div className="grid g3">
            <div className="persona">
              <img src={IMG.sceneRoof} alt="Rooftop misfit at blue hour with a BRRAT can" />
              <h3>The Rooftop Rebel</h3>
              <small>Blue hour, above the noise</small>
              <p>
                The one who goes up when everyone else goes out. Sketchbook, headphones, a can on the parapet and the whole city under their
                boots.
              </p>
            </div>
            <div className="persona" style={{ marginTop: 'clamp(0px,6vw,90px)' }}>
              <img src={IMG.sceneCoder} alt="Coder on a toilet in a graffiti stall with a BRRAT can" />
              <h3>The Stall Coder</h3>
              <small>The only quiet room in the building</small>
              <p>Ships the fix from a graffiti-covered toilet stall because it&apos;s the one door that locks. No shame, all focus.</p>
            </div>
            <div className="persona">
              <img src={IMG.sceneLan} alt="LAN party crew with BRRAT cans" />
              <h3>The LAN Gremlins</h3>
              <small>Seven screens, one extension cord</small>
              <p>A room that smells like Maggi and overheating laptops. They don&apos;t need a pro team to feel like one.</p>
            </div>
          </div>
        </div>
      </section>
      <CrashReveal />
      <section className="dark pad" style={{ paddingTop: 'clamp(40px,5vw,80px)' }}>
        <div className="wrap">
          <ScrollLitText className="kin brand" accent="flag.">
            {"We didn't build a drink people use. We built a flag people fly."}
          </ScrollLitText>
        </div>
      </section>
      <section id="name" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Beverage brand naming</div>
              <h2 className="t">
                A sound before <span className="a">a word.</span>
              </h2>
              <div className="sub">Shout it. Tag it. Wear it.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs started with a product and a blank page.</p>
              <p>
                The brand name had to work in a hostel corridor, on a wall and on a tee before it ever worked on a shelf. Short, rude, easy
                to shout, impossible to mishear.
              </p>
              <p className="end">BRRAT is a name you don&apos;t drink. You become it.</p>
            </div>
          </div>
          <div className="eq">
            <span>Brat</span>
            <i>+</i>
            <span>Rat</span>
            <i>+</i>
            <span>RR</span>
            <i>=</i>
            <b>BRRAT</b>
          </div>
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
          <div className="gap"></div>
          <figure>
            <img
              className="r"
              src={IMG.joyride}
              alt="Two misfits in an open black Gypsy on a Delhi flyover at night clink All Day Chaos Classic and Watermelon cans"
            />
            <figcaption className="cap">Nocturnal, scrappy, unbothered. The rat was always in the name.</figcaption>
          </figure>
          <div className="big3d r2" style={{ textAlign: 'center' }}>
            Sip the chaos.
          </div>
        </div>
      </section>
      <section id="identity" className="dark pad lime-a">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Logo &amp; brand identity design</div>
              <h2 className="t">
                A skull with <span className="a">many layers.</span>
              </h2>
              <div className="sub">One mark. Multiple meanings.</div>
            </div>
            <div className="copy">
              <p className="lead">The challenge was drawing a feeling, not a product.</p>
              <p>
                DN Designs drew the wordmark heavy, squared and cut with blades. It runs up the full height of a slim can the way a number
                runs down the side of a racing bike.
              </p>
              <p>
                The skull is the before and the after in one drawing. The bone-white skull is you walking up to the fridge. The spray paint
                on top is what the can does to you.
              </p>
              <p className="end">Because BRRAT is all of it at once.</p>
            </div>
          </div>
          <div className="grid g2">
            <div className="tile t-ink" style={{ border: '1px solid #2f2a2b' }}>
              <img src={IMG.logoDuo} alt="BRRAT logo, two-tone, on asphalt" />
            </div>
            <div className="tile t-pink">
              <img src={IMG.logoWhite} alt="BRRAT logo in white on hot pink" />
            </div>
          </div>
          <div className="gap"></div>
          <ol className="anat">
            <li>
              <div>
                <h4>Drippy X eyes</h4>
                <p>
                  Knocked out and wide awake at once. The drips are spray paint, so the mark belongs on a wall before it belongs on a shelf.
                </p>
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
                <h4>The grin</h4>
                <p>In on the joke. BRRAT never takes itself as seriously as the category does.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>The bolt</h4>
                <p>
                  The hit of caffeine, cut across the top corner of every can at the same angle. It is the one diagonal in a vertical
                  system.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>The wordmark spine</h4>
                <p>
                  A broken B, twin Rs, a fang in the A and a blade T, set vertically so the can reads like a racing number from across the
                  store.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h4>Bone on Asphalt</h4>
                <p>The skull never changes colour. Only the paint does, so every flavour is the same character in a different mood.</p>
              </div>
            </li>
          </ol>
          <div className="gap"></div>
          <figure>
            <img
              className="r"
              src={IMG.mascotMasks}
              alt="BRRAT skull mascot masks hanging on twine against a red backdrop, each sprayed in a flavour colour: sky blue, hot pink and yellow"
              loading="lazy"
            />
            <figcaption className="cap">Meet the mascot. One skull, a different mood in every flavour.</figcaption>
          </figure>
          <div className="gap"></div>
          <div className="pal">
            <div className="pal-row r2">
              <div className="pc lt" style={{ background: '#73D2F0' }}>
                <h4>Sky Riot</h4>
                <small>All Day Classic</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>73D2F0</dd>
                  <dt>RGB</dt>
                  <dd>115, 210, 240</dd>
                  <dt>CMYK</dt>
                  <dd>C 52 M 13 Y 0 K 6</dd>
                </dl>
              </div>
              <div className="pc" style={{ background: '#EE1F86' }}>
                <h4>Hot Bite</h4>
                <small>All Day Watermelon</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>EE1F86</dd>
                  <dt>RGB</dt>
                  <dd>238, 31, 134</dd>
                  <dt>CMYK</dt>
                  <dd>C 0 M 87 Y 44 K 7</dd>
                </dl>
              </div>
              <div className="pc lt" style={{ background: '#FAB70B' }}>
                <h4>Sunburn</h4>
                <small>All Day Tropical</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>FAB70B</dd>
                  <dt>RGB</dt>
                  <dd>250, 183, 11</dd>
                  <dt>CMYK</dt>
                  <dd>C 0 M 27 Y 96 K 2</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        <div className="gap"></div>
        <div className="mq" aria-hidden="true">
          <div>
            Loud <b>✕</b> Not Tidy <b>✕</b> Built for the Night <b>✕</b> Sip the Chaos <b>✕</b> Stay a BRRAT <b>✕</b> Loud <b>✕</b> Not Tidy{' '}
            <b>✕</b> Built for the Night <b>✕</b> Sip the Chaos <b>✕</b> Stay a BRRAT <b>✕</b>{' '}
          </div>
        </div>
      </section>
      <section id="nooff" className="noff">
        <div className="wrap">
          <div className="st">
            <div className="kick">Energy drink campaign line</div>
            <h2 className="big">
              <span>No</span>
              <span>Off</span>
              <span className="r">Switch.</span>
            </h2>
            <p className="cap2">75 mg caffeine · Taurine · L-theanine · L-arginine</p>
            <p>
              DN Designs wrote BRRAT&apos;s energy line the way its audience talks: short, loud and a little rude. The skull is not on the
              can for decoration. It is the face you wear at 3 AM when everyone else has logged off.
            </p>
          </div>
          <figure className="tall">
            <img
              width="1300"
              height="5200"
              src={IMG.mascotTall}
              alt="Night fisheye photo from above: a misfit on a wet neon street holds a giant BRRAT skull mascot mask up to the lens where his face should be"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section id="can" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink can design</div>
              <h2 className="t">
                Built to start trouble. <span className="a">Shelf impact</span>
              </h2>
              <div className="sub">Black. Unmissable.</div>
            </div>
            <div className="copy">
              <p className="lead">DN Designs didn&apos;t design a can. It designed a dare.</p>
              <p>
                In a fridge full of chrome and claws, the loudest thing you can be is black. DN Designs made every BRRAT can asphalt first,
                with a bone-white skull, so one flavour colour hits like a neon sign on a dark street.
              </p>
              <p>
                The label is one continuous wrap: the wordmark spine on the left, the line across the top, the skull and bolt on the front,
                and a back of pack that plays it straight.
              </p>
              <p className="end">Black can. One loud colour. Zero apologies.</p>
            </div>
          </div>
          <img
            className="r"
            src={IMG.barPour}
            alt="An emo misfit at a basement gig bar tips a Watermelon BRRAT can toward the lens, the energy drink pouring out and splashing on a bar with Classic, Watermelon and Tropical cans"
          />
          <div className="gap"></div>
          <ScrollLitText className="kin sm" accent="fight.">
            {
              'Three flavours. One skull. A strict system: wordmark spine left, skull front, one paint colour per flavour. Dark enough to own the fridge. Loud enough to start a fight.'
            }
          </ScrollLitText>
          <div className="gap"></div>
          <div className="head" style={{ marginBottom: 'clamp(28px,3vw,40px)' }}>
            <div>
              <div className="kick">Packaging design system</div>
              <h2 className="t" style={{ fontSize: 'clamp(34px,4vw,60px)' }}>
                What stays. <span className="a">What flexes.</span>
              </h2>
            </div>
            <div className="copy">
              <p>
                <b>Fixed on every can:</b> asphalt ground and bone skull, the vertical wordmark spine, &quot;Sip the chaos. Stay a
                BRRAT.&quot; across the top, the bolt angle and the back-of-pack grid.
              </p>
              <p>
                <b>Flexes per flavour:</b> one paint colour across the Rs, bolt, horns, eyes and grin; the flavour name; the nutrition
                panel.
              </p>
              <p className="end">
                The launch shoot ran on the first label, which said &quot;Energy drink&quot;. For production the front moved to
                &quot;Caffeinated Beverage&quot;. Regulation changed the words, not the attitude.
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
              <h2 className="t">
                One black shelf. <span className="a">Three loud cans.</span>
              </h2>
              <div className="sub">How DN Designs made BRRAT impossible to miss.</div>
            </div>
            <div className="copy">
              <p className="lead">
                The energy aisle is a wall of black, chrome and claws. We didn&apos;t fight it with more noise. We fought it with clarity.
              </p>
              <p>
                Stand in front of any energy-drink fridge in India and squint. The big players melt into one dark mass: navy flames, green
                scratches, silver stripes, metallic gradients that all reflect the same tube light. Every brand is shouting the same thing,
                so nobody is heard.
              </p>
              <p>
                Our job as DN Designs was to make a new brand from Ludhiana win a three-second glance against names with decades of head
                start and global ad budgets. The can had to do all the work.
              </p>
              <p className="end">If you can&apos;t outspend them, out-see them.</p>
            </div>
          </div>
          <figure>
            <img
              className="r"
              src={IMG.shelfAisle}
              alt="Supermarket energy drink shelf where a block of BRRAT cans in sky blue, hot pink and yellow stands out among dark rival cans, packaging design by DN Designs"
            />
            <figcaption className="cap">
              The squint test: the rivals turn into one dark mass, and BRRAT stays six colours and a grin.
            </figcaption>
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
          <div className="gap"></div>
          <figure>
            <img
              className="r"
              src={IMG.shelf}
              alt="Convenience-store fridge of dark rival energy drinks with one shelf of BRRAT in its three flavours popping out, energy drink can design by DN Designs"
            />
            <figcaption className="cap">Same test, cold-aisle version: one shelf of BRRAT, and the fridge has a focal point.</figcaption>
          </figure>
          <div className="gap"></div>
          <div className="gap"></div>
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
                <td>
                  <b>Chrome &amp; gradients</b>Metallic fades and foil effects that look premium up close and turn to grey mush across an
                  aisle.
                </td>
                <td>
                  <b>Matte black + one flat colour</b>Asphalt black with a single spray-paint colour per SKU. Nothing to blend, nothing to
                  reflect, maximum contrast.
                </td>
              </tr>
              <tr>
                <td>
                  <b>Abstract symbols</b>Claws, flames, wings and bulls: marks that signal &quot;extreme&quot; but say nothing about who
                  drinks them.
                </td>
                <td>
                  <b>A face that grins</b>The skull with drippy X eyes is a face, and eyes find faces first. It&apos;s funny, not angry, and
                  that&apos;s the brand in one look.
                </td>
              </tr>
              <tr>
                <td>
                  <b>Horizontal logo, centre front</b>Disappears the moment cans are faced tight or a price strip cuts across the bottom.
                </td>
                <td>
                  <b>The vertical spine</b>BRRAT runs top to bottom down the left edge, so it reads on every can in a tightly packed row,
                  even half hidden.
                </td>
              </tr>
              <tr>
                <td>
                  <b>Aggression as the mood</b>Gym pump, metal, adrenaline. Every brand chasing the same alpha.
                </td>
                <td>
                  <b>Misfit humour</b>&quot;Sip the chaos. Stay a BRRAT.&quot; A wink to the kids who were never in those ads.
                </td>
              </tr>
              <tr>
                <td>
                  <b>Flavour as the hero</b>Fruit photos and flavour names fighting the logo for attention.
                </td>
                <td>
                  <b>Colour as the hero</b>One flat colour per flavour, so you find your can by colour first and read the name second.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Product photography direction</div>
              <h2 className="t">
                A can that lives <span className="a">after dark.</span>
              </h2>
              <div className="sub">Rooftops. Gigs. Flyovers.</div>
            </div>
            <div className="copy">
              <p className="lead">Every visual choice says main-character energy for side characters.</p>
              <p>
                DN Designs directed the product photography where the misfits actually are: on a parapet at blue hour, on a stage monitor in
                a basement gig, on a kerb under a flyover. Never on a podium, never in a gym.
              </p>
            </div>
          </div>
          <figure>
            <img className="r" src={IMG.wildRoof2} alt="BRRAT Watermelon can on a Delhi rooftop parapet at blue hour" />
            <figcaption className="cap">Watermelon on a Delhi rooftop.</figcaption>
          </figure>
          <div className="gap" style={{ height: 'clamp(12px,1.6vw,22px)' }}></div>
          <div className="grid g2">
            <figure>
              <img className="r" src={IMG.wildGig} alt="BRRAT Classic can on a stage monitor at a basement gig" />
              <figcaption className="cap">Classic at a basement gig.</figcaption>
            </figure>
            <figure className="off">
              <img className="r" src={IMG.wildFlyover} alt="All Day Chaos Tropical can on a kerb under a Mumbai flyover" />
              <figcaption className="cap">All Day Chaos Tropical under a Mumbai flyover.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="colour" className="dark pad">
        <div className="wrap">
          <div className="kick">Brand colour palette &amp; typography</div>
          <h2 className="ct">
            Colour wasn&apos;t decoration.
            <br />
            It was <span>spray paint.</span>
          </h2>
          <div className="head" style={{ margin: 'clamp(40px,5vw,64px) 0 clamp(40px,5vw,64px)' }}>
            <div></div>
            <div className="copy lime-a">
              <p className="lead">DN Designs didn&apos;t pick colours that looked good. It picked colours you could tag a wall with.</p>
              <p>
                Two neutrals hold the system still: asphalt and bone. Three paint colours do all the shouting, one per flavour, never two on
                one can. Three typefaces carry the voice, from a shout to the small print.
              </p>
            </div>
          </div>
          <div className="pal">
            <div className="pal-row r1">
              <div className="aa" style={{ backgroundImage: `url(${IMG.wildGig})` }}>
                <span className="g" style={{ fontFamily: 'var(--font-blare)' }}>
                  Aa
                </span>
                <b style={{ fontFamily: 'var(--font-blare)', fontWeight: '400' }}>BLARE</b>
                <small>Display &amp; flavour names</small>
              </div>
              <div className="pc" style={{ background: '#231F20', border: '1px solid #3a3435' }}>
                <h4>Asphalt</h4>
                <small>The ground of every can</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>231F20</dd>
                  <dt>RGB</dt>
                  <dd>35, 31, 32</dd>
                  <dt>CMYK</dt>
                  <dd>C 0 M 0 Y 0 K 100</dd>
                </dl>
              </div>
              <div className="pc lt" style={{ background: '#ECE8E1' }}>
                <h4>Bone</h4>
                <small>The skull, never changes</small>
                <dl>
                  <dt>HEX</dt>
                  <dd>ECE8E1</dd>
                  <dt>RGB</dt>
                  <dd>236, 232, 225</dd>
                  <dt>CMYK</dt>
                  <dd>C 0 M 2 Y 5 K 7</dd>
                </dl>
              </div>
            </div>
            <div className="pal-row r3">
              <div className="aa" style={{ backgroundImage: `url(${IMG.crew})` }}>
                <span className="g" style={{ fontFamily: 'var(--font-barlow)' }}>
                  Aa
                </span>
                <b style={{ fontFamily: 'var(--font-barlow)', fontWeight: '400', textTransform: 'uppercase' }}>Barlow Condensed SemiBold</b>
                <small>Claims &amp; headlines</small>
              </div>
              <div className="aa" style={{ backgroundImage: `url(${IMG.fisheye})` }}>
                <span className="g" style={{ fontFamily: 'var(--font-montserrat, var(--font-helvetica))', fontWeight: '700' }}>
                  Aa
                </span>
                <b style={{ fontFamily: 'var(--font-montserrat, var(--font-helvetica))', fontWeight: '700' }}>Montserrat</b>
                <small>Body &amp; back of pack</small>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="plan" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink marketing &amp; campaign planning</div>
              <h2 className="t">
                A launch planned <span className="a">like a prank.</span>
              </h2>
              <div className="sub">How DN Designs planned BRRAT&apos;s way into the world.</div>
            </div>
            <div className="copy">
              <p className="lead">
                DN Designs planned the launch the way a misfit plans a stunt: tease it, drop it, tag the streets, then keep the story going.
              </p>
              <p>
                The campaign plan came out of the same strategy as the can. Every beat answers one question: would a misfit share this? If a
                post, poster or shoot could belong to any other energy drink brand, DN Designs cut it.
              </p>
              <p className="end">Plan the chaos. Then let it loose.</p>
            </div>
          </div>
          <div className="plan">
            <div style={{ '--c': 'var(--blue)' }}>
              <small>Phase 01</small>
              <h3>Tease</h3>
              <p>Glitch type, half-seen skulls and dares in BLARE. The brand arrives as a rumour before it arrives as a product.</p>
            </div>
            <div style={{ '--c': 'var(--pink)' }}>
              <small>Phase 02</small>
              <h3>Drop</h3>
              <p>
                The launch shoot and a six-post Instagram carousel that reads as one dare, built to be screenshotted and sent to a friend.
              </p>
            </div>
            <div style={{ '--c': 'var(--yel)' }}>
              <small>Phase 03</small>
              <h3>Tag</h3>
              <p>
                Street posters of the three labels and the carousel, wheat-pasted in market lanes, so BRRAT shows up where its audience
                actually walks.
              </p>
            </div>
            <div style={{ '--c': 'var(--lime)' }}>
              <small>Phase 04</small>
              <h3>Keep it loud</h3>
              <p>
                A campaign world of 90s print-ad energy: the crew on a Maruti 800, the well of death, a fuel pump that pours BRRAT. Content
                pillars the brand can run for years.
              </p>
            </div>
          </div>
          <OwnCards style={{ marginTop: 'clamp(40px,5vw,72px)' }}>
            <div>
              <h4>Channel</h4>
              <small>Instagram first</small>
              <p>
                DN Designs planned the rollout around the feed, where the BRRAT audience discovers brands and decides what&apos;s worth
                wearing.
              </p>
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
          </OwnCards>
        </div>
      </section>
      <section id="feed" className="soft pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Social media launch</div>
              <h2 className="t">
                A feed built to <span className="a">pick a fight.</span>
              </h2>
              <div className="sub">Six posts. One dare.</div>
            </div>
            <div className="copy">
              <p className="lead">No studio smiles. Real alt kids, too much flash, slightly wrong on purpose.</p>
              <p>
                DN Designs wrote the launch carousel as a dare in six panels. Glitch type in BLARE, contrast-line copy and red against blue.
                Each frame is shot like a scene photographer would: too close, too late at night, and fully committed.
              </p>
              <p className="end">This feed was built for the ones who never log off.</p>
            </div>
          </div>
          <div className="grid g3 feed">
            <figure>
              <img className="r" src={IMG.slide1} alt="BRRAT social media launch post 1: girl biting a BRRAT can" />
              <figcaption className="cap">
                01 The bite<small>Introduce the attitude before the product.</small>
              </figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.slide2} alt="BRRAT social media launch post 2: Side effects include" />
              <figcaption className="cap">
                02 The side effects<small>Zero patience for average.</small>
              </figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.slide3} alt="BRRAT social media launch post 3: This isn't commercial" />
              <figcaption className="cap">
                03 The challenge<small>Take the can. Face the chaos.</small>
              </figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.slide4} alt="BRRAT social media launch post 4: Take it or stay boring" />
              <figcaption className="cap">
                04 The ultimatum<small>Take it, or stay boring.</small>
              </figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.slide5} alt="BRRAT social media launch post 5: misfit sitting on a giant can" />
              <figcaption className="cap">
                05 The monument<small>The can as landmark.</small>
              </figcaption>
            </figure>
            <figure>
              <img className="r" src={IMG.slide6} alt="BRRAT social media launch post 6: Red or blue" />
              <figcaption className="cap">
                06 The choice<small>Red or blue? Pick a side.</small>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="campaign" className="pad">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kick">Energy drink campaign</div>
              <h2 className="t">
                Chaos is the <span className="a">product shot.</span>
              </h2>
              <div className="sub">90s print ads. Bike brawls. Flash at 3am.</div>
            </div>
            <div className="copy">
              <p className="lead">Some of the strongest frames have no can in them at all.</p>
              <p>
                DN Designs built the energy drink campaign from 90s print ads, bike-brawl games and party flash photography. The crew on a
                Maruti 800, the well of death, a street dog in a spiked collar. If the frame feels like BRRAT, the logo can wait.
              </p>
              <p className="end">Recognisable before readable.</p>
            </div>
          </div>
          <figure>
            <img className="r" src={IMG.crew} alt="Misfit crew piled on a white Maruti 800 at night" />
            <figcaption className="cap">Bring the whole crew.</figcaption>
          </figure>
          <div className="gap"></div>
          <figure>
            <img className="r" src={IMG.well} alt="Misfits screaming at the well of death" />
          </figure>
          <div className="gap"></div>
          <figure style={{ maxWidth: '760px', margin: '0 auto' }}>
            <img
              className="r"
              src={IMG.brratStation}
              alt="A nerdy misfit at a BRRAT-branded fuel station at night fills a rusty, mud-caked 80s hatchback with hot-pink Watermelon straight from the pump"
            />
            <figcaption className="cap">No petrol. No diesel. 250 ml of chaos, straight from the pump.</figcaption>
          </figure>
        </div>
      </section>
      <section className="soft pad">
        <div className="wrap">
          <div className="kick">What DN Designs delivered</div>
          <h2 className="t" style={{ fontSize: 'clamp(34px,4vw,60px)' }}>
            One idea, <span className="a">carried through ten pieces of work.</span>
          </h2>
          <ul className="deliv">
            <li>
              <b>Brand strategy</b>Positioning, audience and the misfit insight
            </li>
            <li>
              <b>Competitor analysis</b>The energy drink aisle, studied before drawing
            </li>
            <li>
              <b>Brand naming</b>BRRAT, and the line &quot;Sip the chaos. Stay a BRRAT.&quot;
            </li>
            <li>
              <b>Logo design</b>The vertical wordmark and the skull character
            </li>
            <li>
              <b>Brand identity</b>Colour palette, typography and tone of voice
            </li>
            <li>
              <b>Packaging design</b>Three can labels: Classic, Watermelon and Tropical
            </li>
            <li>
              <b>Photography direction</b>The launch shoot and in-the-wild product shots
            </li>
            <li>
              <b>Social media launch</b>The six-post Instagram carousel
            </li>
            <li>
              <b>Campaign planning</b>Tease, drop, tag and the campaign world
            </li>
            <li>
              <b>Street launch</b>Posters wheat-pasted in market lanes
            </li>
          </ul>
          <div className="gap"></div>
          <figure>
            <img className="r" src={IMG.sceneWall} alt="BRRAT posters wheat-pasted in a market lane" />
            <figcaption className="cap">Street launch: the three labels and the carousel, wheat-pasted in a market lane.</figcaption>
          </figure>
        </div>
      </section>
      <section id="faq" className="pad">
        <div className="wrap">
          <div className="kick" style={{ textAlign: 'center' }}>
            Energy drink branding FAQ
          </div>
          <h2 className="t" style={{ textAlign: 'center' }}>
            Good <span className="a">questions.</span>
          </h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="dark close">
        <div className="wrap">
          <div className="tags">
            <span>Branding</span>
            <span>Strategy</span>
            <span>Naming</span>
            <span>Identity</span>
            <span>Packaging</span>
            <span>Campaign</span>
          </div>
          <h2>BRRAT</h2>
          <div className="hash">#SigningOff</div>
          <p>Your Brand. Our Expertise. Let&apos;s Build Something Worth Noticing.</p>
          <div className="kick" style={{ color: '#8d8682', marginTop: '56px' }}>
            Energy drink branding and packaging design agency, India
          </div>
          <h3 style={{ font: '400 clamp(30px,3.4vw,52px)/1 var(--font-barlow),sans-serif', textTransform: 'uppercase', marginTop: '12px' }}>
            Building a beverage brand? Let&apos;s talk.
          </h3>
          <p style={{ fontWeight: '400', maxWidth: '60ch', fontSize: '16px', color: '#cfc8c2' }}>
            DN Designs builds brand identity and packaging for energy drink, beverage and FMCG brands, from strategy and naming to the final
            printed can. Tell us about your product and we&apos;ll come back with an approach and a quote.
          </p>
          <div className="cta">
            <a className="p" href="https://dndesigns.co.in/contact-us" target="_blank" rel="noopener">
              Start a project
            </a>
            <a href="https://dndesigns.co.in/case-studies" target="_blank" rel="noopener">
              More case studies
            </a>
          </div>
        </div>
        <div className="brfoot">
          <div className="wrap">
            <span>DN Designs · Branding &amp; packaging design agency, Noida</span>
            <span>BRRAT · Marketed by Velmore Foods and Beverages, Ludhiana</span>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
