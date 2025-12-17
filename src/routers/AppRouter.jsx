import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import CampaignMain from "../components/campaign/common/CampaignMain.jsx";
import UserList from "../components/admin/user/UserList.jsx";
import UserDetail from "../components/admin/user/UserDetail.jsx";
import MyCampaignApp from "../components/campaign/MyCampaignApp.jsx";
import CampaignWrite from "../components/campaign/CampaignWrite.jsx";
import RoleType from "../components/user/RoleType.jsx";
import SignUp from "../components/user/SignUp.jsx";
import RegistApp from "../components/user/RegistApp.jsx";
import CampaignDetail from "../components/campaign/common/CampaignDetail.jsx";
import BlogSubmittedMyCampaign from "../components/campaign/blog/BlogSubmittedMyCampaign.jsx";
import Login from "../components/user/LoginApp.jsx";
import LoginApp from "../components/user/LoginApp.jsx";
import UserContextProvider from "../contexts/UserContextProvider.jsx";
import DashboardApp from "../components/blog/DashboardApp.jsx";
import FindApp from "../components/user/FindApp.jsx";
import Find from "../components/user/Find.jsx";
import FindResult from "../components/user/FindResult.jsx";
import Term from "../components/user/Term.jsx";
import ReportApp from "../components/report/ReportApp.jsx";
import ReportWrite from "../components/report/ReportWrite.jsx";
import ReportList from "../components/report/ReportList.jsx";
import ReportView from "../components/report/ReportView.jsx";
import HelpApp from "../components/help/HelpApp.jsx";
import InqrList from "../components/help/InqrList.jsx";
import InqrView from "../components/help/InqrView.jsx";
import InqrWrite from "../components/help/InqrWrite.jsx";
import Faq from "../components/help/Faq.jsx";
import ReduxProvider from "../store/redux/AreaReduxStore.jsx";
import AdoptApp from "../components/campaign/adopt/AdoptApp.jsx";
import ApplicantApp from "../components/campaign/applicant/ApplicantApp.jsx";
import ChatApp from "../components/chat/ChatApp.jsx";
import ChatRoomList from "../components/chat/ChatRoomList.jsx";
import ChatRoom from "../components/chat/ChatRoom.jsx";
import CampaignList from "../components/chat/CampaignList.jsx";
import ManageApp from "../components/blog/ManageApp.jsx";
import CategoryManage from "../components/campaign/CategoryManage.jsx";
import AdminInqrList from "../components/admin/inqr/AdminInqrList.jsx";
import AdminInqrDetail from "../components/admin/inqr/AdminInqrDetail.jsx";
import BlogOnGoingMyCampaign from "../components/campaign/blog/BlogOnGoingMyCampaign.jsx";
import BlogClosedMyCampaign from "../components/campaign/blog/BlogClosedMyCampaign.jsx";
import BlogFavMyCampaign from "../components/campaign/blog/BlogFavMyCampaign.jsx";
import MyCamapignApp from "../components/campaign/MyCampaignApp.jsx";
import ChatbotWidget from "../components/chatbot/Chatbot.jsx";
import OAuthCallback from "../components/user/OAuthCallback.jsx";
import OAuthRoleSelect from "../components/user/OAuthRoleSelect.jsx";
import AccountApp from "../components/user/AccountApp.jsx";
import SubscriptionInfo from "../components/user/SubscriptionInfo.jsx";
import AccountPasswordReset from "../components/user/AccountPasswordReset.jsx";
import AccountInfo from "../components/user/AccountInfo.jsx";
import OAuthAdvertiserRegist from "../components/user/OAuthAdvertiserRegist.jsx";
import AdminReportList from "../components/admin/report/AdminReportList.jsx";
import AdminReportDetail from "../components/admin/report/AdminReportDetail.jsx";
import AdminCampaignMain from "../components/admin/campaign/AdminCampaignMain.jsx";
import AdminCampaignDetail from "../components/admin/campaign/AdminCampaignDetail.jsx";
import AdminCampaignApplicant from "../components/admin/campaign/AdminCampaignApplicant.jsx";
import AdminCampaignAdopters from "../components/admin/campaign/AdminCampaignAdopters.jsx";
import CampaignContextProvider from "../contexts/CampaignContextProvider.jsx";
import SubscriptionPay from "../components/pay/SubscriptionPay.jsx";
import Checkout from "../components/pay/Checkout.jsx";
import Success from "../components/pay/Success.jsx";
import Fail from "../components/pay/Fail.jsx";

import BlogInfo from "../components/campaign/BlogInfo.jsx";
import CampaignPayment from "../components/pay/CampaignPayment.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
        { path: "adv/pay/campaign/payment", element: <CampaignPayment /> },

      {
        path: "blog",
        children: [
          {
            path: "dashboard",
            element: <DashboardApp />,
            children: [],
          },
          {
            path: "manage",
            element: <ManageApp />,
            children: [],
          },

          {
            path: "mycampaign",
            children: [
              {
                path: "submitted",
                element: <BlogSubmittedMyCampaign />,
              },
              {
                path: "ongoing",
                element: <BlogOnGoingMyCampaign />,
              },
              { path: "closed", element: <BlogClosedMyCampaign /> },
              {
                path: "fav",
                element: <BlogFavMyCampaign />,
              },
              { path: "submitted/detail", element: <CampaignDetail /> },
              { path: "ongoing/detail", element: <CampaignDetail /> },
              { path: "closed/detail", element: <CampaignDetail /> },
              { path: "fav/detail", element: <CampaignDetail /> },
            ],
          },
        ],
      },
      {
        path: "campaign",
        children: [
          {
            path: "list",
            element: <MyCampaignApp />,
          },
          {
            path: "applicant",
            element: <ApplicantApp />,
          },
          {
            path: "adopt",
            element: <AdoptApp />,
          },
          {
            path: "deny-history",
            element: <MyCamapignApp isDeny={true} />,
          },
          {
            path: "write",
            element: (
              <ReduxProvider>
                <CampaignWrite />
              </ReduxProvider>
            ),
          },
          {
            path: "modify",
            element: (
              <ReduxProvider>
                <CampaignWrite isModify="true" />
              </ReduxProvider>
            ),
          },
          {
            path: "main",
            element: <CampaignMain />,
          },
          {
            path: "main/detail",
            element: <CampaignDetail />,
          },
        ],
      },
      {
        path: "chat",
        element: <ChatApp />,
        children: [
          {
            path: "rooms",
            element: <ChatRoomList />,
          },
          {
            path: "",
            element: <CampaignList />,
          },
          {
            path: "room",
            element: <ChatRoom />,
          },
        ],
      },
      {
        path: "account",
        element: <AccountApp />,
        children: [
          {
            path: "subscription",
            element: <SubscriptionInfo />,
          },
          {
            path: "reset-password",
            element: <AccountPasswordReset />,
          },
          {
            path: "",
            element: (
              <ReduxProvider>
                <AccountInfo />
              </ReduxProvider>
            ),
          },
        ],
      },
      { path: "account/subscription/pay", element: <SubscriptionPay /> },
      {
        path: "help",
        element: <HelpApp />,
        children: [
          {
            path: "",
            element: <InqrList />,
          },
          {
            path: "detail",
            element: <InqrView />,
          },
          {
            path: "write",
            element: <InqrWrite />,
          },
          {
            path: "faq",
            element: <Faq />,
          },
        ],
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

      {
        path: "admin",
        children: [
          { path: "", element: <UserList /> },
          { path: "user-list", element: <UserList /> },
          {
            path: "user-detail/:usrId",
            element: (
              <ReduxProvider>
                <UserDetail />
              </ReduxProvider>
            ),
          },
          { path: "inqr-list", element: <AdminInqrList /> },
          { path: "inqr-detail/:inqrId", element: <AdminInqrDetail /> },
          { path: "report-list", element: <AdminReportList /> },
          { path: "report-detail/:rptId", element: <AdminReportDetail /> },
          { path: "campaign-list", element: <AdminCampaignMain /> },
          {
            path: "campaign-detail/:cmpnId",
            element: (
              <CampaignContextProvider>
                <AdminCampaignDetail />
              </CampaignContextProvider>
            ),
          },
          {
            path: "campaign-applicant/:cmpnId",
            element: (
              <CampaignContextProvider>
                <AdminCampaignApplicant />
              </CampaignContextProvider>
            ),
          },
          {
            path: "campaign-adopters/:cmpnId",
            element: (
              <CampaignContextProvider>
                <AdminCampaignAdopters />
              </CampaignContextProvider>
            ),
          },
          { path: "category-manage", element: <CategoryManage /> },
        ],
      },
    ],
  },
  // MainLayout공유 안함
  { path: "account/subscription/payment", element: <Checkout /> },
  {
  path: "/success",
  element: <Success />,
  },
  {
  path: "/fail",
  element: <Fail />,
  },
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
        element: (
          <ReduxProvider>
            <SignUp />
          </ReduxProvider>
        ),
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
  {
    path: "/oauth/callback",
    element: (
      <UserContextProvider>
        <OAuthCallback />
      </UserContextProvider>
    ),
  },
  {
    path: "/oauth/select-role",
    element: (
      <UserContextProvider>
        <OAuthRoleSelect />
      </UserContextProvider>
    ),
  },
  {
    path: "/oauth/advertiser",
    element: (
      <UserContextProvider>
        <OAuthAdvertiserRegist />
      </UserContextProvider>
    ),
  },
  { path: "/blog-info", element: <BlogInfo /> },
  
]);

export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
