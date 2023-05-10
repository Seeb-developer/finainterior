import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
// import { Dropdown, Space } from "antd";
// import { DownOutlined, SmileOutlined } from "@ant-design/icons";
// import { Link } from "react-router-dom";
import {
  ControlledMenu,
  MenuItem,
  SubMenu,
  useHover,
  useMenuState,
} from "@szhsin/react-menu";
import "@szhsin/react-menu/dist/index.css";
import "@szhsin/react-menu/dist/transitions/slide.css";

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

  const ref = useRef(null);
  const [menuState, toggle] = useMenuState({ transition: true });
  const { anchorProps, hoverProps } = useHover(menuState.state, toggle);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-8">
        {/* {menuItems.map((item, index) => (
          <div
            key={index}
            className="relative group"
            onMouseEnter={() => handleMenuEnter(index)}
            onMouseLeave={handleMenuLeave}
          >
            <button className="px-4 py-2 text-gray-800 font-semibold text-sm hover:border-black hover:border-b-2">
              {item}
            </button>
            {activeMenu === index && (
              <div className="absolute transition-all duration-300 left-0 mt-0 py-2 bg-black border border-white shadow-lg rounded">
                <div className="flex gap-10">
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))} */}

        <div
          ref={ref}
          {...anchorProps}
          className="px-4 py-2 text-gray-800 font-semibold text-sm cursor-pointer"
        >
          Sofa
        </div>

        <ControlledMenu
          {...hoverProps}
          {...menuState}
          anchorRef={ref}
          onClose={() => toggle(false)}
          className="bg-black"
        >
          <SubMenu
            label="Wall Accents"
            className="block py-2 font-semibold text-xs text-black hover:text-black"
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Shelves
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Cabinets
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Mirrors
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Clock
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Photo Frames
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Mirror Frames
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Room Dividers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Key Holders
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Orgainizers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Dream Catchers
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Bathroom Accessories"
            className="block py-2 font-semibold text-xs text-black hover:text-black"
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Mirrors
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Mats
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Towels
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Home Garden"
            className="block py-2 font-semibold text-xs text-black hover:text-black"
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Planters
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Plant Stands
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Vases/Pots
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Watering Cans
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Artificial Followers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Artificial Grass
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Fountain
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Dog House
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Spritual"
            className="block py-2 font-semibold text-xs text-black hover:text-black "
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Home Temples
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Pooja Shelves
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Religious Idol
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Pooja Chowki
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Pooja Essentials
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Door Hangings
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Wall Art"
            className="block py-2 font-semibold text-xs text-black hover:text-black "
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Ethnic Art
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Papers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Metal Wall Art
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wooden Wall Art
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Painting
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wooden Jharokha
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Plates
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Tiles
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Panel
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Masks
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Frames
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Clocks
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Murals
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Faux Animal Busts
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Showpiece"
            className="block py-2 font-semibold text-xs text-black hover:text-black "
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Vases
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Table Clock
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Sand Clock
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Table Photo Frames
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Figurines
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Miniatures
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Vintage Decor
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Decorative Plates
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Candle Stands
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Candles
            </MenuItem>
          </SubMenu>
          <SubMenu
            label="Tableware"
            className="block py-2 font-semibold text-xs text-black hover:text-black "
          >
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Photo Frames
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wallpapers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Mirrors
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Height Charts
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Arts
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Bedside Lamps
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Lights
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Wall Organizers
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Coffee Mugs
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Sand Clocks
            </MenuItem>
            <MenuItem className="block px-4 py-2 font-semibold text-xs text-black hover:text-black">
              Water Bottels
            </MenuItem>
          </SubMenu>
        </ControlledMenu>
      </div>
    </>
  );
};

export default CategoryBar;
