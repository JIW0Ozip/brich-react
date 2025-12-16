import { useEffect, useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import AdminCampaignTab from "./AdminCampaignTab.jsx";
import { fetchGetAdopters } from "../../../http/admin/campaign/adminCampaignFetch.js";
import StyledPaginator from "../../common/StyledPaginator.jsx";
import paginatorStyle from "../../common/Paginator.module.css";
import "@/styles/campaign/campaignmain.css";
import "@/styles/admin/admin_campaign_detail.css";
import AdminAdopters from "./AdminCampaignAdopters.module.css";
import { AdoptersPostDataModal } from "../../../ui/Modal.jsx";

// 탭, 모달 확인용 캠페인
// CMPN-20251109-800213
// CMPN-20251109-000213
// CMPN-20251109-000194
function AdminAdopterItem({
  cmpnPstAdptId,
  blgUsrId,
  logId,
  pstUrl,
  pstSttsCdNm,
  postRtrnYn,
  postSubmitChgYn,
  adoptersModalRef,
}) {
  // 반려 사유 모달
  const handleReturnReasonClick = () => {
    adoptersModalRef.current?.open({
      type: "RETURN",
      postId: cmpnPstAdptId,
      blgUsrId: blgUsrId,
      currentLogId: logId,
    });
  };

  // 재제출 이력 모달
  const handleResubmitCnClick = () => {
    adoptersModalRef.current?.open({
      type: "RESUBMIT",
      postId: cmpnPstAdptId,
      blgUsrId: blgUsrId,
      currentLogId: logId,
    });
  };

  return (
    // 'list-applicant' 클래스에 모듈 적용
    <div
      className={`grid-list-header ${AdminAdopters["list-applicant"]} applicant adopters`}
    >
      {/* 아이디 */}
      <div className="user">
        <div className="blgUsrId" data-usr-id={blgUsrId}></div>
        <div className="logId" data-post-id={cmpnPstAdptId}>
          {logId}
        </div>
      </div>
      {/* 포스팅 URL */}
      <div>
        <a href={pstUrl} target="_blank" rel="noopener noreferrer">
          {pstUrl}
        </a>
      </div>
      {/* 진행 상태 */}
      <div>{pstSttsCdNm}</div>
      {/* 반려 이력 */}
      <div>
        {postRtrnYn === "Y" ? (
          <button
            type="button"
            id="postReturnRsnBtn"
            className={`${AdminAdopters["button_50_30"]} unadopted postReturnRsnBtn`}
            onClick={handleReturnReasonClick}
          >
            자세히 보기
          </button>
        ) : (
          "-"
        )}
      </div>
      {/* 재제출 이력 */}
      <div>
        {postSubmitChgYn === "Y" ? (
          <button
            type="button"
            id="postReSubmitCnBtn"
            className={`${AdminAdopters["button_50_30"]} unadopted postReSubmitCnBtn`}
            onClick={handleResubmitCnClick}
          >
            자세히 보기
          </button>
        ) : (
          "-"
        )}
      </div>
    </div>
  );
}

/**
 * 메인 컴포넌트
 */
export default function AdminCampaignAdopters() {
  const { cmpnId } = useParams();

  // const campaignInfoContext = useContext(CampaignContext);

  const [adopterData, setAdopterData] = useState(null);
  const [sortCol, setSortCol] = useState("");
  const [order, setOrder] = useState("");
  const [pageNo, setPageNo] = useState(0);
  const [keyword, setKeyword] = useState("");

  const keywordRef = useRef(null);

  // 모달 ref
  const adoptersModalRef = useRef(null);

  // Header의 정렬 상태 관리
  const [sort, setSort] = useState({
    LOG_ID: "", // 아이디
    PST_URL: "desc", // 포스팅 URL
    PST_STTS_CD: "desc", // 진행 상태
  });

  // 정렬 핸들러
  const onOrderChangeHandler = useCallback((col) => {
    setSort((prev) => {
      const newOrder = prev[col] === "asc" ? "desc" : "asc";
      setSortCol(col);
      setOrder(newOrder);
      setPageNo(0); // 정렬 시 페이지 초기화
      return { ...prev, [col]: newOrder };
    });
  }, []);

  // 페이지 이동 핸들러
  const onClickMovePageHandler = useCallback((pNo) => {
    setPageNo(pNo);
  }, []);

  // 검색 핸들러
  const onClickSearchHandler = useCallback(() => {
    setKeyword(keywordRef.current.value);
    setPageNo(0); // 검색 시 페이지 초기화
  }, []);

  // 데이터 Fetch
  useEffect(() => {
    if (!cmpnId) return;

    (async () => {
      try {
        const fetchResult = await fetchGetAdopters({
          cmpnId,
          sortCol,
          order,
          pageNo,
          searchKeyword: keyword,
        });

        // AdoptApp.jsx와 JSP의 구조를 참고하여 데이터 상태 설정
        setAdopterData({
          list: fetchResult.body.adopterList,
          paginator: fetchResult.paginator,
          campaignInfo: fetchResult.body.campaignInfo, // 캠페인 정보
          adopterCount: fetchResult.body.adopterCount, // 총 채택자 수
          postApproveCount: fetchResult.body.postApproveCount, // 완료된 인원 수
        });
      } catch (e) {
        console.error("캠페인 채택자 목록 로드 오류:", e);
        setAdopterData({
          list: [],
          paginator: null,
          campaignInfo: null,
          adopterCount: 0,
          postApproveCount: 0,
        });
      }
    })();
  }, [cmpnId, sortCol, order, pageNo, keyword]);

  if (!adopterData) {
    return (
      <div className="campaign-wrapper">
        <AdminCampaignTab cmpnId={cmpnId} />
        <div className="campaign-list-wrapper">
          <div className="loading-message">채택자 목록을 로드 중입니다...</div>
        </div>
      </div>
    );
  }

  const campaignInfo = adopterData.campaignInfo;
  const safeList = adopterData.list || [];
  const safePaginator = adopterData.paginator;

  // TODO 해당 페이지에서 새로고침 하면 신청자/채택자 탭 사라짐, props 넘겨서 체크해도 안 됨... (AdminCampaignTab)
  return (
    <div className="campaign-wrapper">
      {/* 탭 포함 */}
      <AdminCampaignTab
        cmpnId={cmpnId}
        cmpnTitle={campaignInfo?.cmpnTitle}
        sttsCd={campaignInfo?.sttsCd}
      />

      <div className="campaign-list-wrapper">
        {/* 캠페인 제목/마감일 */}
        <div className="campaign-title">
          <div>캠페인 채택자</div>
          <span className="enddate">~{campaignInfo?.rcrtEndDt}</span>
        </div>
        {/* 상단 통계/검색 영역 */}
        <div className={AdminAdopters["table-top-item"]}>
          {/* 총 명수/완료 명수 */}
          <span className={AdminAdopters["posting-approve-adopter-count"]}>
            총 {adopterData.adopterCount || 0}명 중{" "}
            {adopterData.postApproveCount || 0}명 완료
          </span>
          <div className="id-search">
            <input
              type="text"
              placeholder="ID를 입력하세요."
              ref={keywordRef}
            />
            <img
              src="/img/Search.png"
              alt="Search"
              onClick={onClickSearchHandler}
            />
          </div>
        </div>
        {/* 리스트 헤더 */}
        <div
          className={`list-header grid-list-header ${AdminAdopters["list-applicant"]}`}
        >
          <div onClick={() => onOrderChangeHandler("LOG_ID")}>
            아이디
            <img
              className={sort["LOG_ID"] || ""}
              data-sort-type="LOG_ID"
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>
          <div onClick={() => onOrderChangeHandler("PST_URL")}>
            포스팅 URL
            <img
              className={sort["PST_URL"] || ""}
              data-sort-type="PST_URL"
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>
          <div onClick={() => onOrderChangeHandler("PST_STTS_CD")}>
            진행 상태
            <img
              className={sort["PST_STTS_CD"] || ""}
              data-sort-type="PST_STTS_CD"
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>
          <div>반려 이력</div>
          <div>재제출 이력</div>
        </div>
        {/* 리스트 아이템 */}
        {safeList.length > 0 ? (
          safeList.map((adopter, index) => (
            <AdminAdopterItem
              key={`${adopter.cmpnPstAdptId}-${index}`}
              cmpnPstAdptId={adopter.cmpnPstAdptId}
              blgUsrId={adopter.blgUsrId}
              logId={adopter.logId}
              pstUrl={adopter.pstUrl}
              pstSttsCdNm={adopter.pstSttsCdNm}
              postRtrnYn={adopter.postRtrnYn}
              postSubmitChgYn={adopter.postSubmitChgYn}
              adoptersModalRef={adoptersModalRef}
            />
          ))
        ) : (
          <div className="no-data-message">조회된 채택자가 없습니다.</div>
        )}
        {/* 페이지네이션 */}
        <div className={paginatorStyle.paginatorWrapper}>
          {safePaginator && (
            <StyledPaginator
              havePrevPageGroup={safePaginator.havePrevPageGroup}
              prevGroupStartPageNo={safePaginator.prevGroupStartPageNo}
              groupStartPageNo={safePaginator.groupStartPageNo}
              groupEndPageNo={safePaginator.groupEndPageNo}
              pageNo={safePaginator.pageNo}
              haveNextPageGroup={safePaginator.haveNextPageGroup}
              nextGroupStartPageNo={safePaginator.nextGroupStartPageNo}
              pageCount={safePaginator.pageCount}
              onMove={onClickMovePageHandler}
            />
          )}
        </div>
      </div>
      <AdoptersPostDataModal modalRef={adoptersModalRef} />
    </div>
  );
}
