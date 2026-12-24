import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import AppShell from "./AppShell.tsx";
import { captureSlots } from "@/lib/slots";

const root = document.getElementById("root")!;
// Snapshot prerendered section HTML before React touches the DOM.
captureSlots();

// Let the prerendered HTML paint first, then hydrate.
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    hydrateRoot(
      root,
      <StrictMode>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </StrictMode>,
    );
  });
});
