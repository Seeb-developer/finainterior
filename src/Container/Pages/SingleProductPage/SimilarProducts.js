import React, { useEffect, useRef, useState } from "react";
import Container from "../../Container";
import Heading from "../../../Components/Heading/Heading";
// import ProductCard from "../../../Components/Product/ProductCard";
// import Divider from "../../Components/Divider/Divider";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { SwiperSlide, Swiper } from "swiper/react";
import { Link } from "react-router-dom";
import { Divider } from "antd";
import Heart from "react-heart";
import { AiFillStar } from "react-icons/ai";

const CardData = [
  {
    img: "/images/topSelling/001.png",
    name: "Elegent Office Sofa",
    price: "50000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/002.png",
    name: "3 Seater Leather Sofa",
    price: "90000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/003.png",
    name: "Gray Modular Sofa",
    price: "69000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/004.png",
    name: "2 seater Fabric Sofa",
    price: "65000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/005.png",
    name: "Off-White Fabric Sofa",
    price: "84000",
    slug: "sffdsdf3435345&567",
  },
  {
    img: "/images/topSelling/006.png",
    name: "Elegent Leather Sofa",
    price: "78000",
    slug: "sffdsdf3435345&567",
  },
];

const TopSellingCard = ({ slug }) => {
  const similarProductsRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const swiperConfig = {
    slidesPerView: getSlidesPerView(),
    spaceBetween: getSpaceBetween(),
    // Other Swiper configuration options
  };

  // Calculate the number of slides to display based on viewport width
  function getSlidesPerView() {
    const viewportWidth = window.innerWidth;

    if (viewportWidth >= 768) {
      // iPad view or larger
      return 6.9;
    } else if (viewportWidth <= 468) {
      // Other views
      return 2;
    }
  }

  function getSpaceBetween() {
    const viewportWidth = window.innerWidth;

    if (viewportWidth >= 768) {
      // iPad view or larger
      return 20;
    } else if (viewportWidth <= 768) {
      // Other views
      return 5;
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    });

    if (similarProductsRef.current) {
      observer.observe(similarProductsRef.current);
    }

    return () => {
      if (similarProductsRef.current) {
        observer.unobserve(similarProductsRef.current);
      }
    };
  }, []);

  const [similarProductData, setSimilarProductData] = useState([]);

  const getSimilarProducts = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      customer_id: 54,
    });

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        `product/getProductByHomeAppliancesId/chairs`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        console.log(result);
        if (result.status === 200) {
          setSimilarProductData(result.data);
        }
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    getSimilarProducts();
  }, []);

  return (
    <Container className="mt-5">
      {/* <Divider /> */}
      <h1 className="text-xl md:text-2xl font-bold text-center py-3">
        Similar Products
      </h1>
      {/* <hr /> */}
      <div
        className="mx-0 md:mx-10 lg:mx-10 xl:mx-20 error-message"
        ref={similarProductsRef}
      >
        {isIntersecting && (
          <Swiper
            // slidesPerView={6.5}
            {...swiperConfig}
            // spaceBetween={30}
            freeMode={true}
            pagination={{
              clickable: true,
            }}
            modules={[FreeMode, Pagination, Navigation]}
            className="mySwiper h-auto"
          >
            {similarProductData.slice(0, 10).map((el, i) => {
              return (
                <SwiperSlide key={i} className="my-8">
                  <div
                    to={`/single-product/${el.id}`}
                    className="bg-white relative flex flex-col p-1 m-0 cursor-pointer shadow-none md:shadow-none lg:shadow-xl xl:shadow-xl transition-all ease-in-out duration-500 rounded-[16px] border-t"
                    style={{
                      borderBottomRightRadius: 10,
                      borderBottomLeftRadius: 10,
                    }}
                    key={i}
                  >
                    <Link to={`/single-product/${el.id}`}>
                      <img
                        src={process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.image}
                        alt="Pic Not Found"
                        className="w-[177px] h-[262px] sm:w-[194px] sm:h-[293px] md:w-[200px] md:h-[298px] lg:w-[200px] lg:h-[298px] xl:w-[200px] xl:h-[298px] hover:scale-100 ease-in-out duration-500 hover:overflow-hidden border-2 border-white rounded-[16px] shadow-md object-cover"
                        style={{
                          borderTopRightRadius: 10,
                          borderTopLeftRadius: 10,
                        }}
                      />
                    </Link>
                    <div className="px-0.5 py-1 md:px-1 lg:px-1 xl:px-1 flex flex-col gap-1 w-[177px] sm:w-[194px] md:w-[200px] lg:w-[200px] xl:w-[200px]">
                      <div className="flex justify-between mx-1">
                        <Link
                          to={`/single-product/${el.id}`}
                          className="font-[700] whitespace-nowrap overflow-hidden overflow-ellipsis break-normal text-[13px] w-2/3 capitalize tracking-wider mt-0.5"
                        >
                          {el.name}
                        </Link>
                        <div
                          style={{ display: "flex", justifyContent: "center" }}
                          className="mt-0.5"
                        >
                          <Heart
                            isActive={el.is_wishlist === 1 ? true : false}
                            onClick={
                              () => el.is_wishlist === 1
                              // ? handleDeleteWishlist(el)
                              // : handleHeartClick(el.id)
                            }
                            animationScale={1.25}
                            style={{ width: 20 }}
                          />
                        </div>
                      </div>

                      <div className="mx-1">
                        <p className="text-gray-700 text-xs md:text-sm lg:text-sm xl:text-xs font-bold text-start tracking-wide">
                          By {el.brand_name}
                        </p>
                        {/* <div className="w-[85%]">
                    <p className="text-gray-700 text-xs md:text-sm lg:text-sm xl:text-xs whitespace-nowrap overflow-hidden overflow-ellipsis">
                      {el.properties}
                    </p>
                  </div> */}
                      </div>
                      <div className="hidden md:block lg:block xl:block">
                        <div className="flex gap-2 items-center justify-between mx-1">
                          <div className="flex gap-2 items-center">
                            <p className="font-semibold text-xs tracking-wide">
                              Rs {parseInt(el.discounted_price)}/-
                            </p>
                            <strike className="text-xs text-gray-700 tracking-wide">
                              Rs {parseInt(el.actual_price)}/-
                            </strike>
                          </div>
                          <div className="">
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
                        </div>
                      </div>
                      <div className="block md:hidden lg:hidden xl:hidden mb-0">
                        <div className="flex justify-between px-0.5">
                          <div className="flex gap-1 items-center text-xs">
                            <p className="text-xs font-semibold">
                              Rs {parseInt(el.discounted_price)}/-
                            </p>
                            <strike className="text-gray-700 text-xs">
                              {parseInt(el.actual_price)}/-
                            </strike>
                          </div>
                          <div className="flex gap-2 items-center">
                            <div className="flex gap-2 items-center bg-white bg-opacity-70 backdrop-filter backdrop-blur-md rounded">
                              <span className="flex items-center gap-0.5 p-0.5 px-1 text-sm text-green-600">
                              {el.rating}
                                <AiFillStar
                                  size={16}
                                  className="mt-0.5 text-green-600"
                                />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-[4.5px] bg-white rounded-br-lg">
                      <div className="p-1 px-1.5 flex items-center">
                        <img src="/percent.png" alt="" className="w-[12px]" />
                        <p className="text-black font-bold text-xs">
                          {parseInt(el.discounted_percent)}% Off
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </div>
    </Container>
  );
};

export default TopSellingCard;
