import React from "react";
import Heading from "../../../Components/Heading/Heading";
// import SectDescription from "../../../Components/Heading/SectDescription";
import Card from "../Card/Card";
import { Skeleton } from "antd";
import { GiSofa } from "react-icons/gi";
import { ImCheckboxChecked } from "react-icons/im";
import { Link } from "react-router-dom";
import { SwiperSlide } from "swiper/react";
import { Swiper } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";

const CategoryCards = ({
  className,
  data,
  skeletonArray,
  SkeletonLoad,
  SelectedSubCategoryData,
  setSelectedSubCategoryData,
}) => {
  return (
    <div className="flex justify-center items-center gap-10 my-5">
      {SkeletonLoad ? (
        <div className={`${className}`}>
          {skeletonArray.map((index) => (
            <div key={index} className="flex justify-center relative">
              <Skeleton.Avatar
                active={true}
                style={{ height: 160, width: 160 }}
                shape={"circle"}
              />
              <GiSofa
                className="absolute top-9"
                style={{ fontSize: 100, color: "#bfbfbf" }}
              />
            </div>
          ))}
        </div>
      ) : (
        <Swiper
          // slidesPerView={3}
          // spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className="mySwiper"
          breakpoints={{
            350: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1804: {
              slidesPerView: data.length <= 8 ? data.length : 8,
              spaceBetween: 30,
            },
          }}
        >
          {data.map((el, i) => (
            <SwiperSlide key={i}>
              <div className="flex flex-col justify-center">
                <Link target="_blank" to={`/category/${el.slug}`} className="">
                  <div className="flex flex-col justify-center">
                    <button
                      onClick={() => setSelectedSubCategoryData(el.slug)}
                      className={`${
                        SelectedSubCategoryData === el.slug
                          ? "border border-[#027100] rounded-full bg-[#027100] transition-transform duration-700"
                          : ""
                      } relative flex justify-center`}
                    >
                      <img
                        src={
                          process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.image
                        }
                        alt="Not Available"
                        className={`rounded-[100%] transition-transform duration-700  w-[160px] h-[160px]`}
                      />
                    </button>
                    <figcaption className="font-bold text-center pt-1 text-xs md:text-md lg:text-md xl:text-md">
                      {el.title === null ? "" : el.title}
                    </figcaption>
                  </div>
                  <div
                    className={`absolute top-2 right-4 ${
                      SelectedSubCategoryData === el.slug ? "block" : "hidden"
                    }`}
                  >
                    <ImCheckboxChecked
                      size={24}
                      className="bg-[#027100] text-[#ffe342] rounded-md border border-[#027100]"
                    />
                  </div>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default CategoryCards;
