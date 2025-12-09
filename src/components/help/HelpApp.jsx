import { Outlet } from "react-router-dom";
import "../../styles/help/help.css";
export default function HelpApp() {
  return (
    <div className="report-list-wrapper">
      <div className="header-title">HELP</div>
      <Outlet />
    </div>
  );
}
