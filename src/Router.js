import React from "react";
import "./App.css";
import Layout from "./Container/Layout/Layout";
import { Route, Routes } from "react-router-dom";
// import { CATEGORY_PAGE, HOME_PAGE } from "./Container/Settings/Constant";
import Home from "./Container/Home/Home";
import SingleCategoryPage from "./Container/Pages/Category/SingleCategoryPage";

function AppRoutes() {
  return (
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
          path="category/:slug"
          element={
            <React.Suspense>
              <SingleCategoryPage />
            </React.Suspense>
          }
        />
      </Routes>
    </Layout>
  );
}

export default AppRoutes;
