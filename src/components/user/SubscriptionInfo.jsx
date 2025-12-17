import { useEffect, useState } from "react";
import { fetchGetSubscriptionInfo } from "../../http/user/userFetch";
import { useNavigate } from "react-router-dom";

export default function SubscriptionInfo() {
  const [subInfo, setSubInfo] = useState(null);
  const [hasSubscription, setHasSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await fetchGetSubscriptionInfo();
      setSubInfo(data);
      // 구독 정보가 있고 만료일이 현재보다 이후인지 확인
      if (data !== null && data !== undefined) {
        const expireDate = new Date(data.expireDate);
        const now = new Date();
        if (expireDate) {
          setHasSubscription(expireDate > now);
        }
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return null;

  return hasSubscription ? (
    <div className="sub-wrapper">
      <div className="current-sub">현재 이용중인 이용권</div>
      <div className="sub-info-box">
        <div>블로그 관리 {subInfo.cdNm} 이용권</div>
        <div className="sub-info-bottom">
          <div className="expire-date">만료일 : {subInfo.expireDate}</div>
          <div
            className="go-expand-page"
            onClick={() => navigate("/account/subscription/pay")}
          >
            연장하기
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="no-sub-wrapper">
      <div className="sub-alert">현재 이용중인 이용권이 없습니다.</div>
      <div
        className="go-sub-page"
        onClick={() => navigate("/account/subscription/pay")}
      >
        이용권 구매로 이동
      </div>
    </div>
  );
}
