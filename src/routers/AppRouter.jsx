import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/CampaignMain.jsx";
import UserList from "../components/admin/user/UserList.jsx";
import UserDetail from "../components/admin/user/UserDetail.jsx";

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
        path: "admin/user-list",
        element: <UserList />,
        children: [],
      },
      {
        path: "admin/user-detail/:{usrId}",
        element: <UserDetail />,
        children: [],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
