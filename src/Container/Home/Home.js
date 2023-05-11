import React from "react";
import TopPick from "./TopPick/TopPick";
import NewLaunches from "./NewLaunches/NewLaunches";
import LandingCarousal from "../../Components/Carousal/LandingCarousal";

const Home = () => {
  return (
    <div>
      <LandingCarousal />
      <div className="border-b border-gray-700 mx-10 md:mx-20 lg:mx-28 xl:mx-40 mt-5 md:mt-8 lg:mt-10 xl:mt-10" />
      <TopPick className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3 cursor-pointer" />
      <div className="border-b border-gray-700 mx-10 md:mx-20 lg:mx-28 xl:mx-40 mt-5 md:mt-8 lg:mt-10 xl:mt-10" />
      <NewLaunches className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-3 cursor-pointer" />
    </div>
  );
};

export default Home;
