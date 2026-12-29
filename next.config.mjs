/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,

  // Server-side environment variables
  serverExternalPackages: ["mongoose", "bcryptjs", "nodemailer"],

// hsts start fixes
  // HSTS Security Header
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
        ],
      },
    ];
  },

  // end hsts header fixes

  // Image domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dndesigns.co.in",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
  },

  // Disable body parser for file uploads (handled by formData)
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },

  async redirects() {
    return [

      // logo rediction start
      //  {
      //   source: "/logo-designing-company-in-delhi",
      //   destination: "/logo-designing",
      //   permanent: false, // true = 301, false = 302
      // },

      // {
      //   source: "/logo-designing-company-in-noida",
      //   destination: "/logo-designing",
      //   permanent: false, // true = 301, false = 302
      // },



      // redirections for case new slugs studies 

      {
        source: "/enlite-case-study",
        destination: "/case-studies/enlite",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/blog/techniques-for-stunning-product-photography-a-how-to-guide ",
        destination: "/blog/what-is-product-photography",
        permanent: true, // true = 301, false = 302
      },


        
      {
        source: "/web-designing-services-in-india",
        destination: "/web-design",
        permanent: true, // true = 301, false = 302
      },

      
      {
        source: "/blog/packaging-design-agency-in-mumbai-to-get-a-wow-packaging",
        destination: "/packaging-design-agency-in-mumbai",
        permanent: true, // true = 301, false = 302
      },

      {
        source: "/letssupp-case-study",
        destination: "/case-studies/letssupp",
        permanent: true, // true = 301, false = 302
      },


       {
        source: "/blog/branding-agency-in-dubai",
        destination: "/branding-agency-in-dubai",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/1am-case-study",
        destination: "/case-studies/1am",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/nectarpure-case-study",
        destination: "/case-studies/nectarpure",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/wlues-case-study",
        destination: "/case-studies/wlues",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/grincare-case-study",
        destination: "/case-studies/grincare",
        permanent: true, // true = 301, false = 302
      },
      // end



        {
        source: "/blog/techniques-for-stunning-product-photography-a-how-to-guide ",
        destination: "/blog/roi-of-rebranding",
        permanent: true, // true = 301, false = 302
      },

    


       {
        source: "/category/branding-agency",
        destination: "/branding",
        permanent: false, // true = 301, false = 302
      },


       {
        source: "/blog/collaborating-with-a-design-agency-in-noida-what-to-expect",
        destination: "/branding",
        permanent: false, // true = 301, false = 302
      },

       {
        source: "/creative-branding-agency-in-delhi-ncr",
        destination: "/branding-agency-in-delhi",
        permanent: false, // true = 301, false = 302
      },

      {
        source: "/logo-designing-company-in-karnal",
        destination: "/logo-designing",
        permanent: false, // true = 301, false = 302
      },

       {
        source: "/logo-designing-company-in-noida",
        destination: "/logo-designing",
        permanent: true, // true = 301, false = 302
      },


      {
        source: "/blog/brand-assets-growth-vs-decoration",
        destination: "/blog/brand-assets",
        permanent: false, // true = 301, false = 302
      },


      // {
      //   source: "/logo-designing-company-in-mumbai",
      //   destination: "/logo-designing",
      //   permanent: false, // true = 301, false = 302
      // },


      // {
      //   source: "/logo-designing-company-in-pune",
      //   destination: "/logo-designing",
      //   permanent: false, // true = 301, false = 302
      // },

      // logo rediction end

      // new redirctions 

       {
        source: "/product-photography",
        destination: "/photography",
        permanent: false, // true = 301, false = 302
      },

       {
        source: "/logo-trademark",
        destination: "/logo-designing",
        permanent: false, // true = 301, false = 302
      },

      {
        source: "/blog/importance-of-the-right-packaging-design-for-fmcg-products",
        destination: "/blog/fmcg-packaging-design",
        permanent: false, // true = 301, false = 302
      },


      {
        source: "/sharnay-food-packaging-work",
        destination: "/blog/food-packaging-design",
        permanent: false, // true = 301, false = 302
      },


      {
        source: "/food-packaging-design",
        destination: "/blog/food-packaging-design",
        permanent: false, // true = 301, false = 302
      },


      // new end here

      {
        source: "/tag/:slug*",
        destination: "/",
        permanent: false, // true = 301, false = 302
      },
      {
        source: "/blog/tag/:slug*",
        destination: "/",
        permanent: false, // true = 301, false = 302
      },
      {
        //1
        source: "/brand-logo-design",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //2
        source: "/food-packaging-design-agency-in-noida",
        destination: "/",
        permanent: true, // 301
      },
      {
        //3
        source: "/catalogue-design-agency-in-noida",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },

      {
        //4
        source: "/catalogue-design-agency-in-panipat",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //5
        source: "/catalogue-design-agency-in-chandigarh",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //6
        source: "/catalogue-design-agency-in-faridabad",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //7
        source: "/food-packaging-design-agency-in-noida",
        destination: "/",
        permanent: true, // 301
      },
      {
        //8
        source: "/web-designing-agency-in-noida",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //9
        source: "/website-designing-agency-in-panipat",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //10
        source: "/creative-branding-agency-in-noida",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //11
        source: "/creative-branding-agency-in-sonipat",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //12
        source: "/creative-branding-agency-in-panipat",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //13
        source: "/creative-designing-agency-in-ghaziabad/",
        destination: "/",
        permanent: true, // 301
      },
      {
        //14
        source: "/catalogue-design-agency-in-sonipat",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //15
        source: "/finding-the-right-packaging-design-agency-in-gujarat",
        destination:
          "/blog/finding-the-right-packaging-design-agency-in-gujarat",
        permanent: true, // 301
      },
      {
        //16
        source:
          "/whats-in-store-while-working-together-with-a-creative-design-agency-in-noida/",
        destination: "/blog/creative-design-agency-in-noida",
        permanent: true, // 301
      },
      {
        //17
        source: "/how-a-company-used-video-to-increase-brand-awareness-by-20",
        destination:
          "/blog/how-a-company-used-video-to-increase-brand-awareness-by-20",
        permanent: true, // 301
      },
      {
        //18
        source: "/finding-the-right-packaging-design-agency-in-gujarat",
        destination: "/blog/packaging-design-agency-gujarat",
        permanent: true, // 301
      },
      {
        //19
        source: "/how-a-company-used-creative-design-to-rebrand-itself",
        destination:
          "/blog/how-a-company-used-creative-design-to-rebrand-itself",
        permanent: true, // 301
      },
      {
        //20
        source:
          "/how-a-food-labels-design-helped-a-company-build-brand-loyalty",
        destination: "/blog/food-label-design-brand-loyalty",
        permanent: true, // 301
      },
      {
        //21
        source:
          "/the-role-of-catalogues-in-e-commerce-success-insights-from-design-experts",
        destination: "/blog/catalogues-ecommerce-success-design-insights",
        permanent: true, // 301
      },
      {
        //22
        source:
          "/high-resolution-photography-in-advertising-making-your-brand-stand-out",
        destination:
          "/blog/high-resolution-photography-in-advertising-making-your-brand-stand-out",
        permanent: true, // 301
      },
      {
        //23
        source: "/how-to-choose-the-right-packet-design-company",
        destination: "/blog/how-to-choose-the-right-packet-design-company",
        permanent: true, // 301
      },
      {
        //24
        source: "/how-to-use-fluent-packaging-design-to-launch-a-new-product",
        destination:
          "/blog/how-to-use-fluent-packaging-design-to-launch-a-new-product",
        permanent: true, // 301
      },
      {
        //25
        source: "/the-impact-of-social-media-integration-on-website-engagement",
        destination:
          "/blog/the-impact-of-social-media-integration-on-website-engagement",
        permanent: true, // 301
      },
      {
        //26
        source:
          "/web-development-for-startups-building-a-strong-online-presence",
        destination:
          "/blog/web-development-for-startups-building-a-strong-online-presence",
        permanent: true, // 301
      },
      {
        //27
        source:
          "/e-commerce-website-development-key-features-for-online-retail-success",
        destination:
          "/blog/e-commerce-website-development-key-features-for-online-retail-success",
        permanent: true, // 301
      },
      {
        //28
        source:
          "/guide-for-startups-how-to-choose-the-best-web-designing-company",
        destination:
          "/blog/guide-for-startups-how-to-choose-the-best-web-designing-company",
        permanent: true, // 301
      },
      {
        //29
        source: "/improve-load-speed-seo-agency-in-delhi-ncrs-guide",
        destination: "/blog/improve-load-speed-seo-agency-in-delhi-ncrs-guide",
        permanent: true, // 301
      },
      {
        //30
        source:
          "/nurturing-new-ideas-and-concepts-for-product-designing-agency",
        destination:
          "/blog/nurturing-new-ideas-and-concepts-for-product-designing-agency",
        permanent: true, // 301
      },
      {
        //31
        source: "/packaging-power-guide-consumer-behavior-through-design",
        destination:
          "/blog/packaging-power-guide-consumer-behavior-through-design",
        permanent: true, // 301
      },
      {
        //32
        source:
          "/the-role-of-packaging-designing-agency-in-healthcare-branding",
        destination:
          "/blog/the-role-of-packaging-designing-agency-in-healthcare-branding",
        permanent: true, // 301
      },
      {
        //33
        source: "/techniques-for-stunning-product-photography-a-how-to-guide",
        destination:
          "/blog/techniques-for-stunning-product-photography-a-how-to-guide",
        permanent: true, // 301
      },
      {
        //34
        source: "/packaging-design-exciting-tech-eco-friendly-future",
        destination: "/blog/packaging-design-exciting-tech-eco-friendly-future",
        permanent: true, // 301
      },
      {
        //35
        source: "/designing-with-visual-impact-the-art-of-visual-communication",
        destination:
          "/blog/designing-with-visual-impact-the-art-of-visual-communication",
        permanent: true, // 301
      },
      {
        //36
        source: "/creative-designing-agency-transforming-ideas-into-reality",
        destination:
          "/blog/creative-designing-agency-transforming-ideas-into-reality",
        permanent: true, // 301
      },
      {
        //37
        source: "/high-quality-photography",
        destination: "/blog/high-quality-photography",
        permanent: true, // 301
      },
      {
        //38
        source: "/what-is-seo-guide-for-beginners",
        destination: "/blog/what-is-seo-guide-for-beginners",
        permanent: true, // 301
      },
      {
        //39
        source: "/what-is-product-photography",
        destination: "/blog/what-is-product-photography",
        permanent: true, // 301
      },
      {
        //40
        source:
          "/strategies-for-growth-and-expansion-in-digital-marketing-industry",
        destination:
          "/blog/strategies-for-growth-and-expansion-in-digital-marketing-industry",
        permanent: true, // 301
      },
      {
        //41
        source: "/key-factors-to-consider-when-choosing-a-web-design-agency",
        destination:
          "/blog/key-factors-to-consider-when-choosing-a-web-design-agency",
        permanent: true, // 301
      },
      {
        //42
        source: "/sweet-box-design-trends-to-watch-out-for-in-2023",
        destination: "/blog/sweet-box-design-trends",
        permanent: true, // 301
      },
      {
        //43
        source:
          "/the-role-of-visual-communication-design-in-building-strong-brand",
        destination:
          "/blog/the-role-of-visual-communication-design-in-building-strong-brand",
        permanent: true, // 301
      },
      {
        //44
        source:
          "/packaging-design-for-luxury-brands-creating-a-premium-and-exquisite-look",
        destination: "/blog/luxury-packaging-design",
        permanent: true, // 301
      },
      {
        //45
        source:
          "/why-a-rebranding-is-important-for-our-business-rebranding-definition",
        destination:
          "/blog/why-a-rebranding-is-important-for-our-business-rebranding-definition",
        permanent: true, // 301
      },
      {
        //46
        source: "/food-package-design-companies-for-e-commerce-food",
        destination: "/blog/food-package-design-companies-for-e-commerce-food",
        permanent: true, // 301
      },
      {
        //47
        source: "/collaborating-with-a-design-agency-in-noida-what-to-expect",
        destination:
          "/blog/collaborating-with-a-design-agency-in-noida-what-to-expect",
        permanent: true, // 301
      },
      {
        //48
        source: "/branding-agencies-in-ncr",
        destination: "/blog/branding-agencies-in-ncr",
        permanent: true, // 301
      },
      {
        //49
        source: "/category/social-media",
        destination: "/blog/category/social-media",
        permanent: true, // 301
      },
      {
        //50
        source: "/category/branding-agency/",
        destination: "/blog/category/branding-agency/",
        permanent: true, // 301
      },
      {
        //51
        source: "/category/seo",
        destination: "/blog/category/seo",
        permanent: true, // 301
      },
      {
        //52
        source: "/category/label-designs",
        destination: "/blog/category/label-designs",
        permanent: true, // 301
      },
      {
        //53
        source: "/category/designing/",
        destination: "/blog/category/designing/",
        permanent: true, // 301
      },
      {
        //54
        source: "/category/digital-marketing-agency",
        destination: "/blog/category/digital-marketing-agency",
        permanent: true, // 301
      },
      {
        //55
        source: "/category/food-packaging",
        destination: "/blog/category/food-packaging",
        permanent: true, // 301
      },
      {
        //56
        source: "/category/packaging-designs",
        destination: "/blog/category/packaging-designs",
        permanent: true, // 301
      },
      {
        //57
        source: "/category/photography",
        destination: "/blog/category/photography",
        permanent: true, // 301
      },
      {
        //58
        source: "/advertising",
        destination: "/digital-marketing-agency-in-noida",
        permanent: true, // 301
      },
      {
        //59
        source: "/digital-marketing",
        destination: "/digital-marketing-agency-in-noida",
        permanent: true, // 301
      },
      {
        //60
        source: "/web-designing",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //61
        source: "/catalogue-design-agency-in-vadodara",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //62
        source: "/website-designing-agency-in-delhi",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //63
        source: "/logo-designing-agency-in-panipat",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //64
        source: "/creative-designing-agency-in-sonipat",
        destination: "/",
        permanent: true, // 301
      },
      {
        //65
        source: "/creative-branding-agency-in-ghaziabad",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //66
        source: "/creative-designing-agency-in-chandigarh",
        destination: "/",
        permanent: true, // 301
      },
      {
        //67
        source: "/creative-designing-agency-in-faridabad",
        destination: "/",
        permanent: true, // 301
      },
      {
        //68
        source: "/creative-branding-agency-in-vadodara",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //69
        source: "/logo-designing-agency-in-noida",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //70
        source: "/logo-designing-agency-in-sonipat",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //71
        source: "/food-packaging-design-agency-in-sonipat",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //72
        source: "/website-designing-agency-in-chandigarh",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //73
        source: "/food-packaging-design-agency-in-vadodara",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //74
        source: "/catalogue-design-agency-in-mumbai",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //75
        source: "/logo-designing-agency-in-chandigarh",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //76
        source: "/creative-designing-agency-in-delhi",
        destination: "/",
        permanent: true, // 301
      },
      {
        //77
        source: "/food-packaging-design-agency-in-panipat",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //78
        source: "/food-packaging-design-agency-in-delhi",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //79
        source: "/catalogue-design-agency-in-delhi",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //80
        source: "/catalogue-design-agency-in-sonipat",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //81
        source: "/catalogue-design-agency-in-panipat",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //82
        source: "/catalogue-design-agency-in-chandigarh",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //83
        source: "/catalogue-design-agency-in-faridabad",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //84
        source: "/catalogue-design-agency-in-ghaziabad",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //85
        source: "/catalogue-design-agency-in-surat",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //86
        source: "/catalogue-design-agency-in-rajkot",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //87
        source: "/food-packaging-design-agency-in-chandigarh",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //88
        source: "/food-packaging-design-agency-in-faridabad",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //89
        source: "/food-packaging-design-agency-in-ghaziabad",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //90
        source: "/food-packaging-design-agency-in-surat",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //91
        source: "/food-packaging-design-agency-in-rajkot",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //92
        source: "/logo-designing-agency-in-delhi",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //93
        source: "/logo-designing-agency-in-faridabad",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //94
        source: "/logo-designing-agency-in-ghaziabad",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //95
        source: "/logo-designing-agency-in-surat",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //96
        source: "/logo-designing-agency-in-rajkot",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //97
        source: "/logo-designing-agency-in-vadodara",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //98
        source: "/website-designing-agency-in-sonipat",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //99
        source: "/website-designing-agency-in-faridabad",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //100
        source: "/website-designing-agency-in-ghaziabad",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //101
        source: "/website-designing-agency-in-surat",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //102
        source: "/website-designing-agency-in-rajkot",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //103
        source: "/website-designing-agency-in-vadodara",
        destination: "/web-designing-services-in-india",
        permanent: true, // 301
      },
      {
        //104
        source: "/creative-branding-agency-in-delhi-ncr/",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //105
        source: "/creative-branding-agency-in-chandigarh",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //106
        source: "/creative-branding-agency-in-faridabad",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //107
        source: "/creative-branding-agency-in-surat",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //108
        source: "/creative-branding-agency-in-rajkot",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //109
        source: "/creative-designing-agency-in-panipat",
        destination: "/",
        permanent: true, // 301
      },
      {
        //110
        source: "/creative-designing-agency-in-surat",
        destination: "/",
        permanent: true, // 301
      },
      {
        //111
        source: "/creative-designing-agency-in-rajkot",
        destination: "/",
        permanent: true, // 301
      },
      {
        //111
        source: "/creative-designing-agency-in-vadodara",
        destination: "/",
        permanent: true, // 301
      },
      {
        //112
        source: "/seo",
        destination: "/seo-marketing-agency-in-noida",
        permanent: true, // 301
      },
      {
        //113
        source: "/our-portfolio",
        destination: "/services",
        permanent: true, // 301
      },
      {
        //114
        source: "/about",
        destination: "/about-us",
        permanent: true, // 301
      },
      {
        //115
        source: "/2023/04",
        destination: "/",
        permanent: true, // 301
      },
      {
        //116
        source: "/2023/05",
        destination: "/",
        permanent: true, // 301
      },
      {
        //117
        source: "/2023/06",
        destination: "/",
        permanent: true, // 301
      },
      {
        //118
        source:
          "/blog/packaging-design-for-luxury-brands-creating-a-premium-and-exquisite-look",
        destination: "/blog/luxury-packaging-design",
        permanent: true, // 301
      },
      {
        //119
        source: "/2023/01",
        destination: "/",
        permanent: true, // 301
      },
      {
        //120
        source: "/2023/11",
        destination: "/",
        permanent: true, // 301
      },
      {
        //121
        source: "/2023/08",
        destination: "/",
        permanent: true, // 301
      },
      {
        //122
        source: "/collaborate-with-us",
        destination: "/contact-us",
        permanent: true, // 301
      },
      {
        //123
        source:
          "/blog/whats-in-store-while-working-together-with-a-creative-design-agency-in-noida",
        destination: "/blog/creative-design-agency-in-noida",
        permanent: true, // 301
      },
      {
        //124
        source: "/blog/how-to-find-the-best-logo-design-agency-in-noida",
        destination: "/blog/best-logo-design-agency-noida",
        permanent: true, // 301
      },
      {
        //125
        source: "/2023/07",
        destination: "/blog",
        permanent: true, // 301
      },
      {
        //126
        source: "/blog/sweet-box-design-trends-to-watch-out-for-in-2023",
        destination: "/blog/sweet-box-design-trends",
        permanent: true, // 301
      },
      {
        //127
        source:
          "/blog/the-role-of-catalogues-in-e-commerce-success-insights-from-design-experts",
        destination: "/blog/catalogues-ecommerce-success-design-insights",
        permanent: true, // 301
      },
      {
        //128
        source:
          "/blog/the-role-of-catalogues-in-e-commerce-success-insights-from-design-experts",
        destination: "/blog/catalogues-ecommerce-success-design-insights",
        permanent: true, // 301
      },
      {
        //129
        source: "/blog/5-tips-for-effective-social-media-marketing-strategies",
        destination: "/blog/effective-social-media-marketing-tips",
        permanent: true, // 301
      },
      {
        //130
        source:
          "/blog/how-a-food-labels-design-helped-a-company-build-brand-loyalty",
        destination: "/food-packaging-design",
        permanent: true, // 301
      },
      {
        //131
        source: "/blog/finding-the-right-packaging-design-agency-in-gujarat",
        destination: "/blog/packaging-design-agency-gujarat",
        permanent: true, // 301
      },
      {
        //132
        source: "/wp-content/uploads/2025/02/53-300x300.png",
        destination: "/blog/beverage-packaging-design",
        permanent: true, // 301
      },
      {
        //133
        source: "/wp-content/uploads/2025/02/23-300x300.png",
        destination: "/blog/beverage-packaging-design",
        permanent: true, // 301
      },
      {
        //134
        source:
          "/wp-content/uploads/2024/08/Why-is-Digital-Marketing-Important-for-the-Health-and-Wellness-Industry-3-300x300.png",
        destination:
          "/blog/importance-of-digital-marketing-for-health-and-wellness-industry",
        permanent: true, // 301
      },
      {
        //135
        source:
          "/wp-content/uploads/2024/08/Best-Digital-Marketing-Practices-in-the-Health-and-Wellness-Industry-4-300x300.png",
        destination:
          "/blog/importance-of-digital-marketing-for-health-and-wellness-industry",
        permanent: true, // 301
      },
      {
        //136
        source:
          "/wp-content/uploads/2024/08/Best-Digital-Marketing-Practices-in-the-Health-and-Wellness-Industry-300x300.png",
        destination:
          "/blog/importance-of-digital-marketing-for-health-and-wellness-industry",
        permanent: true, // 301
      },
      {
        //137
        source:
          "/wp-content/uploads/2024/08/Why-is-Digital-Marketing-Important-for-the-Health-and-Wellness-Industry-300x300.png",
        destination:
          "/blog/importance-of-digital-marketing-for-health-and-wellness-industry",
        permanent: true, // 301
      },
      {
        //138
        source:
          "/wp-content/uploads/2024/08/Best-Digital-Marketing-Practices-in-the-Health-and-Wellness-Industry-3-300x300.png",
        destination:
          "/blog/importance-of-digital-marketing-for-health-and-wellness-industry",
        permanent: true, // 301
      },
      {
        //139
        source:
          "/blog/brand-design-for-makhana-with-marketing-strategies-in-2024",
        destination: "/blog/brand-design-for-makhana-with-marketing-strategies",
        permanent: true, // 301
      },
      {
        //140
        source: "/blog/spice-packaging-design-ideas-in-2024",
        destination: "/blog/spice-packaging-design-ideas",
        permanent: true, // 301
      },
      {
        //141
        source: "/llms.txt",
        destination: "/",
        permanent: true, // 301
      },
      {
        //142
        source: "/blog/whey-protein-branding-and-packaging/els",
        destination: "/blog/whey-protein-branding-and-packaging",
        permanent: true, // 301
      },
      {
        //143
        source: "/blog/author/digitizersn",
        destination: "/blog",
        permanent: true, // 301
      },
      {
        //144
        source: "/blog/author/ankitseo",
        destination: "/blog",
        permanent: true, // 301
      },
      {
        //145
        source: "/home",
        destination: "/",
        permanent: true, // 301
      },
      {
        //146
        source: "/creative-designing-agency-in-noida",
        destination: "/",
        permanent: true, // 301
      },
      {
        //147
        source: "/brands-promotional-video",
        destination: "/blog/brands-promotional-video",
        permanent: true, // 301
      },
      {
        //148
        source: "/professional-logo-design-agency-in-noida",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //149
        source: "/product-packaging-design-company-in-noida",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //150
        source: "/logo-masters-creating-icons-for-your-business-success",
        destination:
          "/blog/logo-masters-creating-icons-for-your-business-success",
        permanent: true, // 301
      },
      {
        //151
        source: "/how-to-create-eye-catching-food-packaging-labels",
        destination: "/food-packaging-design",
        permanent: true, // 301
      },
      {
        //152
        source: "/blog/whey-protein-branding-and-packaging/search_term_string",
        destination: "/blog/whey-protein-branding-and-packaging",
        permanent: true, // 301
      },
      {
        //153
        source: "/blog/create-successful-toy-brand-design-with-strategies",
        destination: "/blog/toy-packaging-design",
        permanent: true, // 301
      },
      {
        //154
        source: "/blog/packaging-design-luxury-brands-premium-exquisite-look",
        destination: "/blog/luxury-packaging-design",
        permanent: true, // 301
      },
      {
        //155
        source: "/blog/best-branding-agency-in-delhi",
        destination: "/branding-agency-in-delhi",
        permanent: true, // 301
      },
      {
        //156
        source: "/blog/energy-drink-brand-design",
        destination: "/blog/energy-drink-packaging-design",
        permanent: true, // 301
      },
      {
        //157
        source: "/blog/protein-powder-label-design-whey-supplement-logo",
        destination: "/blog/whey-protein-label-design",
        permanent: true, // 301
      },
      {
        //158
        source: "/blog/beverage-packaging-label-design-in-summer",
        destination: "/blog/beverage-packaging-design",
        permanent: true, // 301
      },
      {
        //159
        source: "/blog/creative-food-packaging-design",
        destination: "/blog/food-packaging-design",
        permanent: true, // 301
      },
      {
        //160
        source: "/food-packaging-design-agency-in-ahmedabad",
        destination: "/packaging-design-agency-in-ahmedabad",
        permanent: true, // 301
      },
      {
        //161
        source: "/blog/food-label-design-brand-loyalty",
        destination: "/blog/food-packaging-design",
        permanent: true, // 301
      },
      {
        //162
        source: "/blog/2024/12/21",
        destination: "/blog",
        permanent: true, // 301
      },
      {
        //163
        source: "/blog/product-packaging-design-company-in-noida",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //164
        source: "/blog/5-factors-for-food-packaging-designing",
        destination: "/blog/food-packaging-design",
        permanent: true, // 301
      },
      {
        //165
        source: "/blog/professional-logo-design-agency-in-noida",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //166
        source: "/blog/creative-design-agency-in-noida",
        destination: "/",
        permanent: true, // 301
      },
      {
        //167
        source: "/blog/logo-masters-creating-icons-for-your-business-success",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //168
        source: "/packagong-design-agency-in-mumbai",
        destination: "/packaging-design-agency-in-mumbai",
        permanent: true, // 301
      },
      {
        //169
        source: "/blog/branding-agencies-in-ncr",
        destination: "/branding-agency-in-delhi",
        permanent: true, // 301
      },
      {
        //170
        source: "/blog/catalogues-ecommerce-success-design-insights",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //171
        source: "/blog/how-to-create-eye-catching-food-packaging-labels",
        destination: "/food-packaging-design",
        permanent: true, // 301
      },
      {
        //172
        source: "/blog/food-package-design-companies-for-e-commerce-food",
        destination: "/food-packaging-design",
        permanent: true, // 301
      },
      {
        //173
        source: "/blog/create-wow-brochures-with-brochure-design-agency",
        destination: "/catalogue-designing",
        permanent: true, // 301
      },
      {
        //174
        source: "/blog/category/designing-and-marketing",
        destination: "/blog/category/marketing",
        permanent: true, // 301
      },
      {
        //175
        source: "/blog/category/branding-agency",
        destination: "/blog/category/branding",
        permanent: true, // 301
      },
      {
        //176
        source: "/blog/category/packaging-designs",
        destination: "/blog/category/packaging-design",
        permanent: true, // 301
      },
      {
        //177
        source: "/blog/category/branding-and-packaging",
        destination: "/",
        permanent: true, // 301
      },
      {
        //178
        source: "/blog/category/social-media",
        destination: "/social-media-marketing",
        permanent: true, // 301
      },
      {
        //179
        source: "/blog/category/seo",
        destination: "/seo-marketing-agency-in-noida",
        permanent: true, // 301
      },
      {
        //180
        source: "/blog/category/influencer-marketing",
        destination: "/influencer-marketing",
        permanent: true, // 301
      },
      {
        //181
        source: "/blog/category/logo-design-agency",
        destination: "/logo-designing",
        permanent: true, // 301
      },
      {
        //182
        source: "/blog/category/label-designs",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //183
        source: "/blog/category/label-design",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //184
        source: "/blog/category/food-packaging",
        destination: "/packaging-design",
        permanent: true, // 301
      },
      {
        //185
        source: "/blog/category/digital-marketing-agency",
        destination: "/digital-marketing-agency-in-noida",
        permanent: true, // 301
      },
      {
        //186
        source: "/blog/category/designing",
        destination: "/",
        permanent: true, // 301
      },
      {
        //187
        source: "/blog/category/designing/page/2",
        destination: "/",
        permanent: true, // 301
      },
      {
        //188
        source: "/blog/best-packaging-design-branding-agency-dubai",
        destination: "/blog/branding-agency-in-dubai",
        permanent: true, // 301
      },
      {
        //189
        source: "/blog/best-branding-agency-in-dubai",
        destination: "/blog/branding-agency-in-dubai",
        permanent: true, // 301
      },
      {
        //190
        source: "/blog/powerful-brand-story-for-effective-brand-positioning",
        destination: "/branding",
        permanent: true, // 301
      },
      {
        //191
        source: "/creative-branding-and-design-agency-for-new-businesses",
        destination: "/branding",
        permanent: true, // 301
      },
      
        {
        //192
        source: "/blog/whey-protein-logo-and-label-design",
        destination: "/blog/whey-protein-label-design",
        permanent: true, // 301
      },


        {
        //193
        source: "/thames-food-packaging-working",
        destination: "/blog/food-packaging-design",
        permanent: true, // 301
      },

      // {
      //   source: "/temp-page",
      //   destination: "/",
      //   permanent: false, // 302
      // },
    ];
  },
};

export default nextConfig; 
