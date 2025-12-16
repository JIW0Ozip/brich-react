import { useContext, useEffect, useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import AdminCampaignTab from "./AdminCampaignTab.jsx";
import { CampaignContext } from "../../../contexts/CampaignContext.jsx";
import {
  fetchGetAdminCampaignDetail,
  fetchGetApplicants,
} from "../../../http/admin/campaign/adminCampaignFetch.js";
import ApplicantList from "../../campaign/applicant/ApplicantList.jsx";
import StyledPaginator from "../../common/StyledPaginator.jsx";
import paginatorStyle from "../../common/Paginator.module.css";
import "@/styles/admin/admin_campaign_detail.css";

function AdminApplicantHeader({
  rcrtEndDt,
  onSort,
  onSearch,
  // adptCnt,
  // rcrtPrsnn,
}) {
  const keywordRef = useRef();

  const [sort, setSort] = useState({
    PNLT_CNT: "asc",
    AVRG_VSTR_CNT: "desc",
    BLG_NGHBR_CNT: "desc",
    SCRP_CNT: "desc",
    TTL_VSTR_CNT: "desc",
    ADPT_YN: "desc",
  });

  const [changeKey, setChangeKey] = useState();

  const onOrderChangeHandler = (col) => {
    setChangeKey(col);
    setSort((prev) => ({
      ...prev, // 기존 정렬 상태 유지
      [col]: prev[col] === "asc" ? "desc" : "asc",
    }));
  };

  useEffect(() => {
    // changeKey가 null이 아닐 때만 onSort 호출
    if (changeKey) {
      onSort({ col: changeKey, ord: sort[changeKey] });
    }
  }, [sort, onSort, changeKey]);

  return (
    <>
      <div>
        <div className="campaign-title">
          <div>캠페인 신청자</div>
          <span className="enddate">~{rcrtEndDt}</span>
          {/* 채택 인원 표시 */}
          <span className="adopt-count">
            {/* 채택 인원: {adptCnt} / {rcrtPrsnn} */}
          </span>
        </div>

        <div className="id-search">
          <input type="text" placeholder="ID를 입력하세요." ref={keywordRef} />
          <img
            src="/img/Search.png"
            onClick={onSearch.bind(this, keywordRef)}
            alt="Search"
          />
        </div>

        <div className="list-header grid-list-header list-applicant">
          {/* 신뢰도 */}
          <div onClick={onOrderChangeHandler.bind(this, "PNLT_CNT")}>
            신뢰도
            <img
              className={sort["PNLT_CNT"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>

          {/* 블로거 정보 */}
          <div>블로거 정보</div>

          {/* 전체 방문자 수 */}
          <div onClick={onOrderChangeHandler.bind(this, "TTL_VSTR_CNT")}>
            전체 방문자 수
            <img
              className={sort["TTL_VSTR_CNT"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>

          {/* 평균 방문자 수 */}
          <div onClick={onOrderChangeHandler.bind(this, "AVRG_VSTR_CNT")}>
            평균 방문자 수
            <img
              className={sort["AVRG_VSTR_CNT"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>

          {/* 이웃 수 */}
          <div onClick={onOrderChangeHandler.bind(this, "BLG_NGHBR_CNT")}>
            이웃 수
            <img
              className={sort["BLG_NGHBR_CNT"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>

          {/* 스크랩 수 */}
          <div onClick={onOrderChangeHandler.bind(this, "SCRP_CNT")}>
            스크랩 수
            <img
              className={sort["SCRP_CNT"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>

          {/* 채택 여부 */}
          <div onClick={onOrderChangeHandler.bind(this, "ADPT_YN")}>
            채택 여부
            {/* <span class="total-adpt-yn"></span> 는 CSS로 처리될 가능성이 높음 */}
            <img
              className={sort["ADPT_YN"]}
              src="/img/arrow-bottom.png"
              alt="sort"
            />
          </div>
        </div>
      </div>
    </>
  );
}

function AdminApplicantItem({
  cmpnPstAdptId,
  usrId,
  logId,
  blgAddrs,
  avrgVstrCnt,
  blgNghbrCnt,
  scrpCnt,
  ttlVstrCnt,
  adptYn,
  pnltCnt,
}) {
  // 신청자 블로그 지수 모달 핸들러 (TODO: merge 하고 테스트 필요할 듯)
  const handleBlogDetailClick = () => {
    const url = `/blog-info?usrId=${usrId}&logId=${logId}`;
    const name = `유저 정보`;
    const option = `width=900, height=400, left=300, top=300, resizable=no`;

    window.open(url, name, option);
  };

  return (
    <div className="grid-list-header list-applicant applicant">
      {/* 신뢰도 */}
      <div>
        {pnltCnt === 0 && <img src="/img/pnt_0.png" alt="PNT 0" />}
        {pnltCnt === 1 && <img src="/img/pnt_1.png" alt="PNT 1" />}
        {pnltCnt === 2 && <img src="/img/pnt_2.png" alt="PNT 2" />}
      </div>

      {/* 블로거 정보 */}
      <div className="user">
        <div className="logId" data-cmpn-apply-id={cmpnPstAdptId}>
          {logId}
          <button
            type="button"
            name="blog-detail-info"
            data-blog-id={usrId}
            data-blog-name={logId}
            onClick={handleBlogDetailClick}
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

      {/* 전체 방문자 수 */}
      <div>{ttlVstrCnt}</div>

      {/* 평균 방문자 수 */}
      <div>{avrgVstrCnt}</div>

      {/* 이웃 수 */}
      <div>{blgNghbrCnt}</div>

      {/* 스크랩 수 */}
      <div>{scrpCnt}</div>

      {/* 채택 여부 */}
      <div className="adpt-yn">
        <div>{adptYn}</div>
      </div>
    </div>
  );
}

export default function AdminCampaignApplicant() {
  const { cmpnId } = useParams();
  const campaignInfo = useContext(CampaignContext);

  const [applicantData, setApplicantData] = useState(null);
  const [sortCol, setSortCol] = useState("");
  const [order, setOrder] = useState("");
  const [pageNo, setPageNo] = useState(0);
  const [keyword, setKeyword] = useState("");

  const onClickSortHandler = useCallback(({ col, ord }) => {
    setSortCol(col);
    setOrder(ord);
    setPageNo(0);
  }, []);

  const onClickMovePageHandler = useCallback((pNo) => {
    setPageNo(pNo);
  }, []);

  const onClickSearchHandler = useCallback((newKeyword) => {
    setKeyword(newKeyword);
    setPageNo(0);
  }, []);

  // 데이터 Fetch
  useEffect(() => {
    // cmpnId가 없으면 실행하지 않음
    if (!cmpnId) return;

    (async () => {
      try {
        // Context 초기화 (캠페인 상세 정보)
        const detail = await fetchGetAdminCampaignDetail({ cmpnId });

        console.log("AdminCampaignApplicant - detail: ", detail);
        campaignInfo.init(detail);

        // 신청자 목록 Fetch
        const fetchResult = await fetchGetApplicants({
          cmpnId,
          sortCol,
          order,
          pageNo,
          searchKeyword: keyword,
        });

        setApplicantData({
          // 1. campaignInfo: body 내부의 campaignInfo를 저장
          campaignInfo: fetchResult.body.campaignInfo,

          // 2. list: body 내부의 applicantList를 list라는 이름으로 매핑하여 저장
          list: fetchResult.body.applicantList,

          // 3. paginator: fetchResult 객체 최상위의 paginator를 저장
          paginator: fetchResult.paginator,

          // (선택) adoptCount 등 body의 다른 필드가 필요한 경우:
          adoptCount: fetchResult.body.adoptCount,
        });
      } catch (e) {
        console.error("캠페인 신청자/상세 정보 로드 오류:", e);

        setApplicantData({ list: [], paginator: null, campaignInfo: null });
      }
    })();
  }, [cmpnId, sortCol, order, pageNo, keyword]);

  if (!applicantData) {
    return (
      <div className="campaign-wrapper">
        <AdminCampaignTab />
        <div className="campaign-detail-wrapper">
          <div className="loading-message">신청자 목록을 로드 중입니다...</div>
        </div>
      </div>
    );
  }

  const campaignInfoBody = applicantData.campaignInfo;
  const paginator = applicantData.paginator;
  const list = applicantData.list;

  const safeList = list || [];
  const safePaginator = paginator;

  return (
    <div className="campaign-wrapper">
      <AdminCampaignTab />

      <div className="campaign-list-wrapper">
        <div className="cmpn-top-area">
          {/* 상단 제목 영역 */}
          <div className="cmpn-title flex-space-between"></div>
          <div className="cmpn-title-offrCn">{campaignInfoBody?.offrCn}</div>
          <div className="cmpn-title-person flex-space-between">
            {/* <div>
              신청자 {campaignInfoBody?.adptCnt} / 모집 인원{" "}
              {campaignInfoBody?.rcrtPrsnn}
            </div> */}
          </div>
        </div>

        <div className="cmpn-bottom-area">
          {/* cmpn-content-area css 겹쳐서 뺌 */}
          <div className="cmpn-content-area-admin full-width">
            <ApplicantList>
              <AdminApplicantHeader
                rcrtEndDt={campaignInfoBody?.rcrtEndDt}
                adptCnt={campaignInfoBody?.adptCnt}
                rcrtPrsnn={campaignInfoBody?.rcrtPrsnn}
                onSort={onClickSortHandler}
                onSearch={onClickSearchHandler}
              />
              {safeList.length > 0 ? (
                safeList.map((blogger) => (
                  <AdminApplicantItem
                    key={blogger.cmpnPstAdptId}
                    cmpnPstAdptId={blogger.cmpnPstAdptId}
                    logId={blogger.userInfo.logId}
                    usrId={blogger.userInfo.usrId}
                    blgAddrs={blogger.userInfo.blgAddrs}
                    avrgVstrCnt={blogger.userInfo.avrgVstrCnt}
                    blgNghbrCnt={blogger.userInfo.blgNghbrCnt}
                    scrpCnt={blogger.userInfo.scrpCnt}
                    ttlVstrCnt={blogger.userInfo.ttlVstrCnt}
                    adptYn={blogger.adptYn}
                    pnltCnt={blogger.userInfo.pnltCnt}
                  />
                ))
              ) : (
                <div className="no-data-message">조회된 신청자가 없습니다.</div>
              )}
            </ApplicantList>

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
        </div>
      </div>
    </div>
  );
}
