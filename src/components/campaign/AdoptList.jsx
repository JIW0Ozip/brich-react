export default function AdoptList({ children }) {
  return <div>{children}</div>;
}

AdoptList.header = function adoptHeader({ cmpnEndDt }) {
  return (
    <>
      <div className="campaign-title">
        <div>채택 블로거</div>
        <span className="enddate">~{cmpnEndDt}</span>
      </div>

      <div className="id-search">
        <input type="text" placeholder="ID를 입력하세요." />
        <img src="/img/Search.png" />
      </div>

      <div className="list-container">
        <div className="list-header grid-list-header list-adopt">
          <div>블로거</div>
          <div>포스팅</div>
          <div>
            상태
            <img
              className="sort desc"
              data-sort-type="PST_STTS_CD"
              src="/img/arrow-bottom.png"
            />
          </div>
          <div>마감일</div>
          <div>1:1 채팅</div>
          <div>신고</div>
        </div>
      </div>
    </>
  );
};

AdoptList.item = function adoptItem({
  cmpnPstAdptId,
  usrId,
  logId,
  blgAddrs,
  pstSttsCd,
  postCdNm,
  pstDdln,
  chtRmId,
}) {
  return (
    <>
      <div className="grid-list-header list-adopt applicant">
        <div className="user">
          <div
            className="logId"
            data-cmpn-apply-id={cmpnPstAdptId}
            data-user-id={usrId}
          >
            {logId}
          </div>
          <div>
            <a href={blgAddrs} target="_blank">
              {blgAddrs}
            </a>
          </div>
        </div>
        {/* <c:choose>
		                    <c:when test="${empty adopt.pstUrl}">
		                        <button className="button_50_30 disabled"">보기</button>
		                    </c:when>
		                    <c:otherwise>
		                        <button className="button_50_30 abled view-post" data-post-url="${adopt.pstUrl}" data-deny-count="${adopt.denyCount}">보기</button>
		                    </c:otherwise>
		                </c:choose> */}

        {/* <c:choose>
          <c:when test="${adopt.pstSttsCd eq '6001'}">
            <button
              type="button"
              name="postState"
              className="button_50_30 submit-before"
            >
              {postCdNm}
            </button>
          </c:when>
          <c:when test="${adopt.pstSttsCd eq '6002'}">
            <button
              type="button"
              name="postState"
              className="button_50_30 submit-check"
            >
              {postCdNm}
            </button>
          </c:when>
          <c:when test="${adopt.pstSttsCd eq '6003'}">
            <button
              type="button"
              name="postState"
              className="button_50_30 submit-deny"
            >
              {postCdNm}
            </button>
          </c:when>
          <c:when test={adopt.pstSttsCd eq '6004'}>
            <button
              type="button"
              name="postState"
              className="button_50_30 submit-approve"
            >
              {postCdNm}
            </button>
          </c:when>
        </c:choose> */}
        <div>{pstDdln}</div>
        <div>
          <a
            className="button_50_30 abled button_a_50_30 go-chat"
            href="/adv/chat/room/${adopt.chtRmId}"
            target="_blank"
          >
            채팅
          </a>
        </div>
        <div>
          <a
            className="button_50_30 button-report button_a_50_30"
            href="/report/write/${adopt.userInfo.usrId}"
            target="_blank"
          >
            신고
          </a>
        </div>
      </div>
    </>
  );
};
