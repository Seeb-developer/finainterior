import React from "react";

const Button = ({ btnText, onClick }) => {
  return (
    <button className="bg-black text-white font-semibold p-2 px-5 rounded-full" onClick={onClick}>
      {btnText}
    </button>
  );
};

export default Button;
