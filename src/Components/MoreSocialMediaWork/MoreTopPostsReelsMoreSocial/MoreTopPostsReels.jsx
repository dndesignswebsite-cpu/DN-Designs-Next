
"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "./MoreTopPostsReels.css";


// ======================================
// POST MEDIA COMPONENT
// ======================================

const MorePostMedia = ({ media, username }) => {

  const renderMedia = (item, index) => (
    <div className="more-instagram-media-item" key={index}>

      {item.type === "video" ? (
        <video
          src={item.src}
          poster={item.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img
          src={item.src}
          alt={`${username} post ${index + 1}`}
        />
      )}

    </div>
  );

  if (media.length > 1) {
    return (
      <Swiper
        className="more-posts-media-swiper"
        modules={[Pagination]}
        slidesPerView={1}
        nested={true}
        touchStartPreventDefault={false}
        pagination={{ clickable: true }}
      >

        {media.map((item, index) => (
          <SwiperSlide key={index}>
            {renderMedia(item, index)}
          </SwiperSlide>
        ))}

      </Swiper>
    );
  }

  return renderMedia(media[0], 0);
};


// ======================================
// MAIN COMPONENT
// ======================================

const MoreTopPostsReels = ({ reels = [] }) => {

  const swiperRef = useRef(null);

  return (

    <section className="more-top-posts-section">

      {/* MAIN SWIPER */}

      <Swiper
        className="more-top-posts-swiper"

        modules={[Autoplay]}

        slidesPerView={1}
        slidesPerGroup={1}

        loop={true}
        speed={900}

        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
          waitForTransition: true,
        }}

        breakpoints={{
          0: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 15,
          },

          768: {
            slidesPerView: 2,
            slidesPerGroup: 1,
            spaceBetween: 20,
          },

          1024: {
            slidesPerView: 3,
            slidesPerGroup: 1,
            spaceBetween: 20,
          },
        }}

        initialSlide={0}
        grabCursor={true}
        watchOverflow={true}

        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}

      >

        {reels.map((post) => (

          <SwiperSlide key={post.id}>

            <div className="more-instagram-post-card">

              {/* HEADER */}

              <div className="more-instagram-post-header">

                <div className="more-instagram-profile">

                  <img
                    src={post.profileImage}
                    alt={post.username}
                    className="more-instagram-profile-image"
                  />

                  <div className="more-instagram-profile-info">

                    <h4>{post.username}</h4>

                    {/* <span>{post.audio}</span> */}

                  </div>

                </div>

                <a
                  href={post.profileLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="more-instagram-profile-btn"
                >
                  View profile
                </a>

              </div>


              {/* MEDIA */}

              <div className="more-instagram-post-media">

                {post.media?.length > 0 && (

                  <MorePostMedia
                    media={post.media}
                    username={post.username}
                  />

                )}

              </div>


              {/* INSTAGRAM LINK */}

              <a
                href={post.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="more-instagram-more-link"
              >
                View more on Instagram
              </a>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>


      {/* PREVIOUS BUTTON */}

      {reels.length > 1 && (

        <button
          type="button"
          className="more-posts-nav more-posts-prev"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous slide"
        >
          &#10094;
        </button>

      )}


      {/* NEXT BUTTON */}

      {reels.length > 1 && (

        <button
          type="button"
          className="more-posts-nav more-posts-next"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next slide"
        >
          &#10095;
        </button>

      )}

    </section>

  );

};

export default MoreTopPostsReels;
