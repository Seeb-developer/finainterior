import React from "react";

const GIF = ({ GIFData, GIFclassName }) => {
  return (
    <div
      className={`w-full hidden md:block lg:block xl:block ${GIFclassName}`}
      style={{
        backgroundImage: `url('${GIFData.img}')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "bottom",
      }}
    >
      <p className="p-5 text-2xl font-bold text-white font-serif flex flex-col justify-end">
        {GIFData.label}
      </p>
    </div>
  );
};

export default GIF;
