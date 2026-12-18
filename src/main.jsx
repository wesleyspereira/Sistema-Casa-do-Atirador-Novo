import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

import "./styles/global.css";
import "./styles/responsive.css";
import "./styles/revamp.css";
import "./styles/natural-hero.css";
import "./styles/catalog-redesign.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
