import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { fetchSubscribePayPage } from "../../http/pay/payFetch";

export default function SubscriptionPay(cmpnId) {
  const [payInfoList, setPayInfoList] = useState([]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchSubscribePayPage();
      setPayInfoList(fetchResult || []);
      console.log(fetchResult);
    })();
  }, []);

  const p0 = payInfoList?.[0];
  const p1 = payInfoList?.[1];

  const month1 = Number(p0?.value1 ?? 0);
  const yearPrice = Number(p1?.value1 ?? 0);
  const month12 = yearPrice ? yearPrice / 12 : 0;

  const discount = useMemo(() => {
    if (!month1 || !month12) return 0;
    return ((month1 - month12) / month1) * 100;
  }, [month1, month12]);

  const money = (n) => Number(n ?? 0).toLocaleString("ko-KR");

  return (
    <>
      <div className="main flex-column side-padding">
        <div className="px36blue campaign-title-area height-center">
          블로그 관리 서비스 이용권
        </div>

        <div className="flex-row subscribe-area flex-center">
          <div className="flex-column subscribe-box">
            <div className="product-title">1개월 이용권</div>
            <div className="product-content">
              블로그 관리 및 캠페인 신청의 모든 기능을 이용할 수 있어요!
            </div>

            <div className="product-price-area flex-column">
              <div className="product-price">
                ₩ {money(p0?.value1)} /{" "}
                <span className="pay-day"> {p0?.cdNm ?? ""} </span>
              </div>
            </div>
            <NavLink to={`/account/subscription/payment`} state={{ amount : p0?.value1, cdNm : p0?.cdNm , cdId: p0?.cdId, cmpnId : cmpnId }}>
              <div
                className="product-submit-area middle-center"
                data-product-price={p0?.value1 ?? ""}
              >
                <div className="product-submit middle-center">구매하기</div>
              </div>
            </NavLink>
          </div>

          <div className="flex-column subscribe-box">
            <div className="product-title">12개월 이용권</div>

            <div className="product-content">
              1년 이용권 구매 시 월
              <span className="product-price"> {money(month12)} </span> 원!
            </div>

            <div className="product-price-area flex-column">
              <div className="product-price">
                <span className="italic line-through">
                  ₩ {money(month1 * 12)}
                </span>
                / <span className="pay-day italic"> {p1?.cdNm ?? ""} </span>
                <span className="discount-percent">
                  약 {discount.toFixed(1)}% 할인!!
                </span>
              </div>

              <div className="product-price">
                ₩ {money(p1?.value1)} /{" "}
                <span className="pay-day"> {p1?.cdNm ?? ""} </span>
              </div>

              <div className="product-price">
                ₩ {money(month12)}/{" "}
                <span className="pay-day"> {p0?.cdNm ?? ""} </span>
              </div>
            </div>

             <NavLink to={`/account/subscription/payment`} state={{ amount : p1?.value1, cdNm : p1?.cdNm , cdId: p1?.cdId }}>
              <div
                className="product-submit-area middle-center"
                data-product-price={p1?.value1 ?? ""}
              >
                <div className="product-submit middle-center">구매하기</div>
              </div>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}
