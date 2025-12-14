export default function SubscriptionInfo() {
  return (
    <c:choose>
      <c:when test="${sessionScope.__LOGIN_USER__.autr eq 1003 or exprsDt lt now}">
        <div class="no-sub-wrapper">
          <div class="sub-alert">현재 이용중인 이용권이 없습니다.</div>
          <a href="/blgr/pay/subscribe">
            <div class="go-sub-page">이용권 구매로 이동</div>
          </a>
        </div>
      </c:when>
      <c:otherwise>
        <div class="sub-wrapper">
          <div class="current-sub">현재 이용중인 이용권</div>
          <div class="sub-info-box">
            {/* <div class="">블로그 관리 ${subInfo.cdNm} 이용권</div> */}

            <div class="sub-info-bottom">
              {/* <div class="expire-date">만료일 : ${subInfo.expireDate}</div> */}
              <a href="/blgr/pay/subscribe">
                {" "}
                <div class="go-expand-page">연장하기</div>{" "}
              </a>
            </div>
          </div>
        </div>
      </c:otherwise>
    </c:choose>
  );
}
