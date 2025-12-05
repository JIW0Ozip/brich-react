import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/CampaignMain.jsx";
import MyCampaignApp from "../components/campaign/MyCampaignApp.jsx";
import ApplicantApp from "../components/campaign/ApplicantApp.jsx";
import AdoptApp from "../components/campaign/AdoptApp.jsx";
import CampaignWrite from "../components/campaign/CampaignWrite.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "CampaignMain",
        element: <CampaignMain />,
        children: [],
      },
      {
        path: "campaign",
        children: [
          { path: "list", element: <MyCampaignApp /> },
          {
            path: "applicant",
            element: <ApplicantApp />,
          },
          {
            path: "adopt",
            element: <AdoptApp />,
          },
          {
            path: "write",
            element: <CampaignWrite />,
          },
        ],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
