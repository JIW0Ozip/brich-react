import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/CampaignMain.jsx";
import RoleType from "../components/user/RoleType.jsx";
import SignUp from "../components/user/SignUp.jsx";
import RegistApp from "../components/user/RegistApp.jsx";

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
        path: "chat",
        element: <></>,
        children: [
          {
            path: "",
            element: <></>,
          },
          {
            path: "campaigns",
            element: <></>,
          },
          {
            path: ":chtRmId",
            element: <></>,
          },
        ],
      },
      {
        path: "inquire",
        element: <></>,
        children: [],
      },
      {
        path: "report",
        element: <></>,
        children: [],
      },
      {
        path: "mypage",
        element: <></>,
        children: [],
      },
    ],
  },
  // MainLayout공유 안함
  {
    path: "/regist",
    element: <RegistApp />,
    children: [
      {
        path: "",
        element: <RoleType />,
      },
      {
        path: ":role",
        element: <SignUp />,
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
