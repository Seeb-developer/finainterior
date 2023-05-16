import React, { useEffect } from "react";
import ReactStars from "react-stars";
import { AiFillStar } from "react-icons/ai";
import { Link } from "react-router-dom";

const ProductListingCard = ({ CardData }) => {
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <div className="mx-0 md:mx-10 lg:mx-20 xl:mx-20 p-0 md:p-8 lg:p-10 xl:p-10 grid grid-cols-2 gap-1 md:gap-3 lg:gap-5 xl:gap-8 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
      {CardData.map((el, i) => {
        return (
          <Link
            to="/single-product/:slug"
            className="bg-white shadow-none md:shadow-md lg:shadow-md xl:shadow-md rounded-md flex flex-col p-1 cursor-pointer"
            key={i}
          >
            <div className="p-0 md:p-1 lg:p-1 xl:p-1">
              <img
                src={el.img}
                alt=""
                className="rounded h-40 md:h-auto lg:h-auto xl:h-auto object-cover"
              />
            </div>
            <div className="px-0 md:px-1 lg:px-1 xl:px-1 flex flex-col gap-0">
              <p className="font-semibold whitespace-nowrap overflow-hidden overflow-ellipsis text-sm md:text-md lg:text-md xl:text-md">
                Walken Sheesham Wood Bed with Full Drawer Storage (King Si)
              </p>
              <p className="text-gray-700 text-xs md:text-sm lg:text-sm xl:text-sm">
                By Haps Pro Interior
              </p>
              <div className="hidden md:block lg:block xl:block">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <ReactStars
                      count={5}
                      size={24}
                      color2={"#000"}
                      value={4}
                      edit={false}
                    />
                    <span className="text-xs mt-1">[619]</span>
                  </span>
                  <span className="flex gap-1 items-center">
                    <img src={el.img} alt="" className="rounded-full w-5 h-5" />
                    <img src={el.img} alt="" className="rounded-full w-5 h-5" />
                  </span>
                </div>
                <div className="border-b mx-5" />
                <div className="flex gap-4 items-center py-2 mx-1">
                  <p className="font-semibold text-md">Rs 43, 898/-</p>
                  <strike className="text-sm text-gray-700">
                    Rs 71, 999/-
                  </strike>
                  <p className="font-bold">39% off</p>
                </div>
              </div>
              <div className="block md:hidden lg:hidden xl:hidden mb-3">
                <p className="text-md font-semibold mt-1">Rs 31, 989/-</p>
                <div className="flex gap-1 items-center text-xs">
                  <strike className="text-gray-700">Rs 47, 999/-</strike>
                  <span className="text-green-500">33% off</span>
                </div>
                <div className="flex gap-2 items-center mt-2">
                  <p className="text-xs bg-gray-200 rounded">
                    <span className=" flex items-center gap-0.5 p-0.5 px-1">
                      4.5{" "}
                      <AiFillStar
                        size={12}
                        // color={"#ffd700"}
                        className="mt-0.5 text-orange-500"
                      />
                    </span>
                  </p>
                  <p className="text-xs">[256]</p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductListingCard;
