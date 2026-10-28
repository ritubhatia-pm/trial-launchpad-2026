import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@zendeskgarden/css-bedrock/dist/index.css";
import "../../index.css";
import NoWebsiteErrorApp from "../NoWebsiteError.jsx";
import PrototypeTools from "../../prototype/PrototypeToolsGate.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NoWebsiteErrorApp />
    <PrototypeTools />
  </StrictMode>,
);
