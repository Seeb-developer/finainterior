import React from "react";
import { AiFillStar, AiOutlineHeart } from "react-icons/ai";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { Divider } from "antd";
import SingleProductCarousal from "./SingleProductCarousal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import MobileCarousal from "../../../Components/Carousal/MobileCarousal";
// import { useParams } from "react-router-dom";

const carousalData = [
  { img: "/1.png" },
  { img: "/c1.jpg" },
  { img: "/2.png" },
  { img: "/c2.jpg" },
  { img: "/8.png" },
  { img: "/5.png" },
];

const FinishOption = [
  {
    id: 1,
    img: "/images/bed/bed1.png",
    name: "Honey Finish",
    price: "49, 999",
  },
  {
    id: 2,
    img: "/images/bed/bed2.png",
    name: "Walnut Finish",
    price: "88, 539",
  },
  {
    id: 3,
    img: "/images/bed/bed3.png",
    name: "Orange Finish",
    price: "74, 999",
  },
];
const Size = [
  {
    id: 10,
    name: "King Size",
    price: "49, 999",
  },
  {
    id: 4,
    name: "Queen Size",
    price: "88, 539",
  },
  {
    id: 5,
    name: "Single",
    price: "74, 999",
  },
];
const Storage = [
  {
    id: 6,
    name: "With Storage",
    price: "49, 999",
  },
  {
    id: 7,
    name: "Without Storage",
    price: "88, 539",
  },
  {
    id: 8,
    name: "Box Storage",
    price: "74, 999",
  },
  {
    id: 9,
    name: "Hydraulic Storage",
    price: "74, 999",
  },
];

const images = [
  "/1.png",
  "/2.png",
  "/3.png",
  "/8.png",
  "/5.png",
  "/c1.jpg",
  "/c2.jpg",
];

const SingleProductPage = ({ location }) => {
  // const { slug } = useParams();

  return (
    <div className="p-1 md:p-10 lg:p-10 xl:p-10 mx-0 md:mx-10 lg:mx-10 xl:mx-10 flex justify-center gap-8">
      <div className="w-[50%] hidden md:block lg:block xl:block">
        <SingleProductCarousal carousalData={carousalData} />
        <div className="mt-5 flex gap-4 flex-wrap">
          {images.map((el, i) => {
            return (
              <img
                src={el}
                alt=""
                key={i}
                className="w-32 h-28 object-cover rounded-md"
              />
            );
          })}
        </div>
      </div>
      <div>
        <MobileCarousal carousalData={carousalData} />
      </div>
      <div className="flex flex-col gap-3 w-full md:w-1/3 lg:w-1/3 xl:w-1/3 p-3 md:p-0 lg:p-0 xl:p-0">
        <div>
          <h1 className="text-xl font-bold font-serif">
            Walken Sheesham Wood Bed with Full Drawer Storage
          </h1>
          <p className="text-sm text-gray-700">(King Size, Walnut Finish)</p>
        </div>
        <div className="flex items-center gap-2 md:gap-4 lg:gap-4 xl:gap-4">
          <p className="text-xs bg-black rounded-full">
            <span className=" flex items-center gap-0.5 p-0.5 px-2 text-white">
              4.9{" "}
              <AiFillStar
                size={12}
                // color={"#ffd700"}
                className="mt-0.5 text-white"
              />
            </span>
          </p>
          <p className="text-sm">1472 Ratings & 909 Reviews</p>
          <div className="flex gap-2 items-center cursor-pointer">
            <AiOutlineHeart size={20} />
            Add To Wishlist
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <h1 className="text-xl font-semibold">Rs 43, 898/-</h1>
          <strike className="text-lg">Rs 43, 898/-</strike>
          <p className="text-md font-semibold text-green-500">39 % OFF</p>
        </div>
        <div className="flex flex-col gap-2 mt-5">
          <h1 className="text-xl font-bold font-serif">Special Offers</h1>
          <div className="flex flex-col gap-2">
            <p className="flex">
              <BsArrowRightCircleFill className="mt-1" />
              <span className="font-semibold text-sm ml-2">
                Summer Sale -{" "}
                <span className="text-gray-700">
                  Apply Coupon SUMMER23 & Get Upto 20% Off (price inclusive of
                  discount) T&C
                </span>
              </span>
            </p>
            <p className="flex">
              <BsArrowRightCircleFill className="mt-1" />
              <span className="font-semibold text-sm ml-2">
                Store Discount -{" "}
                <span className="text-gray-700">
                  {" "}
                  Get upto 10% off on orders placed at your nearest experience
                  stores T&C
                </span>
              </span>
            </p>
            <p className="flex">
              <BsArrowRightCircleFill className="mt-1" />
              <span className="font-semibold text-sm ml-2">
                No Cost EMI -{" "}
                <span className="text-gray-700">
                  Starting from Rs 3,921 on ICICI, Axis, Kotak, HDFC, SBI
                </span>
              </span>
            </p>
          </div>
          <Divider />
        </div>
        <div>
          <h1 className="text-xl font-bold font-serif">Finish Option</h1>
          <div className="flex flex-wrap gap-5 mt-3">
            {FinishOption.map((el, i) => {
              return (
                <li className="list-none" key={i}>
                  <input
                    type="radio"
                    id={el.id}
                    name="hosting"
                    defaultValue="el.id"
                    className="hidden peer"
                    defaultChecked={""}
                    required
                    // onChange={(e) => setVariationId(e.target.value)}
                  />
                  <label
                    htmlFor={el.id}
                    className="inline-flex justify-between items-center p-2 w-full text-gray-700 bg-white border border-gray-200 cursor-pointer  dark:peer-checked:text-[#16b216] peer-checked:border-[#000] peer-checked:text-[#000] hover:text-gray-600 hover:bg-gray-100"
                    // onClick={() => handleGetByVariation(el.id)}
                  >
                    <div className="flex flex-col gap-2">
                      <img src={el.img} alt="" className="w-40" />
                      <p className="text-sm text-center flex flex-col">
                        {el.name}
                        <span className="text-xs">Rs {el.price}/-</span>
                      </p>
                    </div>
                  </label>
                </li>
              );
            })}
          </div>
        </div>
        <div className="mt-8">
          <h1 className="text-xl font-bold font-serif">Size</h1>
          <div className="flex flex-wrap gap-5 mt-3">
            {Size.map((el, i) => {
              return (
                <li className="list-none" key={i}>
                  <input
                    type="radio"
                    id={el.id}
                    name="hosting"
                    defaultValue="el.id"
                    className="hidden peer"
                    defaultChecked={""}
                    required
                    // onChange={(e) => setVariationId(e.target.value)}
                  />
                  <label
                    htmlFor={el.id}
                    className="inline-flex justify-between items-center w-full text-gray-700 bg-white border border-gray-200 cursor-pointer  dark:peer-checked:text-[#16b216] peer-checked:border-[#000] peer-checked:text-[#000] hover:text-gray-600 hover:border-black"
                    // onClick={() => handleGetByVariation(el.id)}
                  >
                    <div>
                      <div className="bg-gray-300 px-2.5 p-1 border border-gray-200">
                        <p className="text-sm font-semibold px-1">{el.name}</p>
                      </div>
                      <p className="text-sm text-center p-1">Rs {el.price}/-</p>
                    </div>
                  </label>
                </li>
              );
            })}
          </div>
        </div>
        <div className="mt-8">
          <h1 className="text-xl font-bold font-serif">Storage</h1>
          <div className="flex flex-wrap gap-5 mt-3">
            {Storage.map((el, i) => {
              return (
                <li className="list-none" key={i}>
                  <input
                    type="radio"
                    id={el.id}
                    name="hosting"
                    defaultValue="el.id"
                    className="hidden peer"
                    defaultChecked={""}
                    required
                    // onChange={(e) => setVariationId(e.target.value)}
                  />
                  <label
                    htmlFor={el.id}
                    className="inline-flex justify-between items-center w-full text-gray-700 bg-white border border-gray-200 cursor-pointer  dark:peer-checked:text-[#16b216] peer-checked:border-[#000] peer-checked:text-[#000] hover:text-gray-600 hover:border-black"
                    // onClick={() => handleGetByVariation(el.id)}
                  >
                    <div>
                      <div className="bg-gray-300 px-2.5 p-1 border border-gray-200">
                        <p className="text-sm font-semibold px-1">{el.name}</p>
                      </div>
                      <p className="text-sm text-center p-1">Rs {el.price}/-</p>
                    </div>
                  </label>
                </li>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
