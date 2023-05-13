import React from "react";
import Carousal from "./Carousal";
import MobileCarousal from "./MobileCarousal";
import GIF from "../GIF/GIF";

const GIFData = { img: "/c2.jpg", label: "Sofas" };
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

const CategoryPageCarousal = () => {
  return (
    <div>
      <div className="hidden md:block lg:block xl:block mt-5">
        <div className="flex gap-3 px-3 md:px-20 lg:px-20 xl:px-10">
          <Carousal carousalData={carousalData} SwiperClassName="w-2/3" />
          <div className="w-1/2">
            <GIF GIFData={GIFData} GIFclassName="h-full" />
          </div>
        </div>
      </div>
      <div className="block md:hidden lg:hidden xl:hidden">
        <MobileCarousal carousalData={carousalData} />
      </div>
    </div>
  );
};

export default CategoryPageCarousal;
