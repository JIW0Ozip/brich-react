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
import FindApp from "../components/user/FindApp.jsx";
import Find from "../components/user/Find.jsx";
import FindResult from "../components/user/FindResult.jsx";
import Term from "../components/user/Term.jsx";
import ReportApp from "../components/report/ReportApp.jsx";
import ReportWrite from "../components/report/ReportWrite.jsx";
import ReportList from "../components/report/ReportList.jsx";
import ReportView from "../components/report/ReportView.jsx";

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
        element: <ReportApp />,
        children: [
          {
            path: "",
            element: <ReportList />,
          },
          {
            path: "view/:reportId",
            element: <ReportView />,
          },
          {
            path: "write",
            element: <ReportWrite />,
          },
        ],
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
        path: "term",
        element: <Term />,
      },
      {
        path: ":role",
        element: <SignUp />,
      },
    ],
  },
  {
    path: "/find",
    element: <FindApp />,
    children: [
      {
        path: ":type",
        element: <Find />,
      },
      {
        path: "result",
        element: <FindResult />,
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
