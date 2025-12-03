import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/CampaignMain.jsx";
import MyCampaignApp from "../components/campaign/MyCampaignApp.jsx";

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
        children: [{ path: "list", element: <MyCampaignApp /> }],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
