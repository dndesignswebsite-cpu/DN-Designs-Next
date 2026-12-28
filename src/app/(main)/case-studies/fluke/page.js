// import FlukeCaseStudy from '../../../Components/FlukeCaseStudy/FlukeCaseStudy';
// import { abs, jsonLd } from '../../../Components/FlukeCaseStudy/seo';

// const title = "Functional Energy Drink Branding & Can Design: Fluke | DN Designs";
// const description = "Fluke case study: how DN Designs, a beverage branding agency in India, built a functional energy drink brand, from logo and can design to a six-can hex box.";
// const url = "https://dndesigns.co.in/case-studies/fluke";
// const image = abs('fluke-energy-drink-can-design.webp');

// export const metadata = {
//   title: { absolute: title },
//   description,
//   alternates: { canonical: url },
//   robots: { index: true, follow: true, 'max-image-preview': 'large' },
//   openGraph: {
//     type: 'article',
//     siteName: 'DN Designs',
//     locale: 'en_IN',
//     url,
//     title,
//     description,
//     images: [{ url: image, alt: "Fluke functional energy drink cans in Watermelon and Green Apple, can design by DN Designs" }],
//   },
//   twitter: { card: 'summary_large_image', title, description, images: [image] },
// };

// export const viewport = { themeColor: '#0a0a0a', viewportFit: 'cover' };

// export default function Page() {
//   return (
//     <>
//       <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
//       <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" />
//       {jsonLd.map((data, i) => (
//         <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
//       ))}
//       <FlukeCaseStudy />
//     </>
//   );
// }


export const dynamic = "force-dynamic";
export const revalidate = 0;

// import Script from "next/script";
import connectDB from "@/lib/config/database.js";
import { getPageById } from "@/lib/services/pageService.js";
import FlukeCaseStudy from '../../../../Components/FlukeCaseStudy/FlukeCaseStudy';

export const viewport = { themeColor: '#0a0a0a', viewportFit: 'cover' };

// yahan apna dynamic metadata lagao:
// export async function generateMetadata() { ... }


// meta   data
export async function generateMetadata() {
  await connectDB();
  let seo;
  try {
    seo = await getPageById("case-studies/fluke", null, false);
  } catch (error) {
    console.log("Fluke Case Study", error);
    return {
      title: "Fluke Case Study",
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


export default async function Page() {

  // ---
            await connectDB();
            let pageData;
            try {
              pageData = await getPageById("case-studies/fluke", null, true);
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
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" />
      {/* yahan apna dynamic schema <script> lagao */}

       {/* schema */}
      {cleanSchema && (
        <script
          key={`schema-page-${pageData._id || "case-studies/fluke"}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cleanSchema }}
        />
      )}
      {/*schema ends here */}
      <FlukeCaseStudy />
    </>
  );
}