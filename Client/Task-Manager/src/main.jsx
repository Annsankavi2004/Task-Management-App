import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// main.jsx
import "./index.css";  // ✅ change this from style.css to index.css


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
0