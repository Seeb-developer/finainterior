import React from "react";
import "./App.css";
import Layout from "./Container/Layout/Layout";
import { Route, Routes } from "react-router-dom";
// import { CATEGORY_PAGE, HOME_PAGE } from "./Container/Settings/Constant";
import Home from "./Container/Home/Home";
import SingleCategoryPage from "./Container/Pages/Category/SingleCategoryPage";
import SingleProductPage from "./Container/Pages/SingleProductPage/SingleProductPage";
import ProductListing from "./Container/Pages/Products/ProductListing";
// import { Alert, Button } from "antd";

function AppRoutes() {
  return (
    <>
      {/* <Alert message="Success Tips"  showIcon closable /> */}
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
        </Routes>
      </Layout>
    </>
  );
}

export default AppRoutes;
