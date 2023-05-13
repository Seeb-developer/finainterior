import React, { useState } from "react";
import { FaShoppingCart, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
// import { BiSearch } from "react-icons/bi";
import { Link } from "react-router-dom";
import { Dropdown, Modal } from "antd";
import Login from "../../Pages/Auth/Login";
import Register from "../../Pages/Auth/Register";

const items = [
  {
    key: "1",
    label: <Link to="">Economy</Link>,
  },
  {
    key: "2",
    label: <Link to="">Premium</Link>,
  },
  {
    key: "3",
    label: <Link to="">Delux</Link>,
  },
];

const Navbar = () => {
  const [loginModal, setLoginModal] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  const handleRegister = () => {
    setShowLogin(false);
  };

  const handleLogin = () => {
    setShowLogin(true);
  };
  return (
    <div className="flex justify-between items-center mx-2 md:px-20 lg:px-[100px] xl:px-[140px] 2xl:px-[278px] py-3">
      {/* Search Bar */}
      <div className="w-full transition-all duration-200 ease-in-out lg:flex lg:max-w-[520px] xl:max-w-[750px] 2xl:max-w-[900px] md:mx-12 lg:mx-4 xl:mx-0">
        <div className="w-full flex flex-col justify-center flex-shrink-0 relative z-30">
          <div className="flex flex-col mx-auto w-full">
            <form>
              <div className="flex">
                <Dropdown
                  menu={{
                    items,
                  }}
                  placement="bottom"
                  arrow
                >
                  <button
                    id="dropdown-button"
                    data-dropdown-toggle="dropdown"
                    className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-2 text-sm font-medium text-center text-white bg-black border border-gray-900 rounded-l-lg hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-gray-100"
                    type="button"
                  >
                    Categories
                    <svg
                      aria-hidden="true"
                      className="w-4 h-4 ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </Dropdown>
                <div className="relative w-full">
                  <input
                    type="search"
                    id="search-dropdown"
                    className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-white rounded-none border-l-gray-50 border-l-2 border border-gray-300 focus:outline-none focus:ring-black"
                    placeholder="Search Products..."
                    required
                  />
                  <button
                    type="submit"
                    className="absolute top-0 right-0 p-2.5 text-sm font-medium text-white bg-black rounded-r-lg border border-black hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-black"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <span className="sr-only">Search</span>
                  </button>
                </div>
              </div>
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
          <button
            onClick={() => setLoginModal(true)}
            className="bg-black rounded-full p-2"
          >
            <FaUser className="text-white" size={20} />
          </button>
        </div>
      </div>
      <Modal
        open={loginModal}
        onCancel={() => setLoginModal(false)}
        footer={null}
        maskStyle={
          {
            // backgroundColor: "rgba(255, 255, 255, 0.8)",
          }
        }
        wrapClassName="reservation_modal"
        closable={false}
        width={800}
      >
        <div className="parent-container">
          {showLogin ? (
            <Login onRegister={handleRegister} />
          ) : (
            <Register onLogin={handleLogin} />
          )}
        </div>
      </Modal>
    </div>
  );
};

export default Navbar;
