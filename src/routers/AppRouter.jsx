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
import CampaignDetail from "../components/campaign/CampaignDetail.jsx";
import BlogSubmittedMyCampaign from "../components/campaign/BlogSubmittedMyCampaign.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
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
        path: "blog/mycampaign",
        children: [
          {
            path: "submitted",
            element: <BlogSubmittedMyCampaign />,
          },
          // {
          //   path: "ongoing",
          //   element: <BlogCampaignOnGoing />,
          // },
          // { path: "closed", element: <ClosedCampaign /> },
          // {
          //   path: "fav",
          //   element: <FavCampaign />,
          // },
        ],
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
          {
            path: "main",
            element: <CampaignMain />,
          },
          {
            path: "main/detail/:campaignId",
            element: <CampaignDetail />,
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
