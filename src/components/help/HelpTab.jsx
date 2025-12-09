import { useLocation, useNavigate } from "react-router-dom";

export default function HelpTab() {
  const location = useLocation();
  const navigate = useNavigate();

  // 현재 경로
  const path = location.pathname;

  return (
    <div className="campaign-tab header">
      <div className="account-menu-box help">
        {/* 1대1 문의 내역 */}
        <div
          className={`account-top-menu inqr-list ${
            path === "/help" || path.startsWith("/help/detail") ? "point" : ""
          }`}
          onClick={() => navigate("/help")}
        >
          1대1 문의 내역
        </div>

        {/* 1대1 문의하기 */}
        <div
          className={`account-top-menu inqr-write ${
            path === "/help/write" ? "point" : ""
          }`}
          onClick={() => navigate("/help/write")}
        >
          1대1 문의하기
        </div>

        {/* 자주 찾는 도움말 */}
        <div
          className={`account-top-menu faq-list ${
            path === "/help/faq" ? "point" : ""
          }`}
          onClick={() => navigate("/help/faq")}
        >
          자주 찾는 도움말
        </div>
      </div>
    </div>
  );
}
