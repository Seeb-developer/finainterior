import React, { useRef } from "react";
import Heading from "../../../Components/Heading/Heading";
import SectDescription from "../../../Components/Heading/SectDescription";
import { useState } from "react";
import { useEffect } from "react";
import Heart from "react-heart";
import { AiFillStar } from "react-icons/ai";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Skeleton } from "antd";
import { GiSofa } from "react-icons/gi";

const RecentlyVisited2 = ({ SkeletonLoad, skeletonForBestDealArray }) => {
  const RecentlyVisitedRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    });

    if (RecentlyVisitedRef.current) {
      observer.observe(RecentlyVisitedRef.current);
    }

    return () => {
      if (RecentlyVisitedRef.current) {
        observer.unobserve(RecentlyVisitedRef.current);
      }
    };
  }, []);
  const [data, setData] = useState([]);

  const getRecentVisitedProduct = async () => {
    var myHeaders = new Headers();
    myHeaders.append("token", localStorage.getItem("token"));
    myHeaders.append("Cookie", "ci_session=mnvbss2rsj2t4l0n5bt0ak23huch6719");

    var requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };

    fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL + "customer/getRecentView",
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        setData(result.data);
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    getRecentVisitedProduct();
  }, []);

  const swiperConfig = {
    slidesPerView: getSlidesPerView(),
    // Other Swiper configuration options
  };

  // Calculate the number of slides to display based on viewport width
  function getSlidesPerView() {
    const viewportWidth = window.innerWidth;
    if (viewportWidth >= 390) {
      return 1.1;
    } else if (viewportWidth >= 581) {
      return 1.6;
    }
    // if (viewportWidth >= 768) {
    //   // iPad view or larger
    //   return 5.2;
    // } else if (viewportWidth <= 768) {
    //   // Other views
    //   return 1.1;
    // }
  }

  return (
    <>
      <div className="my-5 md:my-5 lg:my-10 xl:my-10" ref={RecentlyVisitedRef}>
        {isIntersecting && (
          <>
            <Heading spanHeading={`Recently Visited`} />
            <SectDescription SectDescription="Big savings, stylish spaces: explore 'Top Bargains' for your dream home interiors." />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-1 md:gap-x-4 gap-y-1 md:gap-y-4">
              {SkeletonLoad ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-y-5 mt-5 scale-110">
                  {skeletonForBestDealArray.map((index) => (
                    <div key={index}>
                      <Skeleton.Node
                        active={true}
                        style={{ height: 298, width: 298 }}
                      >
                        <GiSofa style={{ fontSize: 100, color: "#bfbfbf" }} />
                      </Skeleton.Node>
                      <Skeleton active={true} className="mt-2" />
                    </div>
                  ))}
                </div>
              ) : (
                data &&
                data.map((el, i) => {
                  return (
                    <div
                      className="relative shadow-sm flex justify-center"
                      key={i}
                    >
                      <div>
                        <Link
                          to={`/single-product/${el.id}`}
                          className="relative w-[262px] h-[262px] sm:w-[293px] sm:h-[293px] md:w-[298px] md:h-[298px] bg-white rounded-xl"
                        >
                          <img
                            src={
                              process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
                              el.image
                            }
                            alt="Pic Not Found"
                            className="w-[262px] h-[262px] sm:w-[293px] sm:h-[293px] md:w-[298px] md:h-[298px] rounded-xl object-contain"
                          />
                        </Link>
                        <div className="px-0.5 py-1.5 md:px-1 lg:px-1 xl:px-1 flex flex-col gap-1 bg-white">
                          <div className="flex justify-between mx-1">
                            <Link
                              to={`/single-product/${el.id}`}
                              className="font-[700] whitespace-nowrap overflow-hidden overflow-ellipsis break-normal text-[13px] w-2/3 capitalize tracking-wider mt-0.5"
                            >
                              {el.name}
                            </Link>
                            <div className="flex gap-2 items-center">
                              <span className="flex items-center gap-0.5 p-0.5 text-sm text-gray-800 font-bold text-[12px]">
                                <AiFillStar
                                  size={16}
                                  className="text-green-600"
                                />
                                {el.rating}
                              </span>
                            </div>
                          </div>
                          <div className="mx-1">
                            <p className="text-gray-700 text-xs md:text-sm lg:text-sm xl:text-xs font-bold text-start tracking-wide">
                              By {el.brand_name}
                            </p>
                          </div>
                          <div className="hidden md:block lg:block xl:block">
                            <div className="flex gap-2 items-center justify-between mx-1">
                              <div className="flex gap-2 items-center">
                                <p className="font-semibold text-xs tracking-wide">
                                  Rs {parseInt(el.discounted_price)}/-
                                </p>
                                {parseInt(el.discounted_percent) === 0 ? (
                                  false
                                ) : (
                                  <strike className="text-gray-700 text-xs">
                                    {parseInt(el.actual_price)}/-
                                  </strike>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="block md:hidden lg:hidden xl:hidden mb-0">
                            <div className="flex justify-between px-0.5">
                              <div className="flex gap-1 items-center text-xs">
                                <p className="text-xs font-semibold tracking-wide">
                                  Rs {parseInt(el.discounted_price)}/-
                                </p>
                                {parseInt(el.discounted_percent) === 0 ? (
                                  false
                                ) : (
                                  <strike className="text-gray-700 text-xs">
                                    {parseInt(el.actual_price)}/-
                                  </strike>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        {parseInt(el.discounted_percent) === 0 ? (
                          false
                        ) : (
                          <div className="absolute top-[4.5px] bg-white rounded-br-lg">
                            <div className="p-1 px-1.5 flex items-center">
                              <img
                                src="/percent.png"
                                alt=""
                                className="w-[12px]"
                              />
                              <p className="text-green-500 font-bold text-xs">
                                {parseInt(el.discounted_percent)}% Off
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default RecentlyVisited2;
