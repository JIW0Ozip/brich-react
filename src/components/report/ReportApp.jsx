import { Outlet, useLocation } from "react-router-dom";
import "../../styles/chat/chat.css";
import "../../styles/report/report.css";

export default function ReportApp() {
  const location = useLocation();

  // 경로가 정확히 "/report" 일 때만 true
  const isRootReport = location.pathname === "/report";

  return (
    <>
      {isRootReport ? (
        // /report만 해당
        <div className="report-list-wrapper">
          <div className="header-title">신고</div>
          <Outlet />
        </div>
      ) : (
        // /report 하위 경로 모두
        <div className="chat-wrapper">
          <div className="header-title">신고</div>
          <Outlet />
        </div>
      )}
    </>
  );
}
