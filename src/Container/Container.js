import React from "react";

const Container = ({ children, className }) => {
  return (
    <div className={`p-3 md:p-5 lg:p-5 xl:p-5 ${className}`}>{children}</div>
  );
};

export default Container;
