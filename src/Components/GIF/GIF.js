import React from "react";

const GIF = ({ GIFData }) => {
  return (
    <div
      className="h-1/2 w-full hidden md:block lg:block xl:block"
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
