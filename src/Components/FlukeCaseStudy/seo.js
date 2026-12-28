import { asset } from './assets';

// search engines need full URLs
export const abs = (name) => new URL(asset(name), 'https://dndesigns.co.in/case-studies/fluke/').href;

export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://dndesigns.co.in/#organization",
        "name": "DN Designs",
        "email": "info@dndesigns.co.in",
        "telephone": "+91-9416011100",
        "url": "https://dndesigns.co.in/",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Noida",
          "addressRegion": "Uttar Pradesh",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://dndesigns.co.in/case-studies/fluke",
        "url": "https://dndesigns.co.in/case-studies/fluke",
        "name": "Functional Energy Drink Branding & Can Design: Fluke | DN Designs",
        "description": "Fluke case study: how DN Designs, a beverage branding agency in India, built a functional energy drink brand, from logo and can design to a six-can hex box.",
        "inLanguage": "en",
        "breadcrumb": {
          "@id": "https://dndesigns.co.in/case-studies/fluke#breadcrumb"
        },
        "mainEntity": {
          "@id": "https://dndesigns.co.in/case-studies/fluke#article"
        }
      },
      {
        "@type": "Article",
        "@id": "https://dndesigns.co.in/case-studies/fluke#article",
        "headline": "Fluke: functional energy drink branding and can design case study",
        "description": "Fluke case study: how DN Designs, a beverage branding agency in India, built a functional energy drink brand, from logo and can design to a six-can hex box.",
        "mainEntityOfPage": {
          "@id": "https://dndesigns.co.in/case-studies/fluke"
        },
        "author": {
          "@id": "https://dndesigns.co.in/#organization"
        },
        "publisher": {
          "@id": "https://dndesigns.co.in/#organization"
        },
        "image": [
          abs('fluke-energy-drink-can-design.webp'),
          abs('fluke-hexagonal-6-can-box-packaging.webp')
        ],
        "articleSection": "Case studies",
        "about": [
          {
            "@type": "Brand",
            "name": "Fluke"
          },
          {
            "@type": "Thing",
            "name": "Energy drink branding"
          },
          {
            "@type": "Thing",
            "name": "Beverage packaging design"
          },
          {
            "@type": "Thing",
            "name": "Functional beverage"
          }
        ],
        "keywords": "functional energy drink branding, functional beverage branding, beverage can design, energy drink packaging design, can label design, beverage branding agency India, energy drink logo design, multipack packaging design, D2C beverage branding, FMCG packaging design"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://dndesigns.co.in/case-studies/fluke#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://dndesigns.co.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Case Studies",
            "item": "https://dndesigns.co.in/case-studies"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Fluke",
            "item": "https://dndesigns.co.in/case-studies/fluke"
          }
        ]
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://dndesigns.co.in/case-studies/fluke#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What did DN Designs create for Fluke?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "DN Designs branded Fluke end to end: brand strategy and positioning, logo design, brand identity, can design for Watermelon Spark and Green Apple Rush, a six-can hex box, website design, 3D and outdoor campaign ideas."
        }
      },
      {
        "@type": "Question",
        "name": "Why is the Fluke energy drink can white?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many energy drinks use black cans and neon type to sell a rush. Fluke sells focus, so DN Designs kept the can matte white and put the flavour colour only in the rays. The white can stays the brand, whatever the flavour."
        }
      },
      {
        "@type": "Question",
        "name": "How do you make an energy drink can stand out on the shelf?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Find what the category repeats, then leave it out on purpose. For Fluke, DN Designs dropped the neon, the hype lines and the exclamation marks. What is left is a white can, one sharp logo and one flavour colour, which is easy to spot in a loud fridge."
        }
      },
      {
        "@type": "Question",
        "name": "What does functional beverage branding include?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It usually covers brand strategy, naming, logo design, brand identity, can or bottle label design, multipack packaging, a website and launch material. A functional drink also has to explain what is inside and why it is there, in a few plain words, without over-promising."
        }
      },
      {
        "@type": "Question",
        "name": "What should an energy drink label include in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Drinks with 145 to 300 mg of caffeine per litre come under the FSSAI standard for caffeinated beverages. In 2026 FSSAI also told brands to use “caffeinated beverage” in place of “energy drink” on the pack and to remove claims such as boosting energy. Some brands have challenged this in court, and it was not settled in December 2026. A label also needs the ingredients, nutrition table, caffeine content, veg mark, FSSAI logo and licence number, net quantity, batch, dates, MRP and advisory statements. Rules change, so have the final label checked by a food law expert before printing."
        }
      },
      {
        "@type": "Question",
        "name": "Can one design system work for many drink flavours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, if you decide early what never changes. On Fluke, the white can, the logo and the layout are fixed, and only the flavour name and the colour of the rays change. New flavours can be added without a redesign."
        }
      },
      {
        "@type": "Question",
        "name": "How much does energy drink branding and packaging design cost in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the scope: how many flavours and pack formats, whether you need strategy, a name and a logo, and extras such as 3D, a product film or a website. Tell DN Designs what you have and what you need to get a quote."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to brand a new beverage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the number of flavours and how much is built from scratch. Strategy, logo and packaging run in that order, with review rounds in between. Share your launch date and DN Designs will plan back from it."
        }
      },
      {
        "@type": "Question",
        "name": "Does DN Designs work with startup and D2C beverage brands?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. DN Designs is a branding and packaging design agency in Noida, India. It works with startup and established FMCG, D2C and beverage brands, from first strategy to the final printed can."
        }
      }
    ]
  }
];
