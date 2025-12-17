import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchCampaignPayInfoSave } from "../../http/pay/payFetch"; // ✅ 너가 만든 InfoSave fetch

/** ===== 날짜 유틸 ===== */
function parseDate(yyyyMMdd) {
  if (!yyyyMMdd) return null;
  const [y, m, d] = yyyyMMdd.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function formatDate(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(dt, n) {
  const copy = new Date(dt);
  copy.setDate(copy.getDate() + n);
  return copy;
}

/** 숫자만 남기기 */
function digitsOnly(s) {
  return (s ?? "").replace(/\D+/g, "");
}

export default function CampaignPayPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // ✅ NavLink에서 state={{ details }} 로 넘겼다고 가정
  const detail = state?.details;

  // ===== form state =====
  const [rcrtStrtDt, setRcrtStrtDt] = useState("");
  const [prgrssDrtn, setPrgrssDrtn] = useState("");
  const [rcrtEndDt, setRcrtEndDt] = useState("");
  const [campStartDate, setCampStartDate] = useState("");
  const [pstEndDt, setPstEndDt] = useState("");

  const [totalPay, setTotalPay] = useState(0);
  const [saving, setSaving] = useState(false);

  // ✅ detail 없으면 페이지에서 바로 막기(새로고침/직접접근 대비)
  useEffect(() => {
    if (!detail?.cmpnId) {
      alert("잘못된 접근입니다. (detail 없음)");
      navigate(-1);
    }
  }, [detail, navigate]);

  // ===== 내일 min =====
  const minStart = useMemo(() => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    return formatDate(tomorrow);
  }, []);

  // ===== recalc: start + days -> end, campStart =====
  useEffect(() => {
    const startDate = parseDate(rcrtStrtDt);
    const daysNum = Number(prgrssDrtn);

    if (!startDate || !prgrssDrtn || !Number.isInteger(daysNum) || daysNum <= 0) {
      setRcrtEndDt("");
      setCampStartDate("");
      return;
    }

    const endDate = addDays(startDate, daysNum);
    const cmpnStart = addDays(endDate, 3);

    setRcrtEndDt(formatDate(endDate));
    setCampStartDate(formatDate(cmpnStart));
  }, [rcrtStrtDt, prgrssDrtn]);

  // ===== 가격 (임시 하드코딩) =====
  const person = Number(detail?.rcrtPrsnn ?? 0);
  const personPrice = 1000;
  const dayPrice = 5000;

  // ===== pay 계산 =====
  useEffect(() => {
    const daysNum = Number(prgrssDrtn);

    if (!Number.isFinite(daysNum) || daysNum <= 0) {
      setTotalPay(0);
      return;
    }

    const sum = daysNum * dayPrice + personPrice * person;
    setTotalPay(sum);
  }, [prgrssDrtn, person, dayPrice, personPrice]);

  // ===== 캠페인 마감일 최소값 =====
  const pstEndMin = useMemo(() => {
    const cs = parseDate(campStartDate);
    if (!cs) return "";
    return formatDate(addDays(cs, 6));
  }, [campStartDate]);

  // ===== handlers =====
  function onChangeBuyDays(e) {
    setPrgrssDrtn(digitsOnly(e.target.value));
  }

  function onBlurStartDate() {
    const s = parseDate(rcrtStrtDt);
    const min = parseDate(minStart);
    if (!s || !min) return;
    if (s < min) setRcrtStrtDt(minStart);
  }

  function onBlurPstEndDt() {
    const start = parseDate(campStartDate);
    const end = parseDate(pstEndDt);
    if (!start || !end) return;

    const minEnd = addDays(start, 6);
    if (end < minEnd) setPstEndDt(formatDate(minEnd));
  }

  const totalPayText = useMemo(() => (Number(totalPay) || 0).toLocaleString(), [totalPay]);

  // ✅ 핵심: 저장 -> 성공하면 이동
  async function onClickPay() {
    if (saving) return;

    const cmpnId = detail?.cmpnId;
    if (!cmpnId) return alert("캠페인 ID가 없습니다.");

    // 필수값 검증(너 원하는대로 더 추가 가능)
    if (!rcrtStrtDt) return alert("모집 시작일을 선택해 주세요.");
    if (!prgrssDrtn || Number(prgrssDrtn) <= 0) return alert("구매 기간(일)을 입력해 주세요.");
    if (!rcrtEndDt) return alert("모집 마감일이 계산되지 않았습니다.");
    if (!pstEndDt) return alert("캠페인 마감일을 선택해 주세요.");

    try {
      setSaving(true);

      // ✅ 여기서 서버 저장(InfoSave)
      await fetchCampaignPayInfoSave({
        rcrtStrtDt,
        prgrssDrtn,
        rcrtEndDt,
        pstEndDt,
        cmpnId,
      });

      // ✅ 저장 성공 후 이동
      navigate("/account/subscription/payment", {
        state: {
          amount: totalPay, // 숫자로 넘기는 게 안전
          cdNm: "캠페인결제",
          cdId: "PPPP",
          cmpnId,
        },
      });
    } catch (err) {
      console.error(err);
      alert(String(err?.message ?? err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="main flex-column side-padding">
      <div className="px36blue campaign-title-area height-center">캠페인 결제하기</div>

      <div className="flex-column flex-cente box-shadow">
        <form id="payForm">
          <div className="campaign-payment-block" id="campaign-payment-block" data-cmpn-id={detail?.cmpnId}>
            <div className="campaign-payment-title">상품정보</div>
            <div className="campaign-payment-content">{detail?.cmpnTitle}</div>
          </div>

          <div className="campaign-payment-block">
            <div className="campaign-payment-title">모집일 선택</div>

            <div className="campaign-payment-content flex-row">
              <div>
                <div>모집 시작일</div>
                <input
                  type="date"
                  id="startDate"
                  name="rcrtStrtDt"
                  required
                  min={minStart}
                  value={rcrtStrtDt}
                  onChange={(e) => setRcrtStrtDt(e.target.value)}
                  onBlur={onBlurStartDate}
                />
              </div>

              <div>
                <div>구매 기간(일)</div>
                <input
                  id="buyDays"
                  name="prgrssDrtn"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="off"
                  value={prgrssDrtn}
                  onChange={onChangeBuyDays}
                />
              </div>

              <div>
                <div>모집 마감일</div>
                <input type="date" id="endDate" name="rcrtEndDt" readOnly value={rcrtEndDt} />
              </div>

              <div>
                <div>캠페인 시작일</div>
                <input type="date" id="campStartDate" readOnly value={campStartDate} />
              </div>

              <div>
                <div>캠페인 마감일</div>
                <input
                  type="date"
                  id="pstEndDt"
                  name="pstEndDt"
                  min={pstEndMin || undefined}
                  value={pstEndDt}
                  onChange={(e) => setPstEndDt(e.target.value)}
                  onBlur={onBlurPstEndDt}
                />
              </div>
            </div>
          </div>

          <div className="campaign-payment-block">
            <div className="campaign-payment-title">인원 수</div>
            <div className="campaign-payment-content payPerson" data-person={detail?.rcrtPrsnn}>
              {detail?.rcrtPrsnn} 명
            </div>
          </div>

          <div>총 모집일과 인원 수를 계산하여 총 결제 금액이 결정됩니다</div>

          <div className="campaign-payment-block">
            <div className="campaign-payment-title">요금 상세</div>
            <div className="campaign-payment-content payPrice">
              ({detail?.rcrtPrsnn} 명 x {personPrice}원) + (<span id="payDay">{prgrssDrtn}</span>일 x {dayPrice}원) ={" "}
              <span className="total-pay">{totalPayText}</span>원
            </div>
          </div>

          <div className="campaign-payment-block">
            <div className="campaign-payment-title">최종 금액</div>
            <div className="campaign-payment-content">
              <span className="total-pay end-pay">{totalPayText}</span> 원
            </div>
          </div>

          <input type="hidden" name="totalPay" id="totalPayHidden" readOnly value={totalPay} />
        </form>
      </div>

      <div className="payment-bottom flex-row">
        <div className="payment-bottom-title">
          최종 금액 <span className="total-pay end-pay">{totalPayText}</span> 원
        </div>

        <button
          className="payment-bottom-button middle-center"
          type="button"
          onClick={onClickPay}
          disabled={saving}
        >
          {saving ? "저장 중..." : "결제하기"}
        </button>
      </div>
    </div>
  );
}
