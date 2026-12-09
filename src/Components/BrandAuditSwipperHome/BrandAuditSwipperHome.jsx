"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "./BrandAuditSwipperHome.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const BrandAuditSwipperHome = () => {
    return (
        <div>
            <section className="brand-audit-swipper-home-section">
                <div className="container">
                    <div className="brand-audit-swipper-home-section-header">
    <h2 className="brand-audit-swipper-home-section-head">
        DN Playbook
    </h2>

    <div className="brand-audit-swipper-home-section-navigation">
        <button className="brand-audit-prev"><FaArrowLeft /></button>
        <button className="brand-audit-next"> <FaArrowRight /></button>
    </div>
</div>
                    <Swiper
                        slidesPerView={2.5}
                        spaceBetween={30}
                        loop={true}
                        navigation={{
    prevEl: ".brand-audit-prev",
    nextEl: ".brand-audit-next",
}}
                        pagination={{
                            clickable: true,
                        }}
                        speed={1500}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        modules={[Autoplay, Navigation]}
                        className="brand-audit-swipper-home-section-mySwiper"
                        breakpoints={{
                            0: {
                                slidesPerView: 1.5,
                                spaceBetween: 15,
                            },
                            768: {
                                slidesPerView: 2.5,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 2.5,
                                spaceBetween: 30,
                            },
                        }}
                    >
                        <SwiperSlide>
                            <Link href="/dn-playbook/phool"  className="brand-audit-swipper-home-section-slide-link">
                            <div className="brand-audit-swipper-home-section-slide">
                                <img src="https://dndesigns.co.in/uploads/pages/phool-brand-audit-swipper-image.webp" className="img-fluid brand-audit-swipper-home-section-slide-img" alt="brand audit image"/>
                                <h3 className="brand-audit-swipper-home-section-slide-name">Phool Organic</h3>
                                <p className="brand-audit-swipper-home-section-slide-para">Digging into a brand that’s built on sustainability, purpose and product innovation. </p>
                            </div>
                            </Link>
                        </SwiperSlide>

                        <SwiperSlide>
                             <Link href="/dn-playbook/ugaoo"  className="brand-audit-swipper-home-section-slide-link">
                            <div className="brand-audit-swipper-home-section-slide">
                                <img src="https://dndesigns.co.in/uploads/pages/ugaoo-brand-audit-swipper-image.webp" className="img-fluid brand-audit-swipper-home-section-slide-img"
                                alt="brand audit image"/>
                                <h3 className="brand-audit-swipper-home-section-slide-name">Ugaoo</h3>
                                <p className="brand-audit-swipper-home-section-slide-para">Exploring how Ugaoo is creating a distinct space in the wider plant and gardening industry.</p>
                            </div>
                            </Link>
                        </SwiperSlide>

                        <SwiperSlide>
                             <Link href="/dn-playbook/gully-labs"  className="brand-audit-swipper-home-section-slide-link">
                            <div className="brand-audit-swipper-home-section-slide">
                                <img src="https://dndesigns.co.in/uploads/pages/gully-labs-brand-audit-swipper-image.webp" className="img-fluid brand-audit-swipper-home-section-slide-img"
                                alt="brand audit image"/>
                                <h3 className="brand-audit-swipper-home-section-slide-name">Gully Labs</h3>
                                <p className="brand-audit-swipper-home-section-slide-para">Exploring a handcrafted sneaker brand rooted in Indian street fashion and culture. </p>
                            </div>
                            </Link>
                        </SwiperSlide>

                        <SwiperSlide>
                             <Link href="/dn-playbook/snitch"  className="brand-audit-swipper-home-section-slide-link">
                            <div className="brand-audit-swipper-home-section-slide">
                                <img src="https://dndesigns.co.in/uploads/pages/snitch-brand-audit-swipper-image.webp" className="img-fluid brand-audit-swipper-home-section-slide-img"
                                alt="brand audit image"/>
                                <h3 className="brand-audit-swipper-home-section-slide-name">Snitch</h3>
                                <p className="brand-audit-swipper-home-section-slide-para">Unpacking the strategic thinking behind a strong digital-first menswear brand. </p>
                            </div>
                            </Link>
                        </SwiperSlide>


                         <SwiperSlide>
                             <Link href="/dn-playbook/superyou"  className="brand-audit-swipper-home-section-slide-link">
                            <div className="brand-audit-swipper-home-section-slide">
                                <img src="https://dndesigns.co.in/uploads/pages/superyou-brand-audit-swipper-image.webp" className="img-fluid brand-audit-swipper-home-section-slide-img"
                                alt="brand audit image"/>
                                <h3 className="brand-audit-swipper-home-section-slide-name">Super You </h3>
                                <p className="brand-audit-swipper-home-section-slide-para">Examining how the brand is bringing protein into the snacking conversation.</p>
                            </div>
                            </Link>
                        </SwiperSlide>

                    </Swiper>
                </div>
            </section>
        </div>
    );
};

export default BrandAuditSwipperHome;
