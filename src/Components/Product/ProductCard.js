import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ CardData, ImageClassName, ComponentClassName }) => {
  return (
    <div className={`${ComponentClassName}`}>
      {CardData.map((el, i) => {
        return (
          <Link to={`product/${el.name}`} className="flex flex-col" key={i}>
            <img
              src={el.img}
              alt="Not Avialable"
              className={`rounded-2xl ${ImageClassName} transition-transform duration-700 transform-gpu hover:scale-105`}
            />
            <figcaption className="font-bold text-center pt-1 text-xs md:text-md lg:text-md xl:text-md">
              {el.name}
            </figcaption>
            <figcaption className="font-bold text-center pt-1 text-xs md:text-md lg:text-md xl:text-md">
              ${el.price}/-
            </figcaption>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductCard;
