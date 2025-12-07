import { Link } from "react-router-dom";

export default function BloggerDetail({ userInfo }) {
  return (
    <>
      <div className="detail-row">
        <div className="detail-key">진행 중인 캠페인 수</div>
        <div className="detail-value">{userInfo.cmpnProgressCnt}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">진행 중인 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo.cmpnProgressList.length > 0 ? (
            userInfo.cmpnProgressList.map((campaign) => (
              <Link
                key={campaign.cmpnId}
                to={`/admin/campaign-detail/${campaign.cmpnId}`}
              >
                [{campaign.cmpnTitle}] &nbsp;
              </Link>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">완료한 캠페인 수</div>
        <div className="detail-value">{userInfo.cmpnCompletedCnt}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">완료한 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo.cmpnCompletedList.length > 0 ? (
            userInfo.cmpnCompletedList.map((campaign) => (
              <Link
                key={campaign.cmpnId}
                to={`/admin/campaign-detail/${campaign.cmpnId}`}
              >
                [{campaign.cmpnTitle}] &nbsp;
              </Link>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">구독 만료일</div>
        {userInfo.sbscrptnExprsDt ? (
          <div className="detail-value">{userInfo.sbscrptnExprsDt}</div>
        ) : (
          <div className="detail-value">-</div>
        )}
      </div>

      <div className="detail-row">
        <div className="detail-key">블로그 주소</div>
        <div className="detail-value blog-address-area">
          {/* 수정 시 사용 */}
          <input
            type="text"
            className="modify-values"
            name="blgAddr"
            defaultValue={userInfo.blgAddrs}
            readOnly
          />
          <button type="button" className="blog-crtfctn-active-btn">
            수동 인증
          </button>
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">최근 블로그 인증일</div>
        {userInfo.rcntBlgCrtfctnDt ? (
          <div className="detail-value" id="rcntBlgCrtfctnDt">
            {userInfo.rcntBlgCrtfctnDt}
          </div>
        ) : (
          <div className="detail-value" id="rcntBlgCrtfctnDt">
            -
          </div>
        )}
      </div>

      <div className="detail-row">
        <div className="detail-key">활동 지역</div>
        <div className="detail-value">
          {/* <!-- 활동 지역 수정 영역 모달 필요 (복잡한 로직은 JS에서 처리된다고 가정) --> */}
          {/* <span className="placeholder-text">[수정 로직 필요]</span>   */}

          {/* 반복 필요 */}
          {userInfo.usrAr.length > 0 ? (
            userInfo.usrAr.map((area) => (
              <span key={area.cdId}>[{area.cdNm}]&nbsp;</span>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">블로그 카테고리</div>
        <div className="detail-value">
          {/* 수정 시 fetch 및 반복 필요 */}
          {/* <input type="checkbox" className="modify-values category-checkbox" name="blogCategory" 
                          value="${categoryInfo.cdId}" />
                   <label className="category-label">${categoryInfo.cdNm}</label> */}
          {/* 반복 필요 */}
          {userInfo.usrBlgCtg.length > 0 ? (
            userInfo.usrBlgCtg.map((category) => (
              <span key={category.cdId}>[{category.cdNm}]&nbsp;</span>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">평균 방문자 수</div>
        <div className="detail-value">{userInfo.avrgVstrCnt}</div>
      </div>

      <div className="detail-row">
        <div className="detail-key">블로그 이웃 수</div>
        <div className="detail-value">{userInfo.blgNghbrCnt}</div>
      </div>

      <div className="detail-row last-row">
        <div className="detail-key">스크랩 수</div>
        <div className="detail-value">{userInfo.scrpCnt}</div>
      </div>
    </>
  );
}
