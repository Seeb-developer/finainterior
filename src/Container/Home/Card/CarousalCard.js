import React from "react";

const CarousalCard = ({ CarousalCardData }) => {
  return (
    <div
      className="h-full w-full hidden md:block lg:block xl:block"
      style={{
        backgroundImage: `url('${CarousalCardData.img}')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <p className="p-5 text-2xl font-bold text-white font-serif flex flex-col justify-end">
        {CarousalCardData.label}
      </p>
    </div>
  );
};

export default CarousalCard;
