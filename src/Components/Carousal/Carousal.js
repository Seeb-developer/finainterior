import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import GIF from "../GIF/GIF";
import CarousalCard from "../../Container/Home/Card/CarousalCard";

const GIFData = { img: "c2.jpg", label: "Sofas" };
const CarousalCardData = { img: "c1.jpg", label: "Double Bed" };

const Carousal = ({ carousalData }) => {
  return (
    <div className="flex gap-3 px-3 md:px-20 lg:px-20 xl:px-10">
      <div className="w-1/2">
        <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
          {carousalData.map((el, i) => {
            return (
              <SwiperSlide key={i}>
                <img src={el.img} alt="" />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
      <div className="w-1/2 flex flex-col gap-2">
        <CarousalCard CarousalCardData={CarousalCardData} />
        <GIF GIFData={GIFData} />
      </div>
    </div>
  );
};

export default Carousal;
