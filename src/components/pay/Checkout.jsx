import { useEffect, useMemo, useRef, useState, useId, useContext } from "react";
import { useLocation } from "react-router-dom";
import "./style.css";
import { UserContext } from "../../contexts/UserContext";
import { fetchPrepay, fetchSubscribePayAdd } from "../../http/pay/payFetch.js";

export default function Checkout(props) {


  const { login, user } = useContext(UserContext);
  const { state } = useLocation();

  useEffect(()=>{
    (async() => {
      const fetchResult = await fetchSubscribePayAdd();
      console.log(fetchResult);
    })()
  },[])
  
  const amount = state?.amount ?? props.amount;
  const cdNm = state?.cdNm ?? props.cdNm;
  const cdId = state?.cdId ?? props.cdId;
  const cmpnId = state?.cmpnId ?? props.cmpnId;

  useEffect(() => {
    document.body.classList.add("tossPay");
    return () => document.body.classList.remove("tossPay");
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("_token_");
    if (token && !user) login();
  }, [user, login]);

  const uid = useId().replace(/:/g, "");
  const paymentMethodId = `payment-method-${uid}`;
  const agreementId = `agreement-${uid}`;

  const widgetsRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  // ✅ orderId는 결제 플로우 전체에서 고정
  const orderId = useMemo(() => crypto.randomUUID(), []);

  const price = useMemo(() => {
    const digits = String(amount ?? "").replace(/[^\d]/g, "");
    return digits ? Number(digits) : 0;
  }, [amount]);

  useEffect(() => {
    let cancelled = false;

    const loadTossScript = () =>
      new Promise((resolve, reject) => {
        if (window.TossPayments) return resolve();

        const existing = document.querySelector('script[src="https://js.tosspayments.com/v2/standard"]');
        if (existing) {
          existing.addEventListener("load", resolve, { once: true });
          existing.addEventListener("error", () => reject(new Error("토스 SDK 로드 실패")), { once: true });
          return;
        }

        const script = document.createElement("script");
        script.src = "https://js.tosspayments.com/v2/standard";
        script.async = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error("토스 SDK 로드 실패"));
        document.head.appendChild(script);
      });

    const init = async () => {
      try {
        setLoading(true);
        setError("");

        const customerKey = user?.usrId;
        if (!customerKey) return;

        if (!Number.isFinite(price) || price <= 0) throw new Error("결제 금액(amount)이 올바르지 않습니다.");
        if (!cdNm) throw new Error("상품명(cdNm)이 없습니다. (state로 전달되는지 확인)");

        await loadTossScript();
        if (cancelled) return;

        const clientKey = "test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm";
        const tossPayments = window.TossPayments(clientKey);
        const widgets = tossPayments.widgets({ customerKey });

        await widgets.setAmount({ currency: "KRW", value: price });

        await widgets.renderPaymentMethods({
          selector: `#${paymentMethodId}`,
          variantKey: "DEFAULT",
        });

        await widgets.renderAgreement({
          selector: `#${agreementId}`,
          variantKey: "AGREEMENT",
        });

        widgetsRef.current = widgets;
        setReady(true);
      } catch (e) {
        setError(e?.message ?? "결제 위젯 초기화 중 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };

    init();
    return () => { cancelled = true; };
  }, [user?.usrId, price, cdNm, paymentMethodId, agreementId]);

  const handlePay = async () => {
    try {
      setError("");

      if (!widgetsRef.current) {
        setError("결제 위젯이 준비되지 않았습니다.");
        return;
      }

      // ✅ 1) prepay 호출 → 서버가 pkKey를 JSON으로 줘야 함
      const prepayRes = await fetchPrepay({
        orderId,
        orderName: cdNm,
        price,
        cdId,
        cmpnId,
      });

      const pkKey = prepayRes?.pkKey;
    //   if (!pkKey) throw new Error(`prepay pkKey가 없습니다. 서버응답: ${JSON.stringify(prepayRes)}`);

      // ✅ 2) 결제 요청
      await widgetsRef.current.requestPayment({
        orderId,
        orderName: cdNm,
        successUrl: window.location.origin + "/success",
        failUrl: window.location.origin + "/fail",
      });
    } catch (e) {
      setError(e?.message ?? "결제 요청 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="wrapper1">
      <div className="box_section1" style={{ padding: "40px 30px 50px 30px", marginTop: 30, marginBottom: 50 }}>
        <div id={paymentMethodId} />
        <div id={agreementId} />

        <div className="result1 wrapper1">
          <button className="button1" style={{ marginTop: 30 }} onClick={handlePay} disabled={loading || !ready}>
            {loading ? "로딩중..." : "결제하기"}
          </button>
        </div>

        {error ? <div style={{ marginTop: 12, whiteSpace: "pre-wrap" }}>{error}</div> : null}
      </div>
    </div>
  );
}
