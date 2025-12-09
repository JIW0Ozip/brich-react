import { Outlet } from "react-router-dom";
import TopNavigation from "../navigation/Navigation";
import { LeftNavigation } from "../navigation/Navigation";
import UserContextProvider from "../contexts/UserContextProvider";
// import "./layout.css";

export default function MainLayout() {
  return (
    <>
      <TopNavigation />
      <LeftNavigation>
        <Outlet />
      </LeftNavigation>
    </>
  );
}
