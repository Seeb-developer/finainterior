import React from "react";
import "./App.css";
import Layout from "./Container/Layout/Layout";
import { Route, Routes } from "react-router-dom";
import { HOME_PAGE } from "./Container/Settings/Constant";
import Home from "./Container/Home/Home";

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route
          path={HOME_PAGE}
          element={
            <React.Suspense>
              <Home />
            </React.Suspense>
          }
        />
      </Routes>
    </Layout>
  );
}

export default AppRoutes;
