import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const Carousal = ({ carousalData, SwiperClassName }) => {
  return (
    <div className={`${SwiperClassName}`}>
      <Swiper
        navigation={true}
        loop={true}
        effect={"fade"}
        modules={[Navigation, EffectFade]}
        className="mySwiper"
      >
        {carousalData.map((el, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={el.img} alt="" />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Carousal;
