export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from 'react'
import "../gully-labs/brand-audit.css"
import BrandAuditCta from '@/Components/BrandAuditCta/BrandAuditCta'
import CTAMarqueSwipper from '@/Components/CTAMarqueSwipper/CTAMarqueSwipper'

import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import { notFound } from "next/navigation";
import Breadcrumb from '@/Components/BreadCrumb/BreadCrumb';
import Form from '@/Components/Form/Form';
import TalkToUs from '@/Components/TalkToUsCityPages/TalkToUsCityPages';
import SwotTabSectionBrandAudit from '@/Components/SwotTabSectionBrandAudit/SwotTabSectionBrandAudit';
import CaseStudySlider from '@/Components/CaseStudySlider/CaseStudySlider';
import DNPlayBookSlider from '@/Components/DNPlayBookSlider/DNPlayBookSlider';
// import TalkToUs from '@/Components/TalkToUs/TalkToUs';


// meta tags
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("dn-playbook/ugaoo", null, false);
  } catch (error) {
    return {
      title: "Ugaoo",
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

    // ---
      await connectDB();
      let pageData;
      try {
        pageData = await getPageById("dn-playbook/ugaoo", null, true);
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


       const tabs = [
        {
            id: "first_tab",
            title: "Strengths",
            heading: "Strengths",
            points: [
                "It grows what it sells. A 25-acre farm, in-house soil, fertiliser, and packaging give Ugaoo a level of quality control that nursery stock resellers can't match.",

                "Heritage you can't buy. The Namdeo Umaji seed lineage, dating to 1885, gives the brand genuine horticultural credibility.",

                "Wherever the shopper is. D2C site and app, Amazon, Flipkart, quick commerce, 24 stores and corporate gifting.",

                   "Customers come back. 45% are retained over 24 months, with a 36% monthly repeat rate (FY24, latest disclosed).",
            ],
        },

        {
            id: "sec_tab",
            title: "Weaknesses",
            heading: "Weaknesses",
            points: [
                "The nursery price gap. Plants average ₹350 to ₹400 against ₹250 to ₹300 locally, because packaging and shipping eat about half a plant's cost.",

                "Borrowed shelves. Marketplaces, led by Amazon, are still the No. 1 revenue channel (Aug 2025), where Ugaoo is one listing among many and the farm story rarely gets told.",

                "Too many voices. Campaign lines change every season and compete with the tagline for memory.",
            ],
        },

        {
            id: "third_tab",
            title: "Opportunities",
            heading: "Opportunities",
            points: [
                "A category still taking root. India's home gardening market is estimated at $11 Bn, growing about 30% a year.",

                "Bharat beyond the metros. Tier 2 and 3 cities, where Jackie Shroff's mass appeal opens doors and new hubs in cities like Indore, Nashik and Bhopal shorten delivery.",

                "Green gifting at scale. Diwali hampers, employee kits and branded office plants turn a personal purchase into a recurring corporate budget line.",

                "New categories. Hydroponics, outdoor living, plant-based air purifiers and wellness decor all extend the plant parent's basket.",
            ],
        },

        {
            id: "fourth_tab",
            title: "Threats",
            heading: "Threats",
            points: [
                "Speed beats story. Hyperlocal players like Urvann and nurseries selling on quick commerce can undercut on price and deliver faster.",

                "One wilted plant, one lost customer. Live plants are perishable; a bad delivery breaks the core promise, and the review stays public.",

                "The platforms own the customer. Marketplaces and quick-commerce apps control discovery, data and pricing, and can push cheaper plants right beside Ugaoo's.",

                "Claims get copied. 'Healthy plant guarantee' and 'expert care' are easy for rivals to say, which erodes the difference unless Ugaoo keeps proving it.",
            ],
        },
    ];

           const tabs_stp = [
        {
            id: "first_tab",
            title: "Segmentation",
            heading: "Segmentation",
            points: [
                "Urban, digitally native Indian consumers, mostly Gen Z and young millennials, who treat sneakers as identity rather than utility.",
            ],
        },

        {
            id: "sec_tab",
            title: "Targeting",
            heading: "Targeting",
            points: [
                "Sneakerheads and streetwear-adjacent buyers tired of choosing between global brands with no cultural relevance and local brands with no design credibility. Secondary audience: NRIs and international buyers curious about Indian culture and story, told through footwear.",
            ],
        },

        {
            id: "third_tab",
            title: "Positioning",
            heading: "Positioning",
            points: [
                "Not 'an affordable Indian alternative to Nike.' Positioned as its own category entirely: premium, story-led, handcrafted sneakers that are Indian. Not sneakers apologising for being Indian.",
            ],
        },
    ];


     var slidesData=[
        {
            img:"https://dndesigns.co.in/uploads/pages/gully-labs-brand-audit-swipper-image.webp",
            name:"Gully Labs",
            linkhref:"/dn-playbook/gully-labs"
        },
        {
            img:"https://dndesigns.co.in/uploads/pages/snitch-brand-audit-swipper-image.webp",
            name:"Snitch",
            linkhref:"/dn-playbook/snitch"
        },
        {
            img:"https://dndesigns.co.in/uploads/pages/superyou-brand-audit-swipper-image.webp",
            name:"Super You",
            linkhref:"/dn-playbook/superyou"
        },
        {
            img:"https://dndesigns.co.in/uploads/pages/phool-brand-audit-swipper-image.webp",
            name:"Phool",
            linkhref:"/dn-playbook/phool"
        }
    ]


      // form content
  const FormHead = "Let’s Discuss Over a Cup of Coffee";
  const FormPara =
    "Whether you have a brand to build, a problem to solve, a big idea you can’t stop thinking about, or simply don’t know where to begin, let’s talk. No formalities, no long briefs, no need to have everything figured out. Just a good conversation, a little curiosity, and a cup of coffee. We’ll bring the questions, you bring the idea, and together, let’s see where the conversation takes us.";

  return (
    <div>

     {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "dn-playbook/ugaoo"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}


      {/* breadcrump  */}
      <Breadcrumb/>


    {/* brand audit hero */}
      <section className='brand-audit-hero-section'>
        <div className='container'>
            <h1 className='brand-audit-hero-section-head'>The DN Playbook: UGAOO</h1>
            <p className='brand-audit-hero-section-para'>Made Plant Parenting Easy. Can The Brand Stay The First Choice As Plants Go Everywhere?</p>
            <div className='hero-section-img-div'>
                <img src="https://dndesigns.co.in/uploads/pages/ugaoo_Jackie_Shroff_s_Ugaoo_Gardening_Moment.webp" className='hero-section-img hero-section-img-desktop img-fluid' alt="Snitch men's fast fashion brand audit hero image"></img>
                <img src="https://dndesigns.co.in/uploads/pages/Ugaoo_Gardening_with_Jackie_Shroff_Mobile.webp" className='hero-section-img hero-section-img-mobile img-fluid' alt="Snitch men's fast fashion brand audit hero image"></img>
            </div>
        </div>
      </section>


      {/* table of content section */}
      <section className='table-of-content-section'>
      <div className='container'>
        <div className='row '>


        {/* table's side page content */}
            <div className='col-12 col-sm-12 col-md-12 col-lg-9 mt-4 order-2 order-lg-1'>
            {/* para div */}
                <div className='table-of-content-section-first-para'>
                <p className='table-of-content-section-para-first'>Buying a plant is easy; knowing how to care for it is where many new plant parents struggle. Ugaoo has helped make gardening more accessible by bringing plants, seeds, pots and plant-care essentials together with guidance for beginners and experienced growers. Backed by a family legacy in seeds and its own cultivation infrastructure, the brand has grown beyond an online plant store. As more players quickly enter the organised gardening market, can the brand that helped popularise the category still be the one people choose today?</p>
                </div>
                <div className='table-of-content-2nd-para-div'>
                    {/* <p className="table-of-content-2nd-para">That’s the question SNITCH put in front of us.</p> */}
                    
                </div>


                {/* Brand at a glance */}
                <div className="brand-at-glance" id='brand-at-a-glance'>
                    <h2 className="brand-at-glance-head">Brand At A Glance</h2>
                    <div className='row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-4 brand-at-glance-col-1'>
                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Category</p>
                                <h3 className="brand-at-glance-text-div-head">Home gardening: live plants, seeds, planters and plant care.</h3>
                            </div>

                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Founding Year</p>
                                <h3 className="brand-at-glance-text-div-head">2015</h3>
                            </div>

                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Founder</p>
                                <h3 className="brand-at-glance-text-div-head">Siddhant Bhalinge, Founder & CEO (fourth generation of the Namdeo Umaji seed family, est. 1885).</h3>
                            </div>

                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Headquarters</p>
                                <h3 className="brand-at-glance-text-div-head">Pune, with a 25-acre farm at Talegaon.</h3>
                            </div>
                            {/* <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Backing/Funding</p>
                                <h3 className="brand-at-glance-text-div-head">₹1.5 crore from Shark Tank India S2. 
₹110 crore Series A (2023) co-led by SWC Global and IvyCap Ventures. 
$40M Series B (2025) led by 360 ONE Asset.</h3>
                            </div> */}
                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Positioning in one line</p>
                                <h3 className="brand-at-glance-text-div-head">Plant parenting made easy, from India's one-stop gardening shop.</h3>
                            </div>

                        </div>
                        <div className="col-12 col-sm-12 col-md-12 col-lg-4 brand-at-glance-img-div">
                            <img src="https://dndesigns.co.in/uploads/pages/ugaoo_tall_shop_view_brand_at_glance.webp" className='img-fluid brand-at-glance-img' alt="Snitch brand overview and men's fast fashion business profile"></img>

                            
                        </div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-4 brand-at-glance-col-1'>
                            

                             

                             <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Backing/Funding</p>
                                <h3 className="brand-at-glance-text-div-head">About $7.6 Mn raised; ₹47 Cr Series A (Nov 2024) led by V3 Ventures, with DSG Consumer Partners and RPG Ventures.</h3>
                            </div>

                             <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Price Band</p>
                                <h3 className="brand-at-glance-text-div-head">₹249 to ₹2,499 for most plants; average order around ₹1,200.</h3>
                            </div>

                             <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Core Audience</p>
                                <h3 className="brand-at-glance-text-div-head">Urban millennials and Gen Z, first-time plant parents, gifters and offices.</h3>
                            </div>

                             <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Playing Against</p>
                                <h3 className="brand-at-glance-text-div-head">Nurserylive, Urvann, PaudheWale and the neighbourhood nursery.</h3>
                            </div>

                            <div className='brand-at-glance-text-div'>
                                <p className="brand-at-glance-text-div-para">Notable Moment</p>
                                <h3 className="brand-at-glance-text-div-head">Jackie Shroff signs on as first brand ambassador: "Ugaoo, Bhidu, Ugaoo" (Aug 2025).</h3>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Brand Elements  */}
                <section className='brand-elements-section' id='brand-elements'>
                    <h2 className='brand-elements-main-head'>Brand Elements</h2>
                    {/* row 1 */}
                    <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Name</p>
                                <ul className='brand-element-col-ul'>
                                    <li>"Ugaoo" is Hindi-Marathi for "grow", said as a command. The name doesn't describe the product; it tells you what to do with it.</li>
                                    <li>Short, phonetic and easy in any accent, it travels well beyond English-speaking metros, exactly where the brand now wants to go.</li>
                                    <li>The doubled "oo" gives it a playful, chant-like ending. The Jackie Shroff line "Ugaoo, Bhidu, Ugaoo" leans straight into it.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* row 2 */}
                    <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Logo</p>
                                <ul className='brand-element-col-ul'>
                                    <li>A lowercase "ugaoo" wordmark in deep forest green, with a leaf-green frond sprouting from the "u". The letter turns into a pot, and the name literally grows. It is the brand idea, drawn in one stroke.</li>
                                    <li>The rounded, lowercase letterforms feel friendly rather than horticultural-serious, which suits a brand selling confidence to beginners. A Devanagari version extends it to Hindi and Marathi audiences.</li>
                                    <li>On certain packs, the logo locks up with "plants grow people" beneath it. The sprout appears on gift boxes, tins and planters too, but is never used on its own as an icon, so a strong asset stays underused.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                      {/* row 3 */}
                    <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Visual System</p>
                                <ul className='brand-element-col-ul'>
                                    <li>Deep forest green and leaf green anchor everything. Product ranges then get their own colour (pink for flower seeds, yellow for vegetable seeds) over a constant green base, so the range changes but the brand never does.</li>
                                    <li>A rounded, lowercase geometric sans carries the logo, product names and packs, with small uppercase lines for supporting copy. Festive gifting switches to a warm, high-contrast serif. Two clear voices, everyday and occasion, though neither is formalised into a type system.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* row 4 */}
                    <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Brand Messaging </p>
                                <ul className='brand-element-col-ul'>
                                    <li>"Plants Grow People" is the brand tagline. It sits under the logo on packaging and flips the category's logic: you don't just grow plants; they grow you.</li>
                                    <li>"Plant Parenting Made Easy" is the brand promise. It does the functional, customer-facing work on YouTube, in campaigns and across the About page copy.</li>
                                    <li>Campaign lines such as "Talk Less. Plant More.", "Anyone Can Plant" and "Ugaoo, Bhidu, Ugaoo" rotate around both, with "India's One-Stop Gardening Shop" as the descriptor.</li>
                                </ul>
                            </div>
                        </div>
                    </div>


                      {/* row 5 */}
                    <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Characters</p>
                                <ul className='brand-element-col-ul'>
                                    <li>Jackie Shroff, India's "OG plant parent", has fronted the brand since August 2025, with Tiger Shroff joining in 2026. A rare case of a celebrity whose love for plants needs no scripting.</li>
                                    <li>Doctor Green, the video plant-consultation service, works as a helpful in-house persona.</li>
                                    <li>Campaign casts, such as the plant moms in the 2025 Mother's Day film, turn plant parents into types people recognise in themselves.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* row 6 */}
                    {/* <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Tagline</p>
                                <ul className='brand-element-col-ul'>
                                    <li>Not yet fixed, still forming as the brand matures past its first two years.</li>
                                    <li>Individual drop names currently do a tagline's job, each one carrying its own mini-story.</li>
                                    <li>A genuine gap, worth closing deliberately (see Recommendations).</li>
                                </ul>
                            </div>
                        </div>
                    </div>  */}

                    {/* row 7
                    <div className='brand-element-row row'>
                   
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Characters</p>
                                <ul className='brand-element-col-ul'>
                                    <li>No mascot in the Amul girl or Nestle-family sense.</li>
                                    <li>The Panchsheel Park flagship is the closest thing to one: manhole covers, lakhori brick, a giant shoe sculpture over the entrance.</li>
                                    <li>Recurring motifs, the Sparrow mule, regional birds, festival themes, act as a rotating cast instead of a single fixed character.</li>
                                </ul>
                            </div>
                        </div>
                         <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                    </div>  */}

                </section>

                {/* gali labs image */}
                <section className='gali-labs-section'>
                    <img src="https://dndesigns.co.in/uploads/pages/ugaoo_website_showcasing_brand.webp" className='img-fluid gali-labs-image' alt="Snitch website showcasing men's fast fashion products and brand identity"></img>
                </section>

                {/* [ Let’s Talk ] */}
                <section className='lets-talk-section'>
                {/* <div className='lets-talk-section-top-content'>
                <p className='lets-tak-label-para'>[ Still With Us? ]</p>
                <h2 className='lets-tak-main-head'>Nobody's found your gaps yet. </h2>
                <BrandAuditCta/>
                </div> */}

                 {/* Ready For Your New Website? */}
                <div className='ready-for-your-new-website-section'>
                    <div className="ready-for-your-new-website-section-content">
                        <h2 className='ready-for-your-new-website-section-content-head'>Still With Us? Nobody's found your gaps yet. 
</h2>
                        <TalkToUs/>
                    </div>
                </div>




                <div className='brand-attributes-div' id='brand-attributes'>
                    <h2 className='brand-attributes-head'>Brand Attributes</h2>
                    {/* <p className='brand-attributes-para'>Attributes are words a customer would reasonably associate with the brand.</p> */}
                    <div className='brand-attributes-points-div'>
                        <span className='brand-attributes-points'>Nurturing</span>
                        <span className='brand-attributes-points'>Reassuring</span>
                        <span className='brand-attributes-points'>Rooted</span>
                        <span className='brand-attributes-points'>Expert</span>
                        <span className='brand-attributes-points'>Approachable</span>
                        <span className='brand-attributes-points'>Joyful</span>
                        <span className='brand-attributes-points'>Green-conscious</span>
                        
                    </div>
                </div>


               
                </section>

                {/* SWOT */}
                <section className='swot-section' id='swot'>
                    <h2 className='swot-section-head'>SWOT</h2>
                    <SwotTabSectionBrandAudit tabs={tabs}/>
                </section>

               


                {/* STP */}
                {/* <section className='stp-section' id='stp'>
                    <div className='row stp-section-row'>
                         <div className='col-12 col-sm-12 col-md-12 col-lg-5 order-2 order-lg-1 stp-img-col'>
                            <img src="https://dndesigns.co.in/uploads/pages/stp-brand-audit-image-section.jpeg" className='img-fluid'></img>
                        </div>

                        <div className="col-12 col-sm-12 col-md-12 col-lg-7 stp-section-col order-1 order-lg-2">
                            <h2 className='stp-section-main-head'>
                STP
                </h2>
                            <SwotTabSectionBrandAudit tabs={tabs_stp}/>
                        </div>   
                    </div>
                </section> */}

                {/* STP */}
                <section className='stp-section' id='stp'>
                <h2 className='stp-section-main-head'>
                STP
                </h2>
                    <div className='row stp-section-row'>
                        <div className="col-12 col-sm-12 col-md-12 col-lg-12 stp-section-col order-2 order-lg-1">
                            <div className="stp-section-col-div">
                                <p className='stp-section-col-div-label-para'>Segmentation</p>
                                <p className='stp-section-col-div-desc-para'>Ugaoo's market splits by intent, not age. Nervous first-timers want a plant that won't die on them. Hobby growers want seeds for herbs, vegetables and flowers. Gifters want something more lasting than sweets or flowers. And businesses want offices and lobbies kept green without effort. Geography adds a layer: the west leads online orders, while pollution is steadily pulling up demand in NCR.</p>
                            </div>

                              <div className="stp-section-col-div stp-section-col-div-middle">
                                <p className='stp-section-col-div-label-para'>Targeting</p>
                                <p className='stp-section-col-div-desc-para'>The core target is urban millennials and Gen Z buyers in Mumbai, Bengaluru, Pune, and NCR. Many live in compact apartments, away from family, and treat plants as decor, company and a small act of self-care. Women aged 25 to 60 are a central buying group. The founder sums up the mindset neatly: pets are the new kids, and plants are the new pets. With the Jackie Shroff partnership, Ugaoo is now deliberately widening its target to older audiences and to Tier 2 and 3 cities.</p>
                            </div>

                              <div className="stp-section-col-div">
                                <p className='stp-section-col-div-label-para'>Positioning</p>
                                <p className='stp-section-col-div-desc-para'>Ugaoo positions itself as India's one-stop gardening shop, where plant parenting is made easy. Its claim rests on control rather than catalogue size: plants grown on its own farm, packed in its own boxes, backed by a 30-day guarantee and free care support. Where a nursery sells a sapling, Ugaoo sells confidence. The deeper promise, "Plants Grow People", lifts the brand from shop to lifestyle, linking a watering can to wellbeing.</p>
                            </div>
                        </div>

                        {/* <div className='col-12 col-sm-12 col-md-12 col-lg-12 order-1 order-lg-2 stp-img-col'>
                            <img src="https://dndesigns.co.in/uploads/pages/phooldnplaybookbrandaurtwehsdj.jpg" className='img-fluid'></img>
                        </div> */}
                    </div>
                </section>


                {/* PoPs & PoDs */}
                <section className='pop-pod-section' id='pops-and-pods'>
                <h2 className='pop-pod-section-head'>PoPs and PoDs</h2>
                    <div className='row pop-pod-section-row'>
                        <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                            <div className='pop-pod-section-col-black'>
                                <h2 className='pop-pod-section-col-head-black'>Points of Parity</h2>
                                 <ul className='brand-element-col-ul-black'>
                                    <li>A wide online catalogue of indoor plants, seeds, pots and plant care, like Nurserylive and Urvann.</li>
                                    <li>Marketplace and quick-commerce listings, discounts, bundles and free shipping thresholds.</li>
                                    <li>Blog, Instagram and YouTube content on plant care, as every serious player now offers.</li>
                                </ul>
                            </div>
                        </div>

                          <div className="col-12 col-sm-12 col-md-12 col-lg-6 mt-4">
                            <div className='pop-pod-section-col-white'>
                                <h2 className='pop-pod-section-col-head-white'>Points of Difference</h2>
                                 <ul className='brand-element-col-ul-white'>
                                    <li>Farm-to-home control for plants: its own 25-acre farm, a three-step quality check and packaging tested for heat and long transit.</li>
                                    <li>A real heritage story through Namdeo Umaji, India's oldest seed company, founded in 1885.</li>
                                    <li>A celebrity who is a genuine plant lover, plus services like Doctor Green, garden services and office plant rentals.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Product mix  */}
                <section className='product-mix-section' id='product-mix'>
                    <h2 className='product-mix-section-head'>Product Mix</h2>
                    <div className='product-mix-section-img-div'>
                        <img src="https://dndesigns.co.in/uploads/pages/ugaoo_product_mix_all_products.webp" className='img-fluid product-mix-section-img' alt="Snitch men's fashion product mix including shirts, bottomwear and co-ord sets"></img>
                    </div>
                    <div className='product-mix-list-div'>
                        <ul className='product-mix-list'>
                            <li className='product-mix-list-item'><b>Live plants:</b> indoor, low-light, air-purifying, pet-safe, hanging, succulents, fruit plants and XL statement plants, shoppable by room. Plants drive 60 to 70% of revenue (Nov 2024, latest disclosed).</li>
                            <li className='product-mix-list-item'><b>Seeds and bulbs:</b> 300-plus varieties of flower, vegetable, herb, fruit and tree seeds, plus seed banks. The brand's original category.</li>

                            <li className='product-mix-list-item'><b>Pots and planters:</b> plastic, ceramic, metal, wooden, 3D-printed and self-watering pots, plant stands and seedling trays. Designed in-house, made by partners.</li>

                                <li className='product-mix-list-item'><b>Plant care and tools:</b> potting mixes, fertilisers, pest control, watering gear, hydroponics and the Mungooz tools range.</li>
                                    <li className='product-mix-list-item'><b>Gifting and services:</b> gift hampers and cards, corporate gifting, office plant rentals, garden and landscaping services, and Doctor Green consultations.</li>
                        </ul>
                    </div>
                </section>


                {/* Pricing, Distribution & Campaigns */}
                <section className='pricing-distrubution-section' id="pricing-distribution-campaigns">
                    <h2 className='pricing-distrubution-section-main-head'>Pricing, Distribution & Campaigns</h2>

                    <div className='row pricing-distrubution-section-row'>

                        <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
                            <div className='pricing-distrubution-section-col-black'>
                                <h2 className="pricing-distrubution-section-col-head-black">Pricing</h2>
                                <ul className='brand-element-col-ul-pdc-black'>
                                    <li>Ugaoo charges a premium over the nursery, about ₹350 to ₹400 a plant against ₹250 to ₹300 locally, and earns it with farm quality and a replacement guarantee.</li>
                                    <li> Bundles (four plants for ₹1,199) and free shipping above ₹499 make the gap easier to swallow.</li>
                                </ul>
                            </div>
                        </div>

                        <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
                            <div className='pricing-distrubution-section-col-white'>
                                <h2 className="pricing-distrubution-section-col-head-white">Distribution</h2>
                                <ul className='brand-element-col-ul-white'>
                                    <li>Online brings in about 80% of revenue, retail 13% and corporate gifting 7% (Aug 2025).</li>
                                    <li>Marketplaces, led by Amazon, remain the No. 1 channel, while quick commerce, driven by last-minute gifting, has climbed to about 30% of revenue (Aug 2025), up from about 15%  (late 2024).</li>
                                     <li>Its 24 stores cover Pune, Mumbai, Bengaluru, Delhi-NCR, Hyderabad and Nashik.</li>
                                </ul>
                            </div>
                        </div>

                        <div className='col-12 col-sm-12 col-md-12 col-lg-4 mt-4'>
                            <div className='pricing-distrubution-section-col-white'>
                                <h2 className="pricing-distrubution-section-col-head-white">Campaigns</h2>
                                <ul className='brand-element-col-ul-white'>
                                    <li>Key campaigns: Plants Grow People (2022 relaunch, Best Re-Launch Campaign at the ET Brand Equity Shark Awards); Moms In All Forms (2025); Talk Less. Plant More. (2025); Anyone Can Plant (2025); Ugaoo, Bhidu, Ugaoo (2025); and Jackie and Tiger Shroff (2026).</li>
                                    {/* <li>“Last Minute? Snitch It” (2025) turned speed into the brand story, and SEVEN:THREE with Siraj followed in 2026.</li> */}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Competitve Analysis */}
                <section className='competitve-analysis-section'>
                    <h2 className='competitve-analysis-section-head' id='competitor-analysis'>Competitor Analysis</h2>
                    <p className="competitve-analysis-section-head-para">Ugaoo's real rivals are the models, not just the names: a giant catalogue, a hyperlocal marketplace and the nursery down the road.</p>

                    {/* competive analysis table */}
                    <div className='competive-analysis-table-wrapper'>
                   <table className="competive-analysis-table">
                    <tbody>
                        <tr className='competive-analysis-table-head-row'>
                            <th className='competive-analysis-table-head-row-text' colSpan="1">Brand</th>
                            <th className='competive-analysis-table-head-row-text' colSpan="1">Core Focus</th>
                            <th className='competive-analysis-table-head-row-text' colSpan="1">Price Range</th>
                            <th className='competive-analysis-table-head-row-text' colSpan="1">Competitor Stance</th>
                        </tr>
                        <tr className="competive-analysis-table-data-row">
                            <td className='competive-analysis-table-data-row-text'>Nurserylive</td>
                            <td className='competive-analysis-table-data-row-text'>Pune-based online nursery with 6,000-plus products across plants, seeds and accessories.</td>
                            <td className='competive-analysis-table-data-row-text'>Plants about ₹200 to ₹400; seeds from ₹29.</td>
                            <td className='competive-analysis-table-data-row-text table-data-main-para'>Wins on range and price. Ugaoo answers with farm-grown quality, brand and faster delivery.</td>
                        </tr>
                          <tr className="competive-analysis-table-data-row">
                            <td className='competive-analysis-table-data-row-text'>Urvann</td>
                            <td className='competive-analysis-table-data-row-text'>Delhi-founded (2021) hyperlocal marketplace that delivers plants from local nurseries the next day.</td>
                            <td className='competive-analysis-table-data-row-text'>Positioned as affordable</td>
                            <td className='competive-analysis-table-data-row-text table-data-main-para'>Wins on speed and freshness. Ugaoo answers with consistency, guarantees, and in-house expertise.</td>
                        </tr>
                          <tr className="competive-analysis-table-data-row">
                            <td className='competive-analysis-table-data-row-text'>Local nurseries</td>
                            <td className='competive-analysis-table-data-row-text'>Walk-in saplings with little guidance or after-sale support. </td>
                            <td className='competive-analysis-table-data-row-text'>About ₹250 to ₹300 per potted plant.</td>
                            <td className='competive-analysis-table-data-row-text table-data-main-para'>Wins on price and touch-and-feel. Ugaoo answers with stores, care support and confidence.</td>
                        </tr>
                        </tbody>
                    </table>
                    </div>
                    {/* <p className='stratgic-note-para'><span className='stratgic-note-para-span'>Strategic Note:</span> "Same category, three entirely different bets on product vs. brand relevance."</p> */}
                      <p className="competitve-analysis-section-head-para">Ugaoo is the only one of the three that controls the plant from seed to doorstep. That is its moat. The risk is that a shopper never notices it, and simply compares price and delivery time on a marketplace screen. The brand's job is to make that invisible advantage visible in every touchpoint.</p>
                </section>

                {/* brand attributes */}
                <section id="instant-recall">
                     <div className='brand-attributes-div'>
                    <h2 className='brand-attributes-head'>Instant Recall</h2>
                    <p className='brand-attributes-para'>What crosses a consumer’s mind first when Ugaoo comes up:</p>
                    <div className='brand-attributes-points-div'>
                        <span className='brand-attributes-points'>Plant Parenting Made Easy </span>
                        <span className='brand-attributes-points'>Plants Grow People </span>
                        <span className='brand-attributes-points'>Farm To Home </span>
                        <span className='brand-attributes-points'>Arrives Healthy </span>
                        <span className='brand-attributes-points'>Ugaoo, Bhidu, Ugaoo </span>
                        <span className='brand-attributes-points'>Jackie Shroff's Plant Babies </span>
                        {/* <span className='brand-attributes-points'>Made In India, For The World</span> */}
                        
                    </div>
                </div>
                </section>



                  {/* Brand Elements */}
                <section className='brand-elements-section' id='elements-of-brand-equity'>
                    <h2 className='brand-elements-main-head'>Elements of Brand Equity</h2>
                    {/* row 1 */}
                    <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Brand Loyalty</p>
                                <ul className='brand-element-col-ul'>
                                    <li>The journey usually starts with one plant and a good delivery, and it sticks: 45% retention rate over 24 months and 36% monthly repeat purchase rate.  (FY24, latest disclosed).</li>
                                    <li>Over 1 million orders in the three years to early 2025, a Plant Parent Rewards Club and an app with its own offers keep buyers inside the Ugaoo ecosystem.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* row 2 */}
                    <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Brand Awareness</p>
                                <ul className='brand-element-col-ul'>
                                    <li>A strong social base: 414K on Instagram, 270K on Facebook, 24K on LinkedIn and 16.2K on YouTube (Dec 2026).</li>
                                    <li>Jackie Shroff brings mass, cross-generational reach well beyond the brand's urban core.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                      {/* row 3 */}
                    <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Perceived Quality</p>
                                <ul className='brand-element-col-ul'>
                                    <li>Farm-grown plants, three-step checks, a 30-day guarantee and free replacement signal that Ugaoo stands behind its product.</li>
                                    <li>Large institutional projects, such as greening Bengaluru airport's terminal, show the quality holds at scale.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* row 4 */}
                    <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Brand Association</p>
                                <ul className='brand-element-col-ul'>
                                    <li> Plants as companions, self-care and calm in small city homes.</li>
                                    <li>Heritage and expertise, from a seed shop in Byculla to a polyhouse farm in Talegaon.</li>
                                </ul>
                            </div>
                        </div>
                    </div>


                      {/* row 5 */}
                    {/* <div className='brand-element-row row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Logo</p>
                                <ul className='brand-element-col-ul'>
                                    <li>"गली" set large across the heel or back panel in Hindi script, no separate icon or symbol doing the work</li>
                                    <li>"Labs" sits beside it in English, the only concession to a global-facing name</li>
                                    <li>Typography carries the entire mark, deliberately rejecting the anglicised, Italian-sounding names most premium Indian labels reach for</li>
                                </ul>
                            </div>
                        </div>
                    </div> */}

                    {/* row 6 */}
                    {/* <div className='brand-element-row row'>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-3'></div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-9'>
                            <div className='brand-element-col'>
                                <p className='brand-element-col-para-label'>Logo</p>
                                <ul className='brand-element-col-ul'>
                                    <li>"गली" set large across the heel or back panel in Hindi script, no separate icon or symbol doing the work</li>
                                    <li>"Labs" sits beside it in English, the only concession to a global-facing name</li>
                                    <li>Typography carries the entire mark, deliberately rejecting the anglicised, Italian-sounding names most premium Indian labels reach for</li>
                                </ul>
                            </div>
                        </div>
                    </div>  */}

                     <p className='stratgic-note-para'><span className='stratgic-note-para-span'>The Strategic Note:</span>    Ugaoo has the rare advantage of a true story: a family that has grown seeds since 1885 and a farm that grows every plant. Yet most shoppers meet it as one more listing on Amazon or Blinkit. The next phase is about turning that buried truth into the first thing people notice, so the brand wins before the price comparison begins.</p>
                </section>


                {/* gali shoes image */}
                <section className='gali-shoes-img-section'>
                    <img src="https://dndesigns.co.in/uploads/pages/ugaoo_suggestions_secommendations.webp" className='img-fluid gali-shoes-img' alt="Snitch brand strategy and visual identity recommendations by DN Designs"></img>
                </section>



            {/* Suggestions & Recommendations */}
                     {/* new suggestion and recondation section */}
                <section className="new-suggestions-recommendation-section" id='suggestions-recommendations'>
                    <div className='container'>
                        <h2 className='new-suggestions-recommendation-section-head'>Suggestions & Recommendations</h2>

                        <div className='new-suggestions-recommendation-section-content-div'>
                            <h3 className='new-suggestions-recommendation-section-content-div-head'>Give The Tagline And The Promise Clear Jobs</h3>
                            <p className='new-suggestions-recommendation-section-content-div-para-desc'>Ugaoo already has the right pair: a tagline with meaning ("Plants Grow People") and a promise that sells ("Plant Parenting Made Easy"). The opportunity is to give each a clear job across packaging, digital, retail and campaigns. DN would set a fixed hierarchy: the tagline always travels with the logo, from packs to films to marketplace banners; the promise leads product and customer-care communication; and campaign lines express different sides of the central idea without competing with it. "Ugaoo, Bhidu, Ugaoo" stays as the sonic sign-off. </p>
                            <span className='new-suggestions-recommendation-section-content-div-number-span'>01</span>
                        </div>


                        <div className='new-suggestions-recommendation-section-content-div'>
                            <h3 className='new-suggestions-recommendation-section-content-div-head'>Let The Sprout Lead An Identity System That Travels</h3>
                            <p className='new-suggestions-recommendation-section-content-div-para-desc'>The frond rising from the "u" is Ugaoo's most ownable asset, and it almost never appears alone. DN would set it free as a standalone icon for quick-commerce tiles, the Amazon store, the app and pot stamps. Around it, a simple rulebook would hold the brand's three moods together: everyday green, colour-coded product packs and festive gifting. Each keeps its personality; all share one icon and one type system.</p>
                            <span className='new-suggestions-recommendation-section-content-div-number-span'>02</span>
                        </div>


                        <div className='new-suggestions-recommendation-section-content-div'>
                            <h3 className='new-suggestions-recommendation-section-content-div-head'>Ship The Farm In Every Box</h3>
                            <p className='new-suggestions-recommendation-section-content-div-para-desc'>Farm-grown quality is Ugaoo's biggest difference, yet it mostly lives on the website. DN would turn the box into the proof. Every plant would arrive with a small "farm passport": its Talegaon batch, days grown, a care card for that species and a QR code to Doctor Green. The unboxing becomes the brand's most persuasive ad, and the one people are most likely to post.</p>
                            <span className='new-suggestions-recommendation-section-content-div-number-span'>03</span>
                        </div>


                        <div className='new-suggestions-recommendation-section-content-div'>
                            <h3 className='new-suggestions-recommendation-section-content-div-head'>Put 1885 Front And Centre</h3>
                            <p className='new-suggestions-recommendation-section-content-div-para-desc'>Few Indian D2C brands can say their story began in 1885. Ugaoo tells it on its About page, and almost nowhere else. DN would bring the heritage forward: a homepage story strip from the Byculla seed shop to the polyhouse farm, archive seed packets on display in stores, and a short founder film. Heritage gives shoppers a reason they can feel for paying more than the nursery.</p>
                            <span className='new-suggestions-recommendation-section-content-div-number-span'>04</span>
                        </div>


                        <div className='new-suggestions-recommendation-section-content-div'>
                            <h3 className='new-suggestions-recommendation-section-content-div-head'>Grow A Family Of Sub-Brands, Not A Pile Of Products</h3>
                            <p className='new-suggestions-recommendation-section-content-div-para-desc'>Mungooz tools, Doctor Green, garden services, corporate gifting and hydroponics each live under different names and looks. DN would organise them into a clear masterbrand system, such as Ugaoo Care, Ugaoo Studio, Ugaoo Gifts and Ugaoo Grow, sharing one set of visual rules. Shoppers would grasp the full range at a glance, and every new category would build the Ugaoo name instead of splitting it.</p>
                            <span className='new-suggestions-recommendation-section-content-div-number-span'>05</span>
                        </div>
                    </div>
                </section>



                <div className='disclaimer-section'>
                    <p className='disclaimer-section-para'>Disclaimer:  Many images featured on this page are sourced from the brand's official website. All copyrights and intellectual property rights in these images remain with the brand and/or their respective rights holders. DN Designs does not claim ownership of, or any rights to, these images.</p>  
                </div>



            

                

            </div>


           {/* table of content  */}
            <div className='col-12 col-sm-12 col-md-12 col-lg-3 mt-4 order-1 order-lg-2'>
            <div className='table-of-content-section-table'>
            <h2 className='table-of-content-section-table-head'>Table of Contents</h2>
            <ol className='table-of-content-section-table-list'>

            <li><a href='#brand-at-a-glance' className='table-of-content-section-table-list-item'>Brand At A Glance</a></li>

            <li><a href='#brand-elements' className='table-of-content-section-table-list-item'>Brand Elements</a></li>

            <li><a href='#brand-attributes' className='table-of-content-section-table-list-item'>Brand Attributes</a></li>

            <li><a href='#swot' className='table-of-content-section-table-list-item'>SWOT</a></li>

            <li><a href='#stp' className='table-of-content-section-table-list-item'>STP</a></li>

            <li><a href='#pops-and-pods' className='table-of-content-section-table-list-item'>POPs and PODs</a></li>

            <li><a href='#product-mix' className='table-of-content-section-table-list-item'>Product Mix</a></li>

            <li><a href='#pricing-distribution-campaigns' className='table-of-content-section-table-list-item'>Pricing, Distribution & Campaigns</a></li>

            <li><a href='#competitor-analysis' className='table-of-content-section-table-list-item'>Competitor Analysis</a></li>

            <li><a href='#instant-recall' className='table-of-content-section-table-list-item'>Instant Recall</a></li>

            <li><a href='#elements-of-brand-equity' className='table-of-content-section-table-list-item'>Elements of Brand Equity</a></li>

            <li><a href='#suggestions-recommendations' className='table-of-content-section-table-list-item'>Suggestions & Recommendations</a></li>
            </ol>
            </div>
            </div>

        </div>
      </div>
      </section>


         {/* gali labs and bluorng */}
                {/* <section className='gali-labs-and-bluorng-section'>
                <div className='container'>
                    <div className='row gali-labs-and-bluorng-section-row'>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                            <div className='gali-labs-and-bluorng-section-row-col'>
                                <img src="https://dndesigns.co.in/uploads/pages/3hgewjrhfber.webp" className='gali-labs-and-bluorng-img img-fluid'></img>
                                <div className="gali-labs-and-bluorng-text-div">
                                    <p className='gali-labs-and-bluorng-text'>Gully Labs</p>
                                    <p className='gali-labs-and-bluorng-text gali-labs-and-bluorng-text-color'>Brand Audit</p>
                                </div>
                            </div>
                        </div>

                        <div className='col-12 col-sm-12 col-md-12 col-lg-6'>
                            <div className='gali-labs-and-bluorng-section-row-col'>
                                <img src="https://dndesigns.co.in/uploads/pages/3hgewjrhfber.webp" className='gali-labs-and-bluorng-img img-fluid'></img>
                                <div className="gali-labs-and-bluorng-text-div">
                                    <p className='gali-labs-and-bluorng-text'>Gully Labs</p>
                                    <p className='gali-labs-and-bluorng-text gali-labs-and-bluorng-text-color'>Brand Audit</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section> */}

                  <DNPlayBookSlider slidesData={slidesData}/>

                <CTAMarqueSwipper/>

                  {/* [ Let’s Talk ] */}
                {/* <section className='container lets-talk-section'>
                <div className='lets-talk-section-top-content'>
                <p className='lets-tak-label-para'>[ Still With Us?  ]</p>
                <h2 className='lets-tak-main-head'>Nobody's found your gaps yet. </h2>
                
                <BrandAuditCta/>
                </div>
                </section> */}


              

                    {/* Form */}
      <Form FormHead={FormHead} FormPara={FormPara} />
      

    </div>
  )
}

export default page
