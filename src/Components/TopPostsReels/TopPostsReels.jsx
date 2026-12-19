
"use client";

import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "./TopPostsReels.css";

const reels = [
  { id: 1, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 2, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 3, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 4, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 5, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 6, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
];

export default function TopPostsReels() {

  useEffect(() => {
    const scriptId = "instagram-embed-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");

      script.id = scriptId;
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;

      document.body.appendChild(script);
    } else {
      window.instgrm?.Embeds?.process();
    }
  }, []);

  return (
    <section className="top-reels-section">

      <div className="top-reels-container">

        {/* HEADER */}

        <div className="top-reels-header">
          <div>
            <h2 className="top-reels-title">
              Our Top Posts & Reels
            </h2>
          </div>
        </div>

        {/* SWIPER */}

        <Swiper
          modules={[Pagination, Autoplay]}

          slidesPerView={4}
          slidesPerGroup={1}
          spaceBetween={20}

          loop={true}
          speed={800}
          initialSlide={0}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

          pagination={{
            clickable: true,
            dynamicBullets: false,
          }}

          breakpoints={{
            0: {
              slidesPerView: 1,
              slidesPerGroup: 1,
              spaceBetween: 14,
            },

            600: {
              slidesPerView: 2,
              slidesPerGroup: 1,
              spaceBetween: 18,
            },

            1024: {
              slidesPerView: 4,
              slidesPerGroup: 1,
              spaceBetween: 20,
            },
          }}

          className="top-reels-swiper"
        >

          {reels.map((reel) => (

            <SwiperSlide key={reel.id}>

              <div className="top-reel-card">

                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={reel.url}
                  data-instgrm-version="14"
                />

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}
