
// "use client";

// import { useEffect, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay, Navigation } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";

// import "./MoreTopPostsReels.css";

// export default function MoreTopPostsReels({ reels = [] }) {
//   const swiperRef = useRef(null);
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);

//   useEffect(() => {
//     const scriptId = "instagram-embed-script";

//     const processEmbeds = () => {
//       window.instgrm?.Embeds?.process();
//     };

//     if (!document.getElementById(scriptId)) {
//       const script = document.createElement("script");

//       script.id = scriptId;
//       script.src = "https://www.instagram.com/embed.js";
//       script.async = true;
//       script.onload = processEmbeds;

//       document.body.appendChild(script);
//     } else {
//       processEmbeds();
//     }
//   }, [reels]);

//   const stopSlider = () => {
//     const swiper = swiperRef.current;

//     if (swiper?.autoplay?.running) {
//       swiper.autoplay.stop();
//     }
//   };

//   const initializeNavigation = (swiper) => {
//     swiperRef.current = swiper;

//     swiper.params.navigation.prevEl = prevRef.current;
//     swiper.params.navigation.nextEl = nextRef.current;

//     swiper.navigation.destroy();
//     swiper.navigation.init();
//     swiper.navigation.update();
//   };

//   if (!reels.length) return null;

//   return (
//     <section className="more-top-reels-section">
//       <div className="more-top-reels-container">

//         <div className="more-top-reels-slider-wrap">

          
//           <button
//             ref={prevRef}
//             type="button"
//             className="more-top-reels-arrow more-top-reels-prev"
//             aria-label="Previous slide"
//           >
//             <svg
//               viewBox="0 0 24 24"
//               width="28"
//               height="28"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M15 18l-6-6 6-6" />
//             </svg>
//           </button>

//           <Swiper
//             modules={[Autoplay, Navigation]}
//             onSwiper={initializeNavigation}
//             slidesPerView={3}
//             slidesPerGroup={1}
//             spaceBetween={20}
//             loop={reels.length > 3}
//             speed={800}
//             grabCursor={true}
//             allowTouchMove={true}
//             simulateTouch={true}
//             touchStartPreventDefault={false}
//             autoplay={{
//               delay: 3000,
//               disableOnInteraction: false,
//               pauseOnMouseEnter: true,
//             }}
            
//             breakpoints={{
//               0: {
//                 slidesPerView: 1,
//                 slidesPerGroup: 1,
//                 spaceBetween: 14,
//               },
//               600: {
//                 slidesPerView: 2,
//                 slidesPerGroup: 1,
//                 spaceBetween: 18,
//               },
//               1024: {
//                 slidesPerView: 3,
//                 slidesPerGroup: 1,
//                 spaceBetween: 20,
//               },
//             }}
//             className="more-top-reels-swiper"
//           >
//             {reels.map((reel, index) => (
//               <SwiperSlide key={reel.id ?? index}>
//                 <div
//                   className="more-top-reel-card"
//                   onFocusCapture={stopSlider}
//                 >
//                   <blockquote
//                     className="instagram-media"
//                     data-instgrm-permalink={reel.url}
//                     data-instgrm-version="14"
//                   />
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>

       
//           <button
//             ref={nextRef}
//             type="button"
//             className="more-top-reels-arrow more-top-reels-next"
//             aria-label="Next slide"
//           >
//             <svg
//               viewBox="0 0 24 24"
//               width="28"
//               height="28"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M9 18l6-6-6-6" />
//             </svg>
//           </button>

//         </div>

//       </div>
//     </section>
//   );
// }




"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "./MoreTopPostsReels.css";

export default function MoreTopPostsReels({ reels = [] }) {
  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const scriptId = "instagram-embed-script";

    const processEmbeds = () => {
      window.instgrm?.Embeds?.process();
    };

    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = processEmbeds;

      document.body.appendChild(script);
    } else if (window.instgrm?.Embeds) {
      processEmbeds();
    } else {
      script.addEventListener("load", processEmbeds, {
        once: true,
      });
    }

    return () => {
      script?.removeEventListener("load", processEmbeds);
    };
  }, [reels]);

  const stopSlider = () => {
    if (swiperRef.current?.autoplay?.running) {
      swiperRef.current.autoplay.stop();
    }
  };

  if (!reels.length) return null;

  return (
    <section className="more-top-reels-section">
      <div className="more-top-reels-container">

        <div className="more-top-reels-slider-wrap">

          {/* Previous Button */}
          <button
            ref={prevRef}
            type="button"
            className="more-top-reels-arrow more-top-reels-prev"
            aria-label="Previous slide"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <Swiper
            modules={[Autoplay, Navigation]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={3}
            slidesPerGroup={1}
            spaceBetween={20}
            loop={reels.length > 3}
            speed={800}
            grabCursor={true}
            allowTouchMove={true}
            simulateTouch={true}
            touchStartPreventDefault={false}

            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}

            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 14,
              },
              600: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}

            className="more-top-reels-swiper"
          >

            {reels.map((reel, index) => (
              <SwiperSlide key={reel.id ?? index}>
                <div
                  className="more-top-reel-card"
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

          {/* Next Button */}
          <button
            ref={nextRef}
            type="button"
            className="more-top-reels-arrow more-top-reels-next"
            aria-label="Next slide"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
}

