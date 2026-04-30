import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css"; // ⭐ 이거 반드시 있어야 함

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
