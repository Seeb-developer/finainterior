import React from "react";
import NavbarTop from "./Navbar/NavbarTop";
import CategoryBar from "../../Components/Category/CategoryBar";
import Navbar from "./Navbar/Navbar";
import MobileFooter from "./Footer/MobileFooter";

const Layout = ({ children }) => {
  return (
    <div>
      <NavbarTop />
      <Navbar />
      <div className="hidden md:hidden lg:block xl:block">
      <CategoryBar />
      </div>
      {children}
      {/* <div className="sticky bottom-0"> */}
      <MobileFooter />
      {/* </div> */}
    </div>
  );
};

export default Layout;
