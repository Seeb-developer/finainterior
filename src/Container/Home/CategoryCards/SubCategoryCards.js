import React from "react";
import Heading from "../../../Components/Heading/Heading";
// import SectDescription from "../../../Components/Heading/SectDescription";
import Card from "../Card/Card";
import { Skeleton } from "antd";
import { GiSofa } from "react-icons/gi";
import { Link } from "react-router-dom";

const CategoryCards = ({
  className,
  data,
  skeletonArray,
  SkeletonLoad,
  linkTo,
}) => {
  return (
    <div className="flex justify-center items-center gap-10 my-5">
      <div className={`${className}`}>
        {SkeletonLoad ? (
          <>
            {skeletonArray.map((index) => (
              <div key={index} className="flex justify-center relative">
                <Skeleton.Avatar
                  active={true}
                  style={{ height: 160, width: 160 }}
                  shape={"circle"}
                />
                <GiSofa
                  className="absolute top-9"
                  style={{ fontSize: 100, color: "#bfbfbf" }}
                />
              </div>
            ))}
          </>
        ) : (
          data.slice(0, 8).map((el, i) => {
            return (
              <div key={i} className="flex justify-center">
                <Link to={`/category/${el.slug}`} className="">
                  <img
                    src={process.env.REACT_APP_HAPS_MEDIA_BASE_URL + el.image}
                    alt="Not Avialable"
                    className={`rounded-[100%] transition-transform duration-700 hover:scale-95 w-[160px] h-[160px]`}
                  />
                  <figcaption className="font-bold text-center pt-1 text-xs md:text-md lg:text-md xl:text-md">
                    {el.title === null ? "" : el.title}
                  </figcaption>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CategoryCards;
