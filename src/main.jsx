import React from "react";
import ReactDOM from "react-dom/client";
import WrappedApp from "./context/AuthContext.jsx"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WrappedApp />
  </React.StrictMode>
);
