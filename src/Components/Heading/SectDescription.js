import React from "react";

const SectDescription = ({ SectDescription }) => {
  return (
    <div className="flex justify-center">
      <p className="text-md md:text-2xl lg:text-2xl xl:text-2xl text-center font-[400] mb-5 w-full md:w-1/2 lg:w-1/2 xl:w-1/2 capitalize py-3">
        {SectDescription}
      </p>
    </div>
  );
};

export default SectDescription;
