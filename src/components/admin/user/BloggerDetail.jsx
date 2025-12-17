import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGetBlogCategoryList } from "../../../http/admin/user/adminUserFetch";

export default function BloggerDetail({
  userInfo,
  setModifiedData,
  isModify,
  openCrtfctnModal,
  onAreaResetClick,
}) {
  console.log("-BloggerDetail 렌더링 완료");

  // 블로그 전체 카테고리
  const [blogCategory, setBlogCategory] = useState([]);

  // 블로그 전체 카테고리 받아오는 fetch
  useEffect(() => {
    if (isModify) {
      (async () => {
        try {
          const fetchResult = await fetchGetBlogCategoryList();
          setBlogCategory(fetchResult);
        } catch (err) {
          console.log("블로그 전체 카테고리 로딩 실패: ", err);
        }
      })();
    } else {
      return;
    }
  }, [isModify]);

  // 수정 항목들의 onChange 이벤트 발생 시 실행
  const categoryChangeHandler = (event) => {
    const { value, checked } = event.target; // value: cdId

    // UserDetail의 setModifiedData에 콜백 함수 전달 ==> usrBlgCtg만 업데이트
    setModifiedData((prev) => {
      // 기존 카테고리 복사 (빈 배열은 에러 때문에... 방어 용도)
      let newCategories = [...(prev.usrBlgCtg || [])];

      if (checked) {
        newCategories.push({
          cdId: value,
          cdNm: event.target.getAttribute("data-cd-nm"), // 여기를 지운다는 말
        });
      } else {
        // 체크 해제 시 해당 카테고리 제거
        newCategories = newCategories.filter((ctg) => ctg.cdId !== value);
      }

      return {
        ...prev, // prev === UserDetail.localModifedData
        usrBlgCtg: newCategories,
      };
    });
  };

  return (
    <>
      <div className="detail-row">
        <div className="detail-key">진행 중인 캠페인 수</div>
        <div className="detail-value">{userInfo?.cmpnProgressCnt || "-"}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">진행 중인 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo?.cmpnProgressList?.length > 0 ? (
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
        <div className="detail-value">{userInfo?.cmpnCompletedCnt || "-"}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">완료한 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo?.cmpnCompletedList?.length > 0 ? (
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
        {userInfo?.sbscrptnExprsDt ? (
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
            defaultValue={userInfo?.blgAddrs}
            readOnly
          />
          <button
            type="button"
            className="blog-crtfctn-active-btn"
            onClick={openCrtfctnModal}
          >
            수동 인증
          </button>
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">최근 블로그 인증일</div>
        {userInfo?.rcntBlgCrtfctnDt ? (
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
          {!isModify ? (
            <>
              {/* 반복 필요 */}
              {userInfo?.usrAr?.length > 0 ? (
                userInfo.usrAr.map((area) => (
                  <span key={area.cdId}>[{area.cdNm}]&nbsp;</span>
                ))
              ) : (
                <span>-</span>
              )}
            </>
          ) : (
            // 회원 지역 설정 모달 필요
            <>
              <div>
                {userInfo?.usrAr.map((area) => (
                  <span key={area.cdId}>[{area.cdNm}]&nbsp;</span>
                ))}
              </div>
              <button type="button" onClick={onAreaResetClick}>
                지역 선택
              </button>
            </>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">블로그 카테고리</div>
        <div className="detail-value">
          {!isModify ? (
            <>
              {/* 반복 필요 */}
              {userInfo?.usrBlgCtg?.length > 0 ? (
                userInfo.usrBlgCtg.map((category) => (
                  <span key={category.cdId}>[{category.cdNm}]&nbsp;</span>
                ))
              ) : (
                <span>-</span>
              )}
            </>
          ) : (
            // 수정 모드
            blogCategory.map((category) => (
              <span key={category.cdId}>
                <input
                  type="checkbox"
                  name="blogcategory"
                  id={`category-${category.cdId}`}
                  value={category.cdId}
                  data-cd-nm={category.cdNm}
                  checked={userInfo?.usrBlgCtg?.some(
                    (selectedCategory) =>
                      selectedCategory.cdId === category.cdId
                  )}
                  onChange={categoryChangeHandler}
                />
                <label htmlFor={`category-${category.cdId}`}>
                  {category.cdNm}
                </label>
                &nbsp;
              </span>
            ))
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">평균 방문자 수</div>
        <div className="detail-value">{userInfo?.avrgVstrCnt || "-"}</div>
      </div>

      <div className="detail-row">
        <div className="detail-key">블로그 이웃 수</div>
        <div className="detail-value">{userInfo?.blgNghbrCnt || "-"}</div>
      </div>

      <div className="detail-row last-row">
        <div className="detail-key">스크랩 수</div>
        <div className="detail-value">{userInfo?.scrpCnt || "-"}</div>
      </div>
    </>
  );
}
