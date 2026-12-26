import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import Navbar from "./components/layout/Navbar/Navbar";

const toolNav = document.getElementById("tool-navbar");
const root = ReactDOM.createRoot(toolNav || document.getElementById("root"));
root.render(
  <React.StrictMode>
    {toolNav ? (
      <BrowserRouter>
        <Navbar standalone />
      </BrowserRouter>
    ) : <App />}
  </React.StrictMode>
);
