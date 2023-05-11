import React from "react";
import { FaShoppingCart, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import { BiSearch } from "react-icons/bi";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center mx-2 md:px-20 lg:px-[140px] xl:px-[140px] 2xl:px-[220px] py-4">
      {/* Search Bar */}
      <div className="w-full transition-all duration-200 ease-in-out lg:flex lg:max-w-[520px] xl:max-w-[750px] 2xl:max-w-[900px] md:mx-12 lg:mx-4 xl:mx-0">
        <div className="w-full flex flex-col justify-center flex-shrink-0 relative z-30">
          <div className="flex flex-col mx-auto w-full">
            <form className="relative border border-black pr-12  md:pr-14 bg-white overflow-hidden shadow-lg rounded-full w-full">
              <div className="flex items-center py-0.5">
                <div className="flex gap-2 items-center">
                <select
                  className="bg-white ml-1 text-gray-700 border-gray-200 text-sm rounded focus:ring-white focus:bg-white focus:border-black leading-tight"
                  // onChange={(e) => setCatID(e.target.value)}
                  // className="ml-1 px-1 border-r border-black cursor-pointer focus:border-none"
                >
                  <option value="Abdullah" className="rounded">Abdullah</option>
                  <option value="Sahil">Sahil</option>
                  <option value="Numaan">Numaan</option>
                  <option value="Umar">Umar</option>
                </select>
                <p className="text-3xl font-extralight mb-1">|</p>
                <input
                  type="search"
                  // onChange={(e) => setSearchText(e.target.value)}
                  className="form-input w-[240px] xl:w-[730px] appearance-none transition ease-in-out border text-input text-sm font-sans rounded-md min-h-10 h-10 duration-200 bg-white focus:ring-0 outline-none border-none focus:outline-none placeholder-gray-500 placeholder-opacity-75"
                  placeholder="Search for products..."
                />
                </div>
              </div>
              <button
                // onClick={handleSearch}
                aria-label="Search"
                type="submit"
                className="outline-none text-xl bg-black text-white absolute top-0 right-0 end-0 w-12 md:w-14 h-full flex items-center justify-center transition duration-200 ease-in-out hover:text-heading focus:outline-none"
              >
                <BiSearch />
              </button>
            </form>
          </div>
        </div>
      </div>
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
    </div>
  );
};

export default Navbar;
