import React from "react";
import Carousal from "./Carousal";
import MobileCarousal from "./MobileCarousal";

const carousalData = [
  {
    img: "1.png",
  },
  {
    img: "2.png",
  },
  {
    img: "8.png",
  },
];

const LandingCarousal = () => {
  return (
    <div>
      <div className="hidden md:block lg:block xl:block">
        <Carousal carousalData={carousalData} />
      </div>
      <div className="block md:hidden lg:hidden xl:hidden">
        <MobileCarousal carousalData={carousalData} />
      </div>
    </div>
  );
};

export default LandingCarousal;
