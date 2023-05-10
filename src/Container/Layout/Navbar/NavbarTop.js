import React from "react";
import { FaHeart, FaShoppingBag, FaShoppingCart, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const NavbarTop = () => {
  return (
    <nav className="flex justify-between flex-row-reverse items-center p-5">
      {/* <div className="bg-black p-2 flex justify-center md:justify-end lg:justify-end xl:justify-end px-10">
        <div className="flex gap-3 md:gap-8 lg:gap-10 xl:gap-10 text-white list-none text-sm font-semibold">
          <Link to="">+91 00000 00000</Link>
          <div>|</div>
          <Link to="">Track Order</Link>
          <div>|</div>
          <Link to="">Help Center</Link>
        </div>
      </div> */}
      <div className="hidden md:block lg:block xl:block">
        <div className="flex gap-5 ml-2">
          <Link className="bg-black rounded-full p-2">
            <FaShoppingCart className="text-white" size={20} />
          </Link>
          <Link className="bg-black rounded-full p-2">
            <FaHeart className="text-white" size={20} />
          </Link>
          <Link className="bg-black rounded-full p-2">
            <FaShoppingBag className="text-white" size={20} />
          </Link>
          <Link className="bg-black rounded-full p-2">
            <FaUser className="text-white" size={20} />
          </Link>
        </div>
      </div>
      <div>
        <div className="flex justify-start">
          <Link to="" className="navName text-3xl font-bold">
            arrange free
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavbarTop;
