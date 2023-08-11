import React from "react";

const Heading = ({ Heading, spanHeading }) => {
  return (
    <p className="text-xl md:text-2xl text-center text-gray-800 tracking-wider">
      {Heading}{" "}
      <span className="text-xl md:text-2xl font-extrabold text-gray-800">
        {spanHeading}
      </span>
    </p>
  );
};

export default Heading;
