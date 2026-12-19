
"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "./TopPostsReels.css";

// ======================================
// INSTAGRAM POSTS DATA
// ======================================

const instagramPosts = [
  {
    id: 1,
    username: "doodhsoda.in",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/dodh-soda-social-media-bottle-opeig-video.mp4",
        poster: "/instagram/post-poster-1.jpg",
      },
    ],
  },
  {
    id: 2,
    username: "doodhsoda.in",
      profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
     profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      { type: "image", src: "https://dndesigns.co.in/uploads/pages/doodh-soda-social-media-post-uno-banana.jpg" },
      // { type: "image", src: "https://dndesigns.co.in/uploads/pages/01_brand-positioning.webp" },
      // { type: "image", src: "https://dndesigns.co.in/uploads/pages/04_packaging-design.webp" },
    ],
  },
  {
    id: 3,
    username: "doodhsoda.in",
      profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
     profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/doodh-soda-video-breakups-are-temporary.mp4",
        poster: "/instagram/post-poster-2.jpg",
      },
    ],
  },
  {
    id: 4,
    username: "doodhsoda.in",
    profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
     profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      { type: "image", src: "https://dndesigns.co.in/uploads/pages/doodh-sooda-painting-on-wall.jpg" },
      // { type: "image", src: "/instagram/post-image-5.jpg" },
    ],
  },
  {
    id: 5,
    username: "doodhsoda.in",
      profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/doodh-soda-reel-videofresh-fizzzy-creamyy (2).mp4",
      },
    ],
  },

{
    id: 6,
    username: "doodhsoda.in",
      profileImage: "https://dndesigns.co.in/uploads/misc/doodh-soda-logo_06758987-5e2a-4dc8-a082-ccb28b18046d-250x250.jpeg",
    audio: "Original audio",
    profileLink: "https://www.instagram.com/doodhsoda.in",
    instagramLink: "https://www.instagram.com/doodhsoda.in/reels/",
    media: [
      {
        type: "video",
        src: "https://dndesigns.co.in/uploads/videos/same-bachcha-doodh-soda-changes-mind.mp4",
      },
    ],
  },
];

// ======================================
// POST MEDIA COMPONENT
// ======================================

const PostMedia = ({ media, username }) => {
  const renderMedia = (item, index) => (
    <div className="instagram-media-item" key={index}>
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
        className="top-posts-media-swiper"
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

const TopPostsReels = () => {
  const swiperRef = useRef(null);
  const [activePost, setActivePost] = useState(0);

  // Navigate to clicked post
  const handlePaginationClick = (index) => {
    if (swiperRef.current && !swiperRef.current.destroyed) {
      swiperRef.current.slideToLoop(index, 900);
      setActivePost(index);
    }
  };

  return (
    <section className="container top-posts-section">

      {/* MAIN SWIPER */}

      <Swiper
        className="top-posts-swiper"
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
            slidesPerView: 4,
            slidesPerGroup: 1,
            spaceBetween: 20,
          },
        }}
        initialSlide={0}
        grabCursor={true}
        watchOverflow={true}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setActivePost(swiper.realIndex);
        }}
        onSlideChange={(swiper) => {
          setActivePost(swiper.realIndex);
        }}
      >
        {instagramPosts.map((post) => (
          <SwiperSlide key={post.id}>
            <div className="instagram-post-card">

              {/* HEADER */}

              <div className="instagram-post-header">
                <div className="instagram-profile">
                  <img
                    src={post.profileImage}
                    alt={post.username}
                    className="instagram-profile-image"
                  />

                  <div className="instagram-profile-info">
                    <h4>{post.username}</h4>
                    {/* <span>{post.audio}</span> */}
                  </div>
                </div>

                <a
                  href={post.profileLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="instagram-profile-btn"
                >
                  View profile
                </a>
              </div>

              {/* MEDIA */}

              <div className="instagram-post-media">
                <PostMedia
                  media={post.media}
                  username={post.username}
                />
              </div>

              {/* INSTAGRAM LINK */}

              <a
                href={post.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-more-link"
              >
                View more on Instagram
              </a>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CUSTOM MAIN PAGINATION */}

      <div className="top-posts-pagination">
        {instagramPosts.map((post, index) => (
          <button
            key={post.id}
            type="button"
            className={`top-posts-pagination-dot ${
              activePost === index ? "active" : ""
            }`}
            onClick={() => handlePaginationClick(index)}
            aria-label={`Go to Instagram post ${index + 1}`}
            aria-current={activePost === index ? "true" : undefined}
          />
        ))}
      </div>

    </section>
  );
};

export default TopPostsReels;
