import React from "react";

const Button = ({ btnText, onClick, type, className }) => {
  return (
    <button
      className={`bg-black text-white font-semibold p-2 px-5 rounded-full ${className}`}
      type={type}
      onClick={onClick}
    >
      {btnText}
    </button>
  );
};

export default Button;
