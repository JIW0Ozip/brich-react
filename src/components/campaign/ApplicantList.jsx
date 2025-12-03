export default function ApplicantList({ children }) {
  return <div>{children}</div>;
}

ApplicantList.header = function ApplicantHeader({
  rcrtEndDt,
  adoptCount,
  rcrtPrsnn,
}) {
  return (
    <>
      <div className="campaign-title">
        <div>캠페인 신청자</div>
        <span className="enddate">~{rcrtEndDt}</span>
      </div>

      <div className="id-search">
        <input type="text" placeholder="ID를 입력하세요." />
        <img src="/img/Search.png" />
      </div>

      <div className="list-header grid-list-header list-applicant">
        <div>
          신뢰도
          <img
            className="sort asc"
            data-sort-type="PNLT_CNT"
            src="/img/arrow-bottom.png"
          />
        </div>
        <div>블로거</div>
        <div>
          평균 방문자 수
          <img
            className="sort desc"
            data-sort-type="AVRG_VSTR_CNT"
            src="/img/arrow-bottom.png"
          />
        </div>
        <div>
          이웃 수
          <img
            className="sort desc"
            data-sort-type="BLG_NGHBR_CNT"
            src="/img/arrow-bottom.png"
          />
        </div>
        <div>
          스크랩 수
          <img
            className="sort desc"
            data-sort-type="SCRP_CNT"
            src="/img/arrow-bottom.png"
          />
        </div>
        <div>
          전체 방문자 수
          <img
            className="sort desc"
            data-sort-type="TTL_VSTR_CNT"
            src="/img/arrow-bottom.png"
          />
        </div>
        <div>
          채택
          <span className="adopt-count">{adoptCount}</span> /{" "}
          <span className="total-adopt-count">{rcrtPrsnn}</span>
          <img
            className="sort desc"
            data-sort-type="ADPT_YN"
            src="/img/arrow-bottom.png"
          />
        </div>
      </div>
    </>
  );
};

ApplicantList.item = function applicantItem({
  pnltCnt,
  cmpnPstAdptId,
  logId,
  usrId,
  blgAddrs,
  avrgVstrCnt,
  blgNghbrCnt,
  scrpCnt,
  ttlVstrCnt,
  sttsCd,
}) {
  return (
    <>
      <div className="grid-list-header list-applicant applicant">
        <div>
          {/* <c:choose>
            <c:when test="${applicant.userInfo.pnltCnt eq 0}"> */}
          <img src="/img/pnt_0.png" />
          {/* </c:when>
            <c:when test="${applicant.userInfo.pnltCnt eq 1}">
              <img src="/img/pnt_1.png" />
            </c:when>
            <c:otherwise>
              <img src="/img/pnt_2.png" />
            </c:otherwise>
          </c:choose> */}
        </div>
        <div className="user">
          <div className="logId" data-cmpn-apply-id={cmpnPstAdptId}>
            {logId}
            <button
              type="button"
              name="blog-detail-info"
              data-blog-id={usrId}
              data-blog-name={logId}
            >
              !
            </button>
          </div>
          <div>
            <a href={blgAddrs} target="_blank">
              {blgAddrs}
            </a>
          </div>
        </div>
        <div>{avrgVstrCnt}</div>
        <div>{blgNghbrCnt}</div>
        <div>{scrpCnt}</div>
        <div>{ttlVstrCnt}</div>
        {/* <c:choose>
          <c:when test="${applicantList.campaignInfo.sttsCd eq '2006'}">
            <c:choose>
              <c:when test="${applicant.adptYn eq 'Y'}"> */}
        <button type="button" name="adopt" className="button_50_30 adopted">
          채택
        </button>
        {/* </c:when>
              <c:otherwise>
                <button
                  type="button"
                  name="adopt"
                  class="button_50_30 unadopted"
                >
                  채택
                </button>
              </c:otherwise>
            </c:choose>
          </c:when>
          <c:otherwise>
            <button type="button" name="adopt" class="button_50_30 disabled">
              채택
            </button>
          </c:otherwise>
        </c:choose> */}
      </div>
    </>
  );
};
