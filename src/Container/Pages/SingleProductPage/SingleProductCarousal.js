import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SingleProductCarousal = ({ carousalData }) => {
  return (
      <Swiper
        navigation={true}
        loop={true}
        modules={[Navigation]}
        className="mySwiper"
        height={700}
      >
        {carousalData.map((el, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={el.img} alt="" className="object-cover" />
            </SwiperSlide>
          );
        })}
      </Swiper>
  );
};

export default SingleProductCarousal;
