import React from "react";
import NavbarTop from "./Navbar/NavbarTop";
import CategoryBar from "../../Components/Category/CategoryBar";
import Footer from "./Footer/Footer";

const Layout = () => {
  return (
    <div>
      <NavbarTop />
      <CategoryBar />
      <Footer />
    </div>
  );
};

export default Layout;
