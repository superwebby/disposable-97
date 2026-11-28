import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TripApp } from "@/components/trip/TripApp";
import "@/styles.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <TripApp />
    </StrictMode>,
  );
}
