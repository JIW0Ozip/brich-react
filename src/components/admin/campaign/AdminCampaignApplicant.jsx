import { useContext, useEffect, useState, useCallback } from "react";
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
import "@/styles/campaign/campaignmain.css";
import "@/styles/admin/admin_campaign_detail.css";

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
  const handleBlogDetailClick = () => {
    window.open(`/admin/blog-info/${usrId}`, "_blank");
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
          <a href={blgAddrs} target="_blank" rel="noopener noreferrer">
            {blgAddrs}
          </a>
        </div>
      </div>
      {/* 통계 정보 */}
      <div>{ttlVstrCnt}</div>
      <div>{avrgVstrCnt}</div>
      <div>{blgNghbrCnt}</div>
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
        campaignInfo.init(detail);

        // 신청자 목록 Fetch
        const fetchResult = await fetchGetApplicants({
          cmpnId,
          sortCol,
          order,
          pageNo,
          searchKeyword: keyword,
        });

        setApplicantData(fetchResult.body);
      } catch (e) {
        console.error("캠페인 신청자/상세 정보 로드 오류:", e);

        setApplicantData({ list: [], paginator: null, campaignInfo: null });
      }
    })();
  }, [cmpnId, sortCol, order, pageNo, keyword]);

  if (!applicantData) {
    return (
      <div className="main">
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
    <div className="main">
      <AdminCampaignTab />

      <div className="campaign-detail-wrapper">
        <div className="cmpn-top-area">
          {/* 상단 제목 영역 */}
          <div className="cmpn-title flex-space-between">
            <div className="cmpn-title-content">
              {campaignInfoBody?.parentArea &&
                `[ ${campaignInfoBody?.parentArea} ]`}
              {campaignInfoBody?.cmpnTitle}
            </div>
          </div>
          <div className="cmpn-title-offrCn">{campaignInfoBody?.offrCn}</div>
          <div className="cmpn-title-person flex-space-between">
            <div>
              신청자 {campaignInfoBody?.adptCnt} / 모집 인원{" "}
              {campaignInfoBody?.rcrtPrsnn}
            </div>
          </div>
        </div>

        <div className="cmpn-bottom-area">
          <div className="cmpn-content-area full-width">
            <ApplicantList>
              <ApplicantList.header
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
