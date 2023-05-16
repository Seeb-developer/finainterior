import React, { useEffect } from "react";
// import { useParams } from "react-router-dom";
import CategoryPageCarousal from "../../../Components/Carousal/CategoryPageCarousal";
import SingleCategoryPageCard from "../../Home/Card/SingleCategoryPageCard";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopSellingCard from "../../../Components/Product/TopSellingCard";
import { Link } from "react-router-dom";
// import { Breadcrumb } from "antd";
// import Container from "../../Container";
// import { Link } from "react-router-dom";

const SingleCategoryPage = ({ location }) => {
  // const { slug } = useParams();

  // const { userData } = location.state;

  const CategoryCardName = [
    "Wooden Sofa",
    "Fabric Sofa",
    "L Shaped Sofa",
    "Chesterfield Sofa",
    "Modular Sofa",
    "2 Seater Sofa",
    "3 Seater Sofa",
    "Sofa Cum Bed",
    "Office Sofa",
    "Chaise Lounges",
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <CategoryPageCarousal />
      <div className="hidden md:block lg:block xl:block">
        <SingleCategoryPageCard CategoryCardName={CategoryCardName} />
      </div>
      <div className="block md:hidden lg:hidden xl:hidden p-3">
        <Swiper
          slidesPerView={2.5}
          spaceBetween={15}
          freeMode={true}
          //   pagination={{
          //     clickable: true,
          //   }}
          modules={[FreeMode, Pagination]}
          className="mySwiper"
        >
          {CategoryCardName.map((el, i) => {
            return (
              <SwiperSlide
                style={{ width: 100 }}
                key={i}
                className="border-black border rounded-lg"
              >
                <Link
                  to="/product-list/:slug"
                  className="p-2 text-sm font-bold text-center ml- cursor-pointer"
                >
                  {el}
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
      <TopSellingCard BreadcrumbTitle="Sofa Set" />
    </div>
  );
};

export default SingleCategoryPage;
