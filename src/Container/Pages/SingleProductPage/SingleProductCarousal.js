import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const SingleProductCarousal = ({ carousalData }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="sticky top-[170px]">
      <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper2"
      >
        {carousalData.map((el, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={el.img} alt="" />
            </SwiperSlide>
          );
        })}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper mt-3"
      >
        {carousalData.map((el, i) => {
          return (
            <SwiperSlide key={i}>
              <img alt="" src={el.img} className="w-60 h-36 rounded" />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default SingleProductCarousal;
