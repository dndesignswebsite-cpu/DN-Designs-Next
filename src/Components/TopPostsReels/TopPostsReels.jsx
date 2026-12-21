
// "use client";

// import { useEffect, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import "./TopPostsReels.css";

// const reels = [
//   {
//     id: 1,
//     url: "https://www.instagram.com/reel/Dc_JmkMz9ll/",
//   },
//   {
//     id: 2,
//     url: "https://www.instagram.com/reel/Dej5hj2TvMH/",
//   },
//   {
//     id: 3,
//     url: "https://www.instagram.com/reel/Dd6cHbwTsPB/",
//   },
//   {
//     id: 4,
//     url: "https://www.instagram.com/reel/DgXkVcezlqa/",
//   },
//   {
//     id: 5,
//     url: "https://www.instagram.com/p/DbqLSH2z3Dy/",
//   },
//   {
//     id: 6,
//     url: "https://www.instagram.com/p/DbYJzt_z5zn/",
//   },
// ];

// export default function TopPostsReels() {
//   const swiperRef = useRef(null);

//   useEffect(() => {
//     const scriptId = "instagram-embed-script";

//     if (!document.getElementById(scriptId)) {
//       const script = document.createElement("script");

//       script.id = scriptId;
//       script.src = "https://www.instagram.com/embed.js";
//       script.async = true;

//       document.body.appendChild(script);

//       script.onload = () => {
//         window.instgrm?.Embeds?.process();
//       };
//     } else {
//       window.instgrm?.Embeds?.process();
//     }
//   }, []);

//   const stopSlider = () => {
//     const swiper = swiperRef.current;

//     if (swiper?.autoplay?.running) {
//       swiper.autoplay.stop();
//     }
//   };

//   return (
//     <section className="top-reels-section">
//       <div className="top-reels-container">

//         <div className="top-reels-header">
//           <h2 className="top-reels-title">
//             Top Posts and Reels
//           </h2>
//         </div>

//         <Swiper
//           modules={[Pagination, Autoplay]}
//           onSwiper={(swiper) => {
//             swiperRef.current = swiper;
//           }}
//           slidesPerView={4}
//           slidesPerGroup={1}
//           spaceBetween={20}
//           loop={true}
//           speed={800}
//           grabCursor={true}
//           allowTouchMove={true}
//           simulateTouch={true}
//           touchStartPreventDefault={false}
//           preventInteractionOnTransition={false}
//           autoplay={{
//             delay: 3000,
//             disableOnInteraction: false,
//             pauseOnMouseEnter: true,
//           }}
//           pagination={{
//             clickable: true,
//             dynamicBullets: false,
//           }}
//           breakpoints={{
//             0: {
//               slidesPerView: 1,
//               slidesPerGroup: 1,
//               spaceBetween: 14,
//             },
//             600: {
//               slidesPerView: 2,
//               slidesPerGroup: 1,
//               spaceBetween: 18,
//             },
//             1024: {
//               slidesPerView: 4,
//               slidesPerGroup: 1,
//               spaceBetween: 20,
//             },
//           }}
//           className="top-reels-swiper"
//         >
//           {reels.map((reel) => (
//             <SwiperSlide key={reel.id}>
//               <div
//                 className="top-reel-card"
//                 onFocusCapture={stopSlider}
//               >
//                 <blockquote
//                   className="instagram-media"
//                   data-instgrm-permalink={reel.url}
//                   data-instgrm-version="14"
//                 />
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//       </div>
//     </section>
//   );
// }



"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./TopPostsReels.css";

const reels = [
  { id: 1, url: "https://www.instagram.com/reel/Dc_JmkMz9ll/" },
  { id: 2, url: "https://www.instagram.com/reel/Dej5hj2TvMH/" },
  { id: 3, url: "https://www.instagram.com/reel/Dd6cHbwTsPB/" },
  { id: 4, url: "https://www.instagram.com/reel/DgXkVcezlqa/" },
  { id: 5, url: "https://www.instagram.com/p/DbqLSH2z3Dy/" },
  { id: 6, url: "https://www.instagram.com/p/DbYJzt_z5zn/" },
];

export default function TopPostsReels() {
  const swiperRef = useRef(null);

  useEffect(() => {
    const scriptId = "instagram-embed-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");

      script.id = scriptId;
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;

      document.body.appendChild(script);

      script.onload = () => {
        window.instgrm?.Embeds?.process();
      };
    } else {
      window.instgrm?.Embeds?.process();
    }
  }, []);

  const stopSlider = () => {
    const swiper = swiperRef.current;

    if (swiper?.autoplay?.running) {
      swiper.autoplay.stop();
    }
  };

  return (
    <section className="top-reels-section">
      <div className="top-reels-container">

        <div className="top-reels-header">
          <h2 className="top-reels-title">
            Top Posts and Reels
          </h2>
        </div>

        <div className="top-reels-slider-wrapper">

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={4}
            slidesPerGroup={1}
            spaceBetween={20}
            loop={true}
            speed={800}
            grabCursor={true}
            allowTouchMove={true}
            simulateTouch={true}
            touchStartPreventDefault={false}
            preventInteractionOnTransition={false}
            navigation={{
              nextEl: ".top-reels-next",
              prevEl: ".top-reels-prev",
            }}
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
                <div
                  className="top-reel-card"
                  onFocusCapture={stopSlider}
                >
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={reel.url}
                    data-instgrm-version="14"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <button
            className="top-reels-nav top-reels-prev"
            aria-label="Previous slide"
          >
            &#10094;
          </button>

          <button
            className="top-reels-nav top-reels-next"
            aria-label="Next slide"
          >
            &#10095;
          </button>

        </div>
      </div>
    </section>
  );
}
