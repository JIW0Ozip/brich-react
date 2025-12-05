import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/CampaignMain.jsx";
import UserList from "../components/admin/user/UserList.jsx";
import UserDetail from "../components/admin/user/UserDetail.jsx";
import MyCampaignApp from "../components/campaign/MyCampaignApp.jsx";
import ApplicantApp from "../components/campaign/ApplicantApp.jsx";
import AdoptApp from "../components/campaign/AdoptApp.jsx";
import CampaignWrite from "../components/campaign/CampaignWrite.jsx";
import RoleType from "../components/user/RoleType.jsx";
import SignUp from "../components/user/SignUp.jsx";
import RegistApp from "../components/user/RegistApp.jsx";
import Login from "../components/user/LoginApp.jsx";
import LoginApp from "../components/user/LoginApp.jsx";
import UserContextProvider from "../contexts/UserContextProvider.jsx";
import DashboardApp from "../components/dashboard/DashboardApp.jsx";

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
      {
        path: "dashboard",
        element: (
          <UserContextProvider>
            <DashboardApp />
          </UserContextProvider>
        ),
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
  {
    path: "/login",
    element: (
      <UserContextProvider>
        <LoginApp />
      </UserContextProvider>
    ),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
