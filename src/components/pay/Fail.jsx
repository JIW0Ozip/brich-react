import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./style.css";

export default function Fail() {
      useEffect(() => {
        document.body.classList.add("tossPay");
        return () => document.body.classList.remove("tossPay");
      }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const code = params.get("code") || "";
  const message = params.get("message") || "";

  return (
    <div id="info" className="box_section1" style={{ width: 600 }}>
      <img
        width="100"
        src="https://static.toss.im/lotties/error-spot-no-loop-space-apng.png"
        alt="fail"
      />
      <h2>결제를 실패했어요</h2>

      {/* ✅ JSP에서 빠져있던 표시 영역 */}
      {code || message ? (
        <div className="typography--p" style={{ marginTop: 16, whiteSpace: "pre-wrap" }}>
          {code ? (
            <div>
              <b>code</b>: {code}
            </div>
          ) : null}
          {message ? (
            <div style={{ marginTop: 6 }}>
              <b>message</b>: {message}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="p-grid" style={{ marginTop: 24 }}>
        <button
          className="button1 p-grid-col5"
          onClick={() => navigate("/help/write")}
          style={{ backgroundColor: "#e8f3ff", color: "#1b64da" }}
        >
          실시간 문의
        </button>
      </div>

      <div className="p-grid">
        <button
          className="button1 p-grid-col5"
          onClick={() => navigate("/campaign/main")}
          style={{ backgroundColor: "#e8f3ff", color: "#1b64da" }}
        >
          메인화면 돌아가기
        </button>
      </div>
    </div>
  );
}
