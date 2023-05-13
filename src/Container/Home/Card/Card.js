import React from "react";
import { Link } from "react-router-dom";
// import { CATEGORY_PAGE } from "../../Settings/Constant";

const Card = ({ data, ImageClassName }) => {
  return (
    <Link to={`category/${3}`} className="">
      <img src={data.img} alt="Not Avialable" className={`rounded-2xl ${ImageClassName} transition-transform duration-700 transform-gpu hover:scale-105`} />
      <figcaption className="font-bold text-center pt-1 text-xs md:text-md lg:text-md xl:text-md">{data.name === null ? "" : data.name}</figcaption>
    </Link>
  );
};

export default Card;
