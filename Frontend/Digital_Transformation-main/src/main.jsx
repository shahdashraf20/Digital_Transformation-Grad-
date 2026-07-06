import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { routes } from "./Router/Router";
import AppProviders from "./AppProviders";

import "./index.css";
import "./i18n";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <AppProviders>
    <RouterProvider router={routes} />
  </AppProviders>
);