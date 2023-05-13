import React from "react";
// import Carousal from "./Carousal";
import MobileCarousal from "./MobileCarousal";
import CarousalCard from "../../Container/Home/Card/CarousalCard";
import GIF from "../GIF/GIF";

const GIFData = { img: "/c2.jpg", label: "Sofas" };
const CarousalCardData = { img: "/c1.jpg", label: "Double Bed" };

const carousalData = [
  {
    img: "/1.png",
  },
  {
    img: "/2.png",
  },
  {
    img: "/8.png",
  },
];

const LandingCarousal = () => {
  return (
    <div>
      <div className="hidden md:block lg:block xl:block">
        <div className=" px-3 md:px-20 lg:px-20 xl:px-10">
          {/* <Carousal carousalData={carousalData} SwiperClassName="w-1/2" /> */}
        <div className="w-full flex h-[500px] gap-2">
          <CarousalCard CarousalCardData={CarousalCardData} />
          <GIF GIFData={GIFData} GIFclassName="" />
        </div>
        </div>
      </div>
      <div className="block md:hidden lg:hidden xl:hidden">
        <MobileCarousal carousalData={carousalData} />
      </div>
    </div>
  );
};

export default LandingCarousal;
