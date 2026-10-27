import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@zendeskgarden/css-bedrock/dist/index.css";
import "../../index.css";
import SidePreviewGallery from "../SidePreviewGallery.jsx";
import PrototypeTools from "../../prototype/PrototypeToolsGate.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SidePreviewGallery />
    <PrototypeTools />
  </StrictMode>,
);
