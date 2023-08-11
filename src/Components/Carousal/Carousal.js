import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Skeleton } from "antd";
import { GiSofa } from "react-icons/gi";
import { Pagination } from "swiper/modules";

const Carousal = ({ SubCategoryBanners, SwiperClassName, SkeletonLoad }) => {
  const skeletonArray = Array.from({ length: 1 }, (_, index) => index);
  return (
    <div className={`${SwiperClassName} w-full`}>
      <Swiper
        pagination={true}
        loop={true}
        modules={[Pagination]}
        className="mySwiper"
        height={400}
      >
        {SkeletonLoad ? (
          <div className="mt-5">
            {skeletonArray.map((index) => (
              <div key={index}>
                <Skeleton.Node
                  active={true}
                  style={{ height: "50vh", width: "100vw" }}
                >
                  <GiSofa style={{ fontSize: 300, color: "#bfbfbf" }} />
                </Skeleton.Node>
              </div>
            ))}
          </div>
        ) : (
          SubCategoryBanners.map((el, i) => {
            if (el.device === "1") {
              return (
                <SwiperSlide key={i}>
                  <div>
                    <div className="relative w-full h-[262px] sm:w-full sm:h-[293px] md:w-full md:h-[500px] mobile-listintg-card">
                      <img
                        src={
                          process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.path
                        }
                        alt="Image is not available"
                        className="max-w-full max-h-[262px] sm:max-w-full sm:max-h-[293px] md:max-w-full md:max-h-[500px] hover:scale-100 ease-in-out duration-500 hover:overflow-hidden object-cover absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%]"
                      />
                    </div>
                  </div>
                  {/* <img
                src={process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.path}
                alt="" 
                className="object-cover"
              /> */}
                </SwiperSlide>
              );
            } else {
              return null;
            }
          })
        )}
      </Swiper>
    </div>
  );
};

export default Carousal;
