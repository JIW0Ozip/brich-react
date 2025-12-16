import React, { useState, useEffect } from "react";
import { fetchGetCampaignList } from "../../http/chat/chatFetch.js";
import { Link, useNavigate } from "react-router-dom";

export default function CampaignList() {
  const navigate = useNavigate();
  const [currentFilter, setCurrentFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [campaigns, setCampaigns] = useState([]);
  const [pageInfo, setPageInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  console.log("currentPage", currentPage);

  useEffect(() => {
    loadCampaignList("all", 0);
  }, []);

  const loadCampaignList = async (filter, pageNo) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchGetCampaignList({
        status: filter,
        pageNo: pageNo,
      });
      const result = response.body;
      setCampaigns(result.campaignList || []);
      setPageInfo(result);
    } catch (error) {
      console.error("캠페인 목록 로드 실패:", error);
      setError(error.message);
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  // 필터 변경
  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
    setCurrentPage(0);
    loadCampaignList(filter, 0);
  };

  // 캠페인으로 링크 클릭 시 이벤트 전파 방지
  const handleLinkClick = (e) => {
    e.stopPropagation();
  };

  // 페이지 변경
  const handlePageChange = (pageNo) => {
    setCurrentPage(pageNo);
    loadCampaignList(currentFilter, pageNo);
  };

  // 캠페인 클릭
  const handleCampaignClick = (cmpnId) => {
    navigate("/chat/rooms", { state: { cmpnId } });
  };

  // 페이지네이션 렌더링
  const renderPagination = () => {
    if (!pageInfo || pageInfo.pageCount === 0) {
      return null;
    }

    const lastPageIndex = pageInfo.pageCount - 1;
    const actualGroupEndPage = Math.min(pageInfo.groupEndPageNo, lastPageIndex);
    const pages = [];

    // 이전 그룹 버튼
    if (pageInfo.havePrevPageGroup) {
      pages.push(
        <span
          key="prev-group"
          className="page-prev-group"
          onClick={() => handlePageChange(pageInfo.prevGroupStartPageNo)}
        >
          &lt;&lt;
        </span>
      );
    }

    // 페이지 번호들 (실제 존재하는 페이지만)
    for (let i = pageInfo.groupStartPageNo; i <= actualGroupEndPage; i++) {
      pages.push(
        <span
          key={i}
          className={`page-item ${i === pageInfo.pageNo ? "active" : ""}`}
          onClick={() => handlePageChange(i)}
        >
          {i + 1}
        </span>
      );
    }

    // 다음 그룹 버튼
    if (pageInfo.haveNextPageGroup) {
      pages.push(
        <span
          key="next-group"
          className="page-next-group"
          onClick={() => handlePageChange(pageInfo.nextGroupStartPageNo)}
        >
          &gt;&gt;
        </span>
      );
    }

    return pages;
  };

  return (
    <div className="chat-main">
      <div className="content-box-c">
        <div className="content-title">캠페인 목록</div>

        {/* 필터 버튼 */}
        <div className="progress-check">
          <div
            className="progress all"
            onClick={() => handleFilterChange("all")}
            style={
              currentFilter === "all"
                ? { borderBottom: "3px solid #000" }
                : { borderBottom: "0" }
            }
          >
            전체
          </div>
          <div
            className="progress on"
            onClick={() => handleFilterChange("ongoing")}
            style={
              currentFilter === "ongoing"
                ? { borderBottom: "3px solid #000" }
                : { borderBottom: "0" }
            }
          >
            진행중
          </div>
          <div
            className="progress end"
            onClick={() => handleFilterChange("end")}
            style={
              currentFilter === "end"
                ? { borderBottom: "3px solid #000" }
                : { borderBottom: "0" }
            }
          >
            종료된
          </div>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div
            className="error-message"
            style={{ color: "red", padding: "10px" }}
          >
            {error}
          </div>
        )}

        {/* 캠페인 목록 */}
        <div className="content-list">
          {campaigns.length > 0 ? (
            campaigns.map((item) => (
              <div
                key={item.cmpnId}
                className="campaign-content-item"
                data-campaign-id={item.cmpnId}
                onClick={() => handleCampaignClick(item.cmpnId)}
              >
                <div className="campaign-item">
                  <div className="campaign-title-c">{item.cmpnTitle}</div>
                  {item.sttsCd === "2009" && (
                    <div className="campaign-status end">종료</div>
                  )}
                </div>
                <Link
                  to="/campaign/main/detail"
                  state={{ cmpnId: item?.cmpnId }}
                  className="campaign-link"
                  onClick={handleLinkClick}
                >
                  캠페인으로
                </Link>
              </div>
            ))
          ) : loading ? (
            <div className="loading"></div>
          ) : (
            <div className="no-data">캠페인이 없습니다.</div>
          )}
        </div>

        {/* 페이지네이션 */}
        <div className="page-list">{renderPagination()}</div>
      </div>
    </div>
  );
}
