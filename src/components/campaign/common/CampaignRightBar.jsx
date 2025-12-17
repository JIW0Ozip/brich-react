import { useContext, useState } from "react";
import { UserContext } from "../../../contexts/UserContext";
import { fetchApplyCampaign } from "../../../http/campaign/campaignFetch";
import { NavLink, useNavigate } from "react-router-dom";
import { API_PORT } from "../../../common/commonVariables";
import BulletChart from "../../../ui/BulletChart";

export default function CampaignRightBar({
  detail,
  setShowModal,
  setReShowModal,
}) {
  console.log(detail);
  const { user } = useContext(UserContext);
  const roles = user?.roles || [];

  function isApplied(adptYn) {
    if (adptYn === "N") {
      return true;
    } else {
      return false;
    }
  }

  const [checkYn, setCheckYn] = useState(isApplied(detail.adptYn));
  function changeAdpt() {
    setCheckYn(!checkYn);
    fetchApplyCampaign({ cmpnId: detail?.cmpnId });
  }

  const navi = useNavigate();

  function moveModify() {
    navi(API_PORT + "/campaign/modify", {
      state: { cmpnId: detail.cmpnId, isModify: true },
    });
  }

  function addDaysToMmDd(mmdd, days) {
    if (!mmdd) return "";

    const [month, day] = mmdd.split("-").map(Number);
    const year = new Date().getFullYear(); // 임시로 현재 연도 사용

    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + days);

    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    console.log(`날짜 : ${m}-${d}`);

    return `${m}-${d}`;
  }
  // if (!detail?.cmpnId) return null;
  return (
    <>
      <div className="right-bar-top">
        <div className="right-bor-top-wrapper">
          <ul className="right-bar-detail-table">
            {detail?.rcrtStrtDt && (
              <li>
                <label for="">캠페인 신청기간</label>
                <div>
                  {detail.rcrtStrtDt} ~ {detail.rcrtEndDt}
                </div>
              </li>
            )}
            <li>
              <label for="">선정자 발표일</label>
              <div>{addDaysToMmDd(detail.rcrtEndDt, 3)}</div>
            </li>
            {detail?.cmpnEndDt && (
              <li>
                <label for="">캠페인 종료일</label>
                <div>{detail.cmpnEndDt}</div>
              </li>
            )}
            {detail?.rcrtPrsnn && (
              <>
                <li>
                  <label for="">신청</label>
                  <div>{detail.adptCnt} </div>
                </li>
                <li>
                  <label for="">모집인원</label>
                  <div> {detail.rcrtPrsnn}</div>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {detail?.stats.overallAvg ? (
        <BulletChart stats={detail?.stats} className="bullet-chart" />
      ) : (
        <div className="bullet-chart-placeholder">신청자가 없습니다.</div>
      )}
      {/* <!-- 신청 버튼 영역 --> */}
      {(roles.includes("ROLE_BLG") || roles.includes("ROLE_BLG_SUB")) &&
        !roles.includes("ROLE_ADMIN") &&
        detail?.sttsCd !== "2006" &&
        !detail?.pstSttsCd && (
          <>
            {/* <div className="right-bar-bottom"> 							<h3>📊 참여자 블로그 지수 비교</h3>
							<canvas id="campaignIndexChart"></canvas>

							<script>
							  const labels = [
							    <c:forEach items="${indexStats}" var="row" varStatus="st">
							      "${row.statDt}"<c:if test="${!st.last}">,</c:if>
							    </c:forEach>
							  ];

							  const minData = [
							    <c:forEach items="${indexStats}" var="row" varStatus="st">
							      ${row.minIndx}<c:if test="${!st.last}">,</c:if>
							    </c:forEach>
							  ];

							  const avgData = [
							    <c:forEach items="${indexStats}" var="row" varStatus="st">
							      ${row.avgIndx}<c:if test="${!st.last}">,</c:if>
							    </c:forEach>
							  ];

							  const maxData = [
							    <c:forEach items="${indexStats}" var="row" varStatus="st">
							      ${row.maxIndx}<c:if test="${!st.last}">,</c:if>
							    </c:forEach>
							  ];

							  const myIndex = ${myIndex};

							  new Chart(document.getElementById("campaignIndexChart"), {
							    type: "line",
							    data: {
							      labels,
							      datasets: [
							        { label: "최소 지수", data: minData, borderColor: "#C2C2C2", tension: 0.3 },
							        { label: "평균 지수", data: avgData, borderColor: "#7B61FF", borderWidth: 2, tension: 0.4 },
							        { label: "최대 지수", data: maxData, borderColor: "#00B8A9", tension: 0.3 },
							        { label: "내 지수", data: Array(labels.length).fill(myIndex), borderColor: "#FF6B6B", borderDash: [5,5], borderWidth: 2 }
							      ]
							    },
							    options: {
							      responsive: true,
							      plugins: {
							        legend: { position: "bottom" },
							        tooltip: { mode: "index", intersect: false }
							      },
							      scales: {
							        y: {
							          beginAtZero: false,
							          title: { display: true, text: "블로그 지수" }
							        }
							      }
							    }
							  });
							</script></div> */}
            <div
              className={`right-bar-bottom apply-cancel-blg middle-center ${
                checkYn ? "display-none" : ""
              }`}
              data-campaign-id={`${detail.cmpnId}`}
              onClick={() => changeAdpt()}
            >
              신청취소
            </div>
            <div
              className={`right-bar-bottom apply-blg middle-center ${
                checkYn ? "" : "display-none"
              }`}
              data-campaign-id={`${detail.cmpnId}`}
              onClick={() => changeAdpt()}
            >
              신청하기
            </div>
          </>
        )}

      {(roles.includes("ROLE_BLG") || roles.includes("ROLE_BLG_SUB")) &&
        !roles.includes("ROLE_ADMIN") &&
        detail?.sttsCd === "2006" &&
        !detail?.pstSttsCd && (
          <div
            className="right-bar-bottom middle-center status--review status--"
            data-campaign-id={`${detail.cmpnId}`}
          >
            선정중
          </div>
        )}

      {!user && (
        <a
          className="right-bar-bottom required-login middle-center"
          href="/login"
        >
          로그인 후 이용해주세요
        </a>
      )}

      {(roles.includes("ROLE_BLG") || roles.includes("ROLE_BLG_SUB")) &&
        !roles.includes("ROLE_ADMIN") &&
        detail?.pstSttsCd && (
          <>
            {/* <!-- 제출전 --> */}
            {detail?.pstSttsCd === "6001" && (
              <div
                className="right-bar-bottom middle-center cursor-pointer status--draft status--"
                data-campaign-id={`${detail.cmpnId}`}
                onClick={() => setShowModal(true)}
              >
                포스팅 제출하기
              </div>
            )}

            {/* <!-- 검토중 --> */}
            {detail?.pstSttsCd === "6002" && (
              <div
                className="right-bar-bottom middle-center status--review status--"
                data-campaign-id={`${detail.cmpnId}`}
              >
                검토중
              </div>
            )}

            {/* 포스팅 반려됨 */}
            {detail?.pstSttsCd === "6003" && (
              <>
                {detail?.returnReason && (
                  <div className="return-reason-box">
                    <div className="return-reason-title">반려사유</div>
                    <div>{detail.returnReason}</div>
                  </div>
                )}
                <div
                  className="right-bar-bottom middle-center status--rejected cursor-pointer status--"
                  data-campaign-id={detail.cmpnId}
                  onClick={() => setReShowModal(true)}
                >
                  다시 제출하기
                </div>
              </>
            )}

            {/* 승인됨 */}
            {detail?.pstSttsCd === "6004" && detail?.sttsCd !== "2009" && (
              <div
                className="right-bar-bottom middle-center status--approved status--"
                data-campaign-id={detail.cmpnId}
              >
                승인 완료
              </div>
            )}

            {/* 종료됨 */}
            {detail?.sttsCd === "2009" && (
              <div
                className="right-bar-bottom middle-center status--end status--"
                data-campaign-id={detail.cmpnId}
              >
                종료됨
              </div>
            )}
          </>
        )}

      {/* 반려됨 - 수정하기 */}
      {roles.includes("ROLE_ADV") && detail?.sttsCd === "2003" && (
        <div
          className="right-bar-bottom middle-center status--rejected cursor-pointer status--"
          data-campaign-id={detail.cmpnId}
          onClick={moveModify}
        >
          수정하기
        </div>
      )}

      {/* <c:if
        test="${sessionScope.__LOGIN_USER__.autr eq 1004
                                and param.usrId eq sessionScope.__LOGIN_USER__.usrId}"
      >
        <c:if test="${param.sttsCd eq 2002}">
          <div className="middle-center">
            <a href="/adv/pay/campaign/${detail.cmpnId}">
              <button type="button" className="button_200_30 button-payment">
                결제
              </button>
            </a>
          </div>
        </c:if>
        <c:if test="${param.sttsCd eq 2003}">
          <div className="deny-reason">
            <div className="font-red">반려 사유</div>
            <div>${param.rtrnRsn}</div>
          </div>
          <div className="middle-center">
            <button
              type="button"
              className="button_200_30 button-campaign-modify"
            >
              수정
            </button>
          </div>
        </c:if>

       
	                  <c:if test="${param.sttsCd eq 2004}">
	                       <div className="middle-center">
                               <button type="button" className="button_200_30 button-report">취소</button>
                           </div>
	                  </c:if>
      </c:if> */}
      {/* 광고주(작성자) 전용 영역: 결제/반려사유/수정/취소 */}
{roles.includes("ROLE_ADV") &&
  !roles.includes("ROLE_ADMIN") &&
  user?.usrId &&
  detail?.usrId === user.usrId && (
    <>
      {/* sttsCd = 2002 : 결제 */}
      {detail?.sttsCd === "2002" && (
        <div className="middle-center">
          <NavLink
              to="/adv/pay/campaign/payment"
              state={{ details : detail }}
            >
            <button type="button" className="button_200_30 button-payment">
              결제
            </button>
            </NavLink>
        </div>
      )}

      {/* sttsCd = 2003 : 반려 사유 + 수정 */}
      {detail?.sttsCd === "2003" && (
        <>
          <div className="deny-reason">
            <div className="font-red">반려 사유</div>
            <div>
              {detail?.rtrnRsn ?? detail?.returnReason ?? "반려 사유가 없습니다."}
            </div>
          </div>
          <div className="middle-center">
            <button
              type="button"
              className="button_200_30 button-campaign-modify"
              onClick={moveModify}
            >
              수정
            </button>
          </div>
        </>
      )}

      {/* sttsCd = 2004 : 취소 */}
      {detail?.sttsCd === "2004" && (
        <div className="middle-center">
          <button
            type="button"
            className="button_200_30 button-report"
            // onClick={cancelCampaign} // 너 취소 API 있으면 연결
          >
            취소
          </button>
        </div>
      )}
    </>
  )}

    </>
  );
}
