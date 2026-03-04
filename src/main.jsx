import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "../architecture_schema.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
