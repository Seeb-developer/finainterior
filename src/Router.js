import React, { useEffect, useState } from "react";
import "./App.css";
import Layout from "./Container/Layout/Layout";
import { Route, Routes } from "react-router-dom";
import Home from "./Container/Home/Home";
import SingleCategoryPage from "./Container/Pages/Category/SingleCategoryPage";
import SingleProductPage from "./Container/Pages/SingleProductPage/SingleProductPage";
import ProductListing from "./Container/Pages/Products/ProductListing";
import Cart from "./Container/Pages/Cart/Cart";
import CheckOut from "./Container/Pages/CheckOut/CheckOut";
import Address from "./Container/Pages/CheckOut/Address";
import UpdateAddress from "./Container/Pages/CheckOut/UpdateAddress";
import Success from "./Container/Pages/CheckOut/Success";
import Dashboard from "./Container/Pages/Dashboard/Dashboard";
import Review from "./Container/Pages/Review/Review";
import AboutUs from "./Container/Pages/AboutUs";
import { UserContext } from "./Context/UserContext";
import UpdateProfile from "./Container/Pages/Dashboard/UpdateProfile";
import OrderHistory from "./Container/Pages/Dashboard/OrderHistory";
import PrivacyPolicy from "./Container/Pages/PrivacyPolicy";
import Search from "./Container/Pages/Search/Search";
import WishList from "./Container/Pages/Wishlist/WishList";
import ContactUs from "./Container/Pages/ContactUs";
import SubCategoryPage from "./Container/Pages/Category/SubCategoryPage";
import OrderDetail from "./Container/Pages/Dashboard/OrderDetail";
import { ConfigProvider } from "antd";
import Store from "./Container/Pages/Vendor/Store";
import { CartContext } from "./Context/CartContext";
import TrackOrder from "./Container/Home/TrackOrder";

function AppRoutes() {
  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("CID") ? true : false
  );

  const [cartCount, setCartCount] = useState("");
  const [wishlistCount, setWishlistCount] = useState("");

  const getCartCount = async () => {
    var myHeaders = new Headers();
    myHeaders.append("token", localStorage.getItem("token"));

    var requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };

    await fetch(
      process.env.REACT_APP_HAPS_MEDIA_BASE_URL +
        "general/getCartAndWhishlistCount",
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        // console.log(result);
        setCartCount(result.cart_count);
        setWishlistCount(result.wishlistCount);
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    getCartCount();
  }, [isLogin]);

  return (
    <>
      {/* <Alert message="Success Tips"  showIcon closable /> */}
      <UserContext.Provider value={{ isLogin, setIsLogin }}>
        <CartContext.Provider
          value={{ cartCount, setCartCount, wishlistCount, setWishlistCount }}
        >
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#027100",
              },
            }}
          >
            <Layout>
              <Routes>
                <Route
                  exact
                  path="/"
                  element={
                    <React.Suspense>
                      <Home />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/category/:slug"
                  element={
                    <React.Suspense>
                      <SingleCategoryPage />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/sub-category/:slug"
                  element={
                    <React.Suspense>
                      <SubCategoryPage />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/product-list/:slug"
                  element={
                    <React.Suspense>
                      <ProductListing />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/single-product/:slug"
                  element={
                    <React.Suspense>
                      <SingleProductPage />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/vendor-store/:slug"
                  element={
                    <React.Suspense>
                      <Store />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <React.Suspense>
                      <Cart />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <React.Suspense>
                      <CheckOut />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/address"
                  element={
                    <React.Suspense>
                      <Address />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/update-address"
                  element={
                    <React.Suspense>
                      <UpdateAddress />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/success"
                  element={
                    <React.Suspense>
                      <Success />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <React.Suspense>
                      <Dashboard />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/update-profile"
                  element={
                    <React.Suspense>
                      <UpdateProfile />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/recent-orders"
                  element={
                    <React.Suspense>
                      <OrderHistory />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/orders-detail/:slug"
                  element={
                    <React.Suspense>
                      <OrderDetail />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/review"
                  element={
                    <React.Suspense>
                      <Review />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/about-us"
                  element={
                    <React.Suspense>
                      <AboutUs />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/contact-us"
                  element={
                    <React.Suspense>
                      <ContactUs />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/track-your-order"
                  element={
                    <React.Suspense>
                      <TrackOrder />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/privacy-policy"
                  element={
                    <React.Suspense>
                      <PrivacyPolicy />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/wishlist"
                  element={
                    <React.Suspense>
                      <WishList />
                    </React.Suspense>
                  }
                />
                <Route
                  path="/search/:slug"
                  element={
                    <React.Suspense>
                      <Search />
                    </React.Suspense>
                  }
                />
              </Routes>
            </Layout>
          </ConfigProvider>
        </CartContext.Provider>
      </UserContext.Provider>
    </>
  );
}

export default AppRoutes;
