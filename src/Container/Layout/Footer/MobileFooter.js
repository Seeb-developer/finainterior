import { Modal } from "antd";
import React, { useState } from "react";
import { FaHeart, FaShoppingBag, FaShoppingCart, FaUser } from "react-icons/fa";
import { GoPrimitiveDot } from "react-icons/go";
import { Link } from "react-router-dom";
import Login from "../../Pages/Auth/Login";
import Register from "../../Pages/Auth/Register";

const MobileFooter = () => {
  const [loginModal, setLoginModal] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  const handleRegister = () => {
    setShowLogin(false);
  };

  const handleLogin = () => {
    setShowLogin(true);
  };

  return (
    <div>
      <div className="flex flex-col h-full justify-between align-middle bg-black rounded cursor-pointer overflow-y-scroll flex-grow scrollbar-hide w-full"></div>
      <div className="lg:hidden md:hidden bg-black fixed z-30 bottom-0 flex items-center justify-between w-full h-16 px-5 sm:px-10">
        <div
          aria-label="Bar"
          className="flex items-center justify-center flex-shrink-0 h-auto relative focus:outline-none"
        >
          <FaShoppingCart className="text-white w-6 h-6 drop-shadow-xl" />
        </div>
        <Link to="/">
          <p className="text-xl text-white" rel="noreferrer" aria-label="Home">
            {" "}
            <FaHeart className="text-white" />
          </p>
        </Link>
        <button
          onClick={() => setLoginModal(true)}
          className="bg-black rounded-full p-2"
        >
          <FaUser className="text-white" size={20} />
        </button>

        <Link to="">
          <FaShoppingBag className="text-white font-bold" size={30} />
          <div className="absolute top-2 right-2 md:right-[3%] sm:right-[4%]">
            <GoPrimitiveDot className="text-white font-bold" size={30} />
            <p className="text-black absolute top-[6.9px] right-[12.9px] text-xs">
              1
            </p>
          </div>
        </Link>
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

export default MobileFooter;
