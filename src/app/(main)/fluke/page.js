import FlukeCaseStudy from '../../../Components/FlukeCaseStudy/FlukeCaseStudy';
import { abs, jsonLd } from '../../../Components/FlukeCaseStudy/seo';

const title = "Functional Energy Drink Branding & Can Design: Fluke | DN Designs";
const description = "Fluke case study: how DN Designs, a beverage branding agency in India, built a functional energy drink brand, from logo and can design to a six-can hex box.";
const url = "https://dndesigns.co.in/case-studies/fluke";
const image = abs('fluke-energy-drink-can-design.webp');

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    siteName: 'DN Designs',
    locale: 'en_IN',
    url,
    title,
    description,
    images: [{ url: image, alt: "Fluke functional energy drink cans in Watermelon and Green Apple, can design by DN Designs" }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export const viewport = { themeColor: '#0a0a0a', viewportFit: 'cover' };

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" />
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <FlukeCaseStudy />
    </>
  );
}
