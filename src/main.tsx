import { createRoot, type Root } from "react-dom/client";
import { App } from "./app/App";
import "./styles.css";

declare global {
  interface Window {
    __backgroundUiProRoot?: Root;
  }
}

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element #root was not found.");
}

window.__backgroundUiProRoot ??= createRoot(container);

window.__backgroundUiProRoot.render(<App />);
