import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MyCamapignApp from "./components/campaign/MyCampaignApp.jsx";
import ApplicantApp from "./components/campaign/ApplicantApp.jsx";
import AdoptApp from "./components/campaign/AdoptApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <MyCamapignApp /> */}
    {/* <ApplicantApp /> */}
    <AdoptApp />
  </StrictMode>
);
