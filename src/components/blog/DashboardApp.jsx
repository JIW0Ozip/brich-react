import { useContext, useEffect, useState, useMemo, useRef } from "react";
import "../../styles/blog/dashboard.css";
import { fetchDashboardData } from "../../http/blog/blogFetch";
import { UserContext } from "../../contexts/UserContext";
import { Link } from "react-router-dom";
import {
  AreaChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Chart } from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";

export default function DashboardApp() {
  const [dashboardData, setDashboardData] = useState(null);
  const { user } = useContext(UserContext);
  const [expirePage, setExpirePage] = useState(0);
  const expirePageSize = 5;

  useEffect(() => {
    if (!user?.usrId) return;
    const fetchData = async () => {
      try {
        console.log("Fetching dashboard data for user:", user?.usrId);
        const data = await fetchDashboardData(user?.usrId);
        setDashboardData(data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, [user?.usrId]);

  console.log(dashboardData);
  const recentIndex = dashboardData?.currentIndex;
  // Normalize server response shapes: some endpoints return { list: [...] } and some return an array directly
  const getArray = (v) => {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    if (Array.isArray(v.list)) return v.list;
    return [];
  };

  const expireArray = getArray(dashboardData?.responseExpireSoonlistVO);
  const recommendArray = getArray(dashboardData?.recommendedCampaignList);
  const appliedArray =
    dashboardData?.responseCampaignListVO.responseCampaignList || [];
  console.log(
    "expireArray:",
    expireArray,
    "recommendArray:",
    recommendArray,
    "appliedArray:",
    appliedArray
  );

  const expireTotalPages = Math.ceil(expireArray.length / expirePageSize);
  const expirePagedItems = expireArray.slice(
    expirePage * expirePageSize,
    expirePage * expirePageSize + expirePageSize
  );
  console.log("blogIndexList:", dashboardData?.blogIndexList);
  console.log("appliedArray:", appliedArray);
  const truncate = (str, max = 28) =>
    typeof str === "string" && str.length > max
      ? str.slice(0, max) + "..."
      : str;

  return (
    <div className="dashboard-container">
      <div className="title">Dashboard</div>

      <div className="grid">
        <div className="dashboard-section campaign-section">
          <div className="dashboard-title">마감임박 캠페인</div>
          <div className="dashboard-detail">
            곧 마감되는 캠페인이에요! 서둘러 신청하세요.
          </div>

          {/* Pagination states */}
          {/** 위쪽에 선언했어야 함: 
        const [expirePage, setExpirePage] = useState(0);
        const expirePageSize = 5;
        const expireTotalPages = Math.ceil(expireArray.length / expirePageSize);
        const expirePagedItems = expireArray.slice(expirePage * expirePageSize, expirePage * expirePageSize + expirePageSize);
  */}

          <table className="expire-table table">
            <tbody id="expire-table-body">
              <Pagination
                items={expireArray}
                pageSize={5}
                renderItem={(item, idx) => (
                  <tr className="expire-row" key={item.cmpnId}>
                    <td>
                      <Link
                        to={`/campaigndetail/${item.cmpnId}`}
                        className="btn-view"
                      >
                        <span aria-label="캠페인 상세보기" role="img"></span>
                      </Link>
                      <span className="cmpn-title">
                        {truncate(item.cmpnTitle)}
                      </span>
                    </td>
                    <td className="expire">마감 {item.rcrtEndDt}일 전</td>
                    <td className="right-align">{item.offrPrc} 원</td>
                  </tr>
                )}
              />
            </tbody>
          </table>
        </div>
        <div className="dashboard-section campaign-section">
          <div className="dashboard-title">추천 캠페인</div>
          <div className="dashboard-detail">채택 확률이 높은 캠패인입니다!</div>
          <table className="recommend-table table">
            <tbody id="recommend-table-body">
              {recommendArray.length > 0 ? (
                recommendArray.map((item) => (
                  <tr className="recommend-row" key={item.cmpnId}>
                    <td>
                      <Link
                        to={`/campaigndetail/${item.cmpnId}`}
                        className="btn-view"
                      />
                      <span className="cmpn-title">
                        {truncate(item.cmpnTitle)}
                      </span>
                    </td>
                    <td className="right-align">{item.offrPrc} 원</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    표시할 캠페인 없음
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <jsp:include page="/WEB-INF/views/layout/paginator-simple.jsp">
            <jsp:param name="havePrevPageGroup" value="true" />
            <jsp:param name="pageNo" value="1" />
            <jsp:param name="haveNextPageGroup" value="true" />
          </jsp:include>
        </div>
        <div className="dashboard-section golden-keyword-section">
          <div className="section-header">
            <div className="dashboard-title">핵심 황금 키워드</div>
          </div>
          <div className="dashboard-detail">
            추천 키워드 중 경쟁률이 낮고, 상위 노출 가능성이 높음
          </div>

          <GoldenKeywordChart dashboardData={dashboardData} />
        </div>
        <div className="dashboard-section blog-index-section">
          <div className="section-header">
            <div className="dashboard-title">내 블로그 지수</div>

            <button
              id="blog-index-detail"
              data-user-id="${sessionScope.__LOGIN_USER__.usrId}"
              className="dashboard-detail-btn"
            >
              자세히 보기
            </button>
          </div>
          <div className="dashboard-detail">
            ※블로그 지수는 포스트 등록 후 5일 후 집계됩니다.
          </div>

          <div id="blog-index-modal" className="modal">
            <div className="modal-content">
              <span className="close">&times;</span>
              <h3>블로그 상세 통계 </h3>

              <div className="table-container">
                <table id="blog-detail-table" border="1">
                  <thead></thead>
                  <tbody></tbody>
                </table>
              </div>
            </div>
          </div>
          <div>
            현재 블로그 지수: <span className="blog-index">{recentIndex}</span>
          </div>
          <BlogIndexChart dashboardData={dashboardData} />
        </div>
        <div className="dashboard-title">
          <div className="section-header">신청한 캠페인</div>
          <div className="dashboard-detail">내가 신청한 캠페인 목록</div>

          <div className="applied-list" data-page-size="4" data-max-pages="4">
            <div className="flex-column js-applied-items">
              {appliedArray.length > 0 ? (
                appliedArray.map((campaign) => (
                  <Link
                    to={`/campaigndetail/${campaign.cmpnId}`}
                    key={campaign.cmpnId}
                  >
                    <div className="flex-row submit-area">
                      {campaign?.fileVoList?.[0]?.flPth ? (
                        <img
                          className="cmpn-image cmpn-image1"
                          src={` /file/1234/${campaign.flGrpId}/${campaign.fileVoList[0].flId}`}
                        />
                      ) : (
                        <img
                          className="cmpn-image cmpn-image1"
                          src=" /img/logo.png"
                        />
                      )}
                      <div className="flex-column submit-title-area">
                        <div className="submit-lo">
                          {/* {campaign.parentArea} */}
                        </div>
                        <div className="submit-title">
                          {truncate(campaign.cmpnTitle)}
                        </div>
                      </div>
                      <div className="submit-stts">채택 전</div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="no-data">표시할 캠페인 없음</div>
              )}
            </div>

            <div className="applied-page-nav">
              <button type="button" className="applied-prev" aria-label="이전">
                ‹
              </button>
              <span className="applied-page-indicator">
                <b className="applied-page-now">1</b> /{" "}
                <span className="applied-page-total">1</span>
              </span>
              <button type="button" className="applied-next" aria-label="다음">
                ›
              </button>
            </div>
          </div>
        </div>
        <div className="dashboard-section daily-visitor-section">
          <div className="section-header">
            <div className="dashboard-title">나의 블로그 방문자 수</div>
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
          <DailyVisitorChart dashboardData={dashboardData} />
        </div>
      </div>
    </div>
  );
}

function DailyVisitorChart({ dashboardData }) {
  const getArray = (v) => {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    if (Array.isArray(v.list)) return v.list;
    return [];
  };

  const daily14 = getArray(
    dashboardData?.dailyVisitorsResult ??
      dashboardData?.dailyVisitorList ??
      dashboardData?.responseDailyVisitorListVO
  );

  const labels = daily14.map((r) => r.vstDt);
  const counts = daily14.map((r) => Number(r.vstrCnt ?? 0));

  const half = Math.floor(counts.length / 2);
  const lastWeekLabels = labels.slice(0, half);
  const lastWeekCounts = counts.slice(0, half);
  const recentWeekLabels = labels.slice(half);
  const recentWeekCounts = counts.slice(half);

  const len = Math.min(recentWeekLabels.length, recentWeekCounts.length);
  const chartData = Array.from({ length: len }).map((_, i) => ({
    date: recentWeekLabels[i],
    lastWeek: lastWeekCounts[i] ?? 0,
    recentWeek: recentWeekCounts[i] ?? 0,
  }));

  if (chartData.length === 0) {
    return <div className="no-data">표시할 방문자 데이터 없음</div>;
  }

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis tick={false} axisLine={false} />
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />

          <Bar
            name="지난 주 방문자 수"
            dataKey="lastWeek"
            fill="lightgray"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            name="최근 1주 방문자 수"
            dataKey="recentWeek"
            fill="#00C7E2"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function BlogIndexChart({ dashboardData }) {
  const data = dashboardData?.blogIndexList ?? [];
  return (
    <div style={{ width: "100%", maxWidth: 600 }}>
      <ResponsiveContainer width="100%" aspect={1.618}>
        <AreaChart
          data={data}
          margin={{ top: 20, right: 20, bottom: 5, left: 0 }}
        >
          <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
          <Area
            type="monotone"
            dataKey="ovllBlgIndx"
            stroke="#00B8A9"
            strokeWidth={2}
            fill="#b8e2dfff"
            name="전체 블로그 지수"
          />
          <Area
            type="monotone"
            dataKey="indxValAvg5d"
            stroke="#7B61FF"
            strokeWidth={2}
            fill="#f3eefc"
            name="최근 블로그 지수"
          />
          <XAxis dataKey="statDt" />
          <YAxis
            width="auto"
            label={{ value: "블로그 지수", position: "insideLeft", angle: -90 }}
            domain={["auto", "auto"]}
          />
          <Tooltip />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function GoldenKeywordChart({ dashboardData }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const getArray = (v) => {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    if (Array.isArray(v.list)) return v.list;
    return [];
  };

  const goldenKeywordList = useMemo(() => {
    return getArray(
      dashboardData?.goldenKeywordList ??
        dashboardData?.goldenKeywordListVO ??
        dashboardData?.responseGoldenKeywordListVO
    );
  }, [dashboardData]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    if (!goldenKeywordList || goldenKeywordList.length === 0) return;

    const bubbleCtx = canvas.getContext("2d");

    const colors = [
      "rgba(255, 99, 132, 0.6)",
      "rgba(54, 162, 235, 0.6)",
      "rgba(255, 206, 86, 0.6)",
      "rgba(75, 192, 192, 0.6)",
      "rgba(153, 102, 255, 0.6)",
    ];

    const cols = 5;
    const rows = Math.ceil((goldenKeywordList.length * 3) / cols);
    const cellWidth = 100 / cols;
    const cellHeight = 100 / rows;
    const xPadding = cellWidth / 2;
    const yPadding = cellHeight / 2;

    const canvasWidth = 600;
    const canvasHeight = canvas.clientHeight || 300;

    let row = 0;
    let col = 0;

    const datasets = goldenKeywordList.map((item, index) => {
      const dataPoints = [];
      const baseColor = colors[index % colors.length];

      const values = [item.value1, item.value2, item.value3];

      values.forEach((val) => {
        if (!val) return;

        const fontSize = Math.min(16, 10 + String(val).length * 0.8);
        const r = Math.max(fontSize * 1.3, 35 + Math.random() * 10);

        const xMargin = (r / canvasWidth) * 100;
        const yMargin = (r / canvasHeight) * 100;

        const x = Math.min(
          100 - xMargin,
          Math.max(
            xMargin,
            col * cellWidth +
              xPadding +
              (Math.random() - 0.5) * (cellWidth * 0.4)
          )
        );

        const y = Math.min(
          100 - yMargin,
          Math.max(
            yMargin,
            row * cellHeight +
              yPadding +
              (Math.random() - 0.5) * (cellHeight * 0.4)
          )
        );

        dataPoints.push({ x, y, r, label: String(val) });

        col++;
        if (col >= cols) {
          col = 0;
          row++;
        }
      });

      return {
        label: item.cdNm ?? `그룹 ${index + 1}`,
        data: dataPoints,
        backgroundColor: baseColor,
        borderColor: baseColor.replace("0.6", "1"),
        borderWidth: 1,
      };
    });

    chartRef.current = new Chart(bubbleCtx, {
      type: "bubble",
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: 0 },
        animation: { duration: 1000, easing: "easeOutCubic" },
        plugins: {
          datalabels: {
            color: "#fff",
            font: { weight: "bold", size: 14 },
            formatter: (v) => v.label,
            clip: false,
          },
          legend: {
            position: "top",
            labels: { boxWidth: 20, padding: 15 },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${ctx.raw.label}`,
            },
          },
        },
        scales: {
          x: { display: false, min: 0, max: 100 },
          y: { display: false, min: 0, max: 100 },
        },
      },
      plugins: [ChartDataLabels],
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [goldenKeywordList]);

  return (
    <div style={{ width: "100%", height: 320 }}>
      {goldenKeywordList.length === 0 ? (
        <div className="no-data">표시할 키워드 없음</div>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  );
}
function Pagination({ items = [], pageSize = 5, renderItem, colSpan = 3 }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(items.length / pageSize);

  const pagedItems = items.slice(page * pageSize, page * pageSize + pageSize);

  useEffect(() => {
    // Reset to first page when the items array changes,
    // but schedule asynchronously to avoid synchronous state update in effect.
    const id = setTimeout(() => setPage(0), 0);
    return () => clearTimeout(id);
  }, [items]);

  return (
    <>
      {/* 아이템 렌더링 */}
      {pagedItems.length > 0 ? (
        pagedItems.map((item, idx) => renderItem(item, idx))
      ) : (
        <tr>
          <td colSpan={colSpan} className="no-data">
            표시할 데이터 없음
          </td>
        </tr>
      )}

      {/* Prev / Next */}
      {totalPages > 1 && (
        <tr>
          <td colSpan={colSpan}>
            <div className="simple-paginator">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
                disabled={page === 0}
              >
                ‹
              </button>
              <span style={{ margin: "0 8px" }}>
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
                disabled={page === totalPages - 1}
              >
                ›
              </button>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
