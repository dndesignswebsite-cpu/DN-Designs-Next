
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./OurSocialMediaMaketingServices.css"

const CustomSwiper = () => {
  return (
    <section className="custom-swiper-section">
      <div className="container">

        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={25}
          loop={true}
          speed={600}

          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

        //   pagination={{
        //     clickable: true,
        //   }}

        //   navigation={true}

          breakpoints={{
            576: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
          className="custom-swiper"
        >

          <SwiperSlide>
            <div className="custom-swiper-card">
              <div className="bussiness-we-brand-section-col-div-black">
                <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesevenimage.png" className="img-fluid foodandbevaragesevenimage"
                alt="	Food and beverage brand illustration"></img>
                 <h2 className="bussiness-we-brand-section-col-div-number-black">01</h2>
                 <div className="bussiness-we-brand-section-col-div-bottom-black">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-black">Branding to Social, Under One Roof</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-black">
                    One cohesive brand experience across every touchpoint.
                  </p>
                 </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="custom-swiper-card">
                 <div className="bussiness-we-brand-section-col-div-black-white">
                 <div className="bussiness-we-brand-section-col-div-bottom-white">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-white">Platform-Led Thinking</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-white">
                    Content shaped around how & where audiences discover your brand.
                  </p>
                 </div>
                  <h2 className="bussiness-we-brand-section-col-div-number-white">02</h2>
                  <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesoddimage.png" className="img-fluid foodandbevaragesoddimage"
                  alt="Food and beverage brand growth illustration"></img>
              </div>
            </div>
          </SwiperSlide>

           <SwiperSlide>
            <div className="custom-swiper-card">
              <div className="bussiness-we-brand-section-col-div-black">
                <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesevenimage.png" className="img-fluid foodandbevaragesevenimage"
                alt="	Food and beverage brand illustration"></img>
                 <h2 className="bussiness-we-brand-section-col-div-number-black">03</h2>
                 <div className="bussiness-we-brand-section-col-div-bottom-black">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-black">Organic Meets Paid</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-black">
                    Combining creative content with targeted campaigns.
                  </p>
                 </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="custom-swiper-card">
                 <div className="bussiness-we-brand-section-col-div-black-white">
                 <div className="bussiness-we-brand-section-col-div-bottom-white">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-white">Flexible Engagements </h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-white">
                    Monthly social media management or launch-based plans.
                  </p>
                 </div>
                  <h2 className="bussiness-we-brand-section-col-div-number-white">04</h2>
                  <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesoddimage.png" className="img-fluid foodandbevaragesoddimage"
                  alt="Food and beverage brand growth illustration"></img>
              </div>
            </div>
          </SwiperSlide>

           {/* <SwiperSlide>
            <div className="custom-swiper-card">
              <div className="bussiness-we-brand-section-col-div-black">
                <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesevenimage.png" className="img-fluid foodandbevaragesevenimage"
                alt="	Food and beverage brand illustration"></img>
                 <h2 className="bussiness-we-brand-section-col-div-number-black">01</h2>
                 <div className="bussiness-we-brand-section-col-div-bottom-black">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-black">Food & Beverage Startups</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-black">
                    Launch your new brand into the market with confidence. As a startup food & beverage branding agency, we build your brand from scratch. From brand strategy, naming, and positioning to visual identity and packaging designs, we craft a powerful brand that earns both attention and revenue. 
                  </p>
                 </div>
              </div>
            </div>
          </SwiperSlide> */}

          {/* <SwiperSlide>
            <div className="custom-swiper-card">
                 <div className="bussiness-we-brand-section-col-div-black-white">
                 <div className="bussiness-we-brand-section-col-div-bottom-white">
                  <h3 className="bussiness-we-brand-section-col-div-bottom-head-white">Established Businesses Ready to Rebrand</h3>
                  <p className="bussiness-we-brand-section-col-div-bottom-para-white">
                    Give your brand a new identity so it stays relevant as times change. Introduce new SKUs and expand into new markets with clarity and conviction. We redesign your identity, packaging, and communication while ensuring the recognition you’ve built over the years stays intact.
                  </p>
                 </div>
                  <h2 className="bussiness-we-brand-section-col-div-number-white">02</h2>
                  <img src="https://dndesigns.co.in/uploads/pages/foodandbevaragesoddimage.png" className="img-fluid foodandbevaragesoddimage"
                  alt="Food and beverage brand growth illustration"></img>
              </div>
            </div>
          </SwiperSlide> */}

        </Swiper>

      </div>
    </section>
  );
};

export default CustomSwiper;
