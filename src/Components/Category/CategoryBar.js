import React, { useState } from "react";
import { Link } from "react-router-dom";
// import { Dropdown, Space } from "antd";
// import { DownOutlined, SmileOutlined } from "@ant-design/icons";
// import { Link } from "react-router-dom";

const CategoryBar = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMenuEnter = (index) => {
    setActiveMenu(index);
  };

  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  const menuItems = [
    "Living",
    "Bedroom",
    "Dining & Kitchen",
    "Storage",
    "Study & Office",
    "Kids Room",
    "Mattresses",
    "Decor",
    "Lamp & Lighting",
    "Furnishing",
    "Outdoor",
    "Sale",
  ];

  return (
    <>
      <div className="flex flex-wrap justify-center gap-8">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="relative group"
            onMouseEnter={() => handleMenuEnter(index)}
            onMouseLeave={handleMenuLeave}
          >
            <button className="px-4 py-2 text-gray-800 font-semibold text-sm hover:border-black hover:border-b-2">{item}</button>
            {activeMenu === index && (
              <div className="absolute transition-all duration-300 left-0 mt-0 py-2 bg-black border border-white shadow-lg rounded">
                {/* Render submenu items here */}
                {/* Example submenu items */}
                <Link
                  className="block px-4 py-2 text-white hover:bg-white hover:text-black"
                  to="/"
                >
                  Submenu Option 1
                </Link>
                <Link
                  className="block px-4 py-2 text-white hover:bg-white hover:text-black"
                  to="/"
                >
                  Submenu Option 2
                </Link>
                <Link
                  className="block px-4 py-2 text-white hover:bg-white hover:text-black"
                  to="/"
                >
                  Submenu Option 3
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default CategoryBar;
