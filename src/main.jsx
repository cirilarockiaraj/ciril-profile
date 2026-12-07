import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Old bookmarked HashRouter links continue to work after the migration.
const legacy = window.location.hash.match(/^#\/(about|projects|skills|resume|chat|contact)?\/?$/);
if (legacy) {
  const path = legacy[1] ? `${legacy[1]}/` : '';
  window.history.replaceState(null, '', import.meta.env.BASE_URL + path + window.location.search);
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
