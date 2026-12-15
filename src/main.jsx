import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Font del tema (SIL Open Font License), solo il sottoinsieme latino:
// Anton per titoli, etichette e numeri; Barlow per i testi.
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
