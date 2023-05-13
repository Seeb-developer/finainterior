import React from "react";
import { Link } from "react-router-dom";

const NavbarTop = () => {
  return (
    <nav>
      {/* <div className="bg-black p-2 flex justify-center md:justify-end lg:justify-end xl:justify-end px-10">
        <div className="flex gap-3 md:gap-8 lg:gap-10 xl:gap-10 text-white list-none text-sm font-semibold">
          <Link to="">+91 00000 00000</Link>
          <div>|</div>
          <Link to="">Track Order</Link>
          <div>|</div>
          <Link to="">Help Center</Link>
        </div>
      </div> */}
      <div>
        <div className="flex justify-center py-3">
          <Link to="" className="navName text-3xl font-bold uppercase">
          arrange free
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavbarTop;