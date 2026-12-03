"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import "./DNPlayBookSlider.css";
import Image from "next/image";
import Link from "next/link";

const DNPlayBookSlider = ({ slidesData }) => {

    return (
        <div className="container">

                  <section className="creative-brochure">
                    <div className="container creative-brochure-div">
                        <h2 className="dn-playbook-slider-heading">Keep Exploring the DN Playbooks</h2>

                      <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        loop={true}
                        pagination={{
                          clickable: true,
                        }}
                        speed={1000}
                        autoplay={{
                delay: 3500, 
                disableOnInteraction: false,
              }}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"

                         breakpoints={{
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  }}
                      >
                        <SwiperSlide>
                          <Link href={slidesData[0].linkhref}  className="parent-page-blocks-col-link">
                        <div className='parent-page-blocks-col-div'>
                            <img src={slidesData[0].img} className='img-fluid parent-page-blocks-col-img'></img>
                            <h2 className='parent-page-blocks-col-head'>{slidesData[0].name}</h2>
                        </div>
                        </Link>
                        </SwiperSlide>


                       <SwiperSlide>
                          <Link href={slidesData[1].linkhref}  className="parent-page-blocks-col-link">
                        <div className='parent-page-blocks-col-div'>
                            <img src={slidesData[1].img} className='img-fluid parent-page-blocks-col-img'></img>
                            <h2 className='parent-page-blocks-col-head'>{slidesData[1].name}</h2>
                        </div>
                        </Link>
                        </SwiperSlide>


                       <SwiperSlide>
                          <Link href={slidesData[2].linkhref}  className="parent-page-blocks-col-link">
                        <div className='parent-page-blocks-col-div'>
                            <img src={slidesData[2].img}  className='img-fluid parent-page-blocks-col-img'></img>
                            <h2 className='parent-page-blocks-col-head'>{slidesData[2].name} </h2>
                        </div>
                        </Link>
                        </SwiperSlide>


                        <SwiperSlide>
                          <Link href={slidesData[3].linkhref}  className="parent-page-blocks-col-link">
                        <div className='parent-page-blocks-col-div'>
                            <img src={slidesData[3].img}  className='img-fluid parent-page-blocks-col-img'></img>
                            <h2 className='parent-page-blocks-col-head'>{slidesData[3].name} </h2>
                        </div>
                        </Link>
                        </SwiperSlide>
            
                  </Swiper>
                    </div>
                  </section>
        </div>
    );
}

export default DNPlayBookSlider;
