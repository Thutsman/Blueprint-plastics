import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// Some dependencies reference `process.env.NODE_ENV` but Vite can leave `process`
// undefined in certain dev scenarios. Provide a minimal browser-safe polyfill.
if (typeof globalThis !== "undefined" && !globalThis.process) {
  globalThis.process = {
    env: { NODE_ENV: import.meta.env?.MODE === "production" ? "production" : "development" },
  };
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
