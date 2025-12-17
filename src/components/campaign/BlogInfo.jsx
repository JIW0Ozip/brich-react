import { useEffect, useRef, useState } from "react";
import { BlogDataDetailModal } from "../../ui/Modal";
import { BlogIndexChart, DailyVisitorChart } from "../blog/DashboardApp";
import { fetchDashboardData } from "../../http/blog/blogFetch";
import { useLocation } from "react-router-dom";
import { formatNumber } from "chart.js/helpers";

export default function BlogInfo() {
  const detailModalRef = useRef(false);

  const [dashboardData, setDashboardData] = useState(null);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const usrId = params.get("usrId");
  const logId = params.get("logId");

  useEffect(() => {
    if (!usrId) return;
    const fetchData = async () => {
      try {
        const data = await fetchDashboardData(usrId);
        setDashboardData(data);
        console.log(logId);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, [usrId]);

  const recentIndex = dashboardData?.currentIndex;
  return (
    <div class="user-detail-container">
      {/* 블로그 지수 */}
      <div class="blog-info-section">
        <div className="dashboard-section blog-index-section">
          <div className="section-header">
            <div className="dashboard-title">{logId} 블로그 지수</div>

            {/* <button
              id="blog-index-detail"
              className="dashboard-detail-btn"
              onClick={() => detailModalRef?.current?.open()}
            >
              자세히 보기
            </button> */}
          </div>
          <div className="dashboard-detail">
            ※블로그 지수는 포스트 등록 후 5일 후 집계됩니다.
          </div>
          {/* <BlogDataDetailModal modalRef={detailModalRef} /> */}

          <div>
            현재 블로그 지수: <span className="blog-index">{recentIndex}</span>
          </div>
          {dashboardData?.blogIndexList ? (
            <BlogIndexChart dashboardData={dashboardData} />
          ) : (
            <div>데이터가 존재하지 않습니다.</div>
          )}
        </div>
      </div>
      {/* 방문자 수 */}
      <div class="blog-info-section">
        <div className="dashboard-section daily-visitor-section">
          <div className="section-header">
            <div className="dashboard-title">{logId} 방문자 수</div>
          </div>

          <div id="total-visitor">
            총 방문자 수{" "}
            <span>
              <fmt:formatNumber value="${totalVisitor}" pattern="#,###" />
            </span>
          </div>
          <div id="total-visitor-modal" className="modal">
            <div className="modal-content">
              <span className="close">&times;</span>
              <h3>블로그 상세 통계 </h3>
              <div className="table-container"></div>
            </div>
          </div>
          <span className="sub-info">▲ 2.1% 지난 주 대비</span>
          <DailyVisitorChart dashboardData={dashboardData} height={400} />
        </div>
      </div>
    </div>
  );
}
