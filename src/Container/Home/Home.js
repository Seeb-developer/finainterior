import React from "react";
import TopPick from "./TopPick/TopPick";
import NewLaunches from "./NewLaunches/NewLaunches";
import LandingCarousal from "../../Components/Carousal/LandingCarousal";
import SwipeCategoryCard from "../../Components/Category/SwipeCategoryCard";
import Divider from "../../Components/Divider/Divider";

const Home = () => {
  return (
    <div className="mt-5">
      <LandingCarousal />
      <SwipeCategoryCard />
      {/* <Divider /> */}
      <TopPick className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3 cursor-pointer" />
      <Divider />
      <NewLaunches className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3 cursor-pointer" />
    </div>
  );
};

export default Home;
