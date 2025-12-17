import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./style.css";
import { fetchConfirmPayment } from "../../http/pay/payFetch.js";

export default function Success() {
  useEffect(() => {
    document.body.classList.add("tossPay");
    return () => document.body.classList.remove("tossPay");
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const paymentKey = params.get("paymentKey") || "";
  const orderId = params.get("orderId") || "";
  const amount = params.get("amount") || "";

  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    if (!paymentKey || !orderId || !amount) {
      setError("결제 승인에 필요한 값이 없습니다. (paymentKey/orderId/amount)");
      return;
    }

    const run = async () => {
      try {
        setError("");
        // await fetchConfirmPayment({ paymentKey, orderId, amount });
        setConfirmed(true);
      } catch (e) {
        const msg = encodeURIComponent("결제 승인 실패");
        const code = encodeURIComponent("403");
        navigate(`/fail?message=${msg}&code=${code}`, { replace: true });
      }
    };

    run();
  }, [paymentKey, orderId, amount, navigate]);

  return (
    <div className="box_section1" style={{ width: 600 }}>
      <img width="100" src="https://static.toss.im/illusts/check-blue-spot-ending-frame.png" alt="success" />
      <h2>결제를 완료했어요</h2>

      <div className="p-grid typography--p" style={{ marginTop: 50 }}>
        <div className="p-grid-col text--left"><b>결제금액</b></div>
        <div className="p-grid-col text--right">{amount ? `${amount}원` : "-"}</div>
      </div>

      <div className="p-grid typography--p" style={{ marginTop: 10 }}>
        <div className="p-grid-col text--left"><b>주문번호</b></div>
        <div className="p-grid-col text--right">{orderId || "-"}</div>
      </div>

      <div className="p-grid typography--p" style={{ marginTop: 10 }}>
        <div className="p-grid-col text--left"><b>paymentKey</b></div>
        <div className="p-grid-col text--right" style={{ whiteSpace: "initial", width: 250 }}>
          {paymentKey || "-"}
        </div>
      </div>

      <div className="p-grid" style={{ marginTop: 30 }}>
        <button className="button1 p-grid-col5" onClick={() => navigate("/help/write")} style={{ backgroundColor: "#e8f3ff", color: "#1b64da" }}>
          실시간 문의
        </button>
      </div>

      <div className="p-grid">
        <button className="button1 p-grid-col5" onClick={() => navigate("/campaign/main")} style={{ backgroundColor: "#e8f3ff", color: "#1b64da" }}>
          메인화면 돌아가기
        </button>
      </div>

      {confirmed ? <div className="typography--p" style={{ marginTop: 16 }}>승인 완료</div> : null}
      {error ? <div className="typography--p" style={{ marginTop: 16, whiteSpace: "pre-wrap" }}>{error}</div> : null}
    </div>
  );
}
