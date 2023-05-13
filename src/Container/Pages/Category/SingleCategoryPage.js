import React, { useEffect } from "react";
// import { useParams } from "react-router-dom";
import CategoryPageCarousal from "../../../Components/Carousal/CategoryPageCarousal";
import SingleCategoryPageCard from "../../Home/Card/SingleCategoryPageCard";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopSellingCard from "../../../Components/Product/TopSellingCard";
import { Breadcrumb } from "antd";
import Container from "../../Container";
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
      <Container className="mx-20">
        <Breadcrumb
          items={[
            {
              title: "Home",
            },
            {
              title: "Sofa Set",
            },
          ]}
        />
      </Container>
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
                className="border-black border md:border-2 lg:border-2 xl:border-2 rounded-lg"
              >
                <p className="p-1 md:p-2 lg:p-2 xl:p-2 text-sm md:text-md lg:text-md xl:text-md font-bold text-center">
                  {el}
                </p>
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
