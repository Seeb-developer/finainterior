import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper";

const Carousal = ({ carousalData }) => {
  return (
    <div className="flex md:flex lg:flex xl:flex gap-3 px-3 md:px-20 lg:px-20 xl:px-10">
      <div className="w-full md:w-1/2 lg:w-1/2 xl:w-1/2">
        <Swiper
          pagination={{
            dynamicBullets: true,
          }}
          modules={[Pagination]}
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
    </div>
  );
};

export default Carousal;
