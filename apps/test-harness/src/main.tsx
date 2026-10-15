import React from "react";
import ReactDOM from "react-dom/client";
import "@rivet-kit/core/theme.css";
import "@rivet-kit/react/style.css";
import "./index.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
