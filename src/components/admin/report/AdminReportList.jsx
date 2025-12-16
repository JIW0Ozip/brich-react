import "@/styles/admin/admin_list.css";
import { useEffect, useState } from "react";
import { fetchGetReportList } from "../../../http/admin/report/adminReportFetch.js";
import { Link } from "react-router-dom";

export default function AdminReportList() {
  console.log("AdminReportList 렌더링 완료");

  // 리스트 상태
  const [reportList, setReportList] = useState([]);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 신고 목록 가져오는 fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetReportList();
        setReportList(fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 로딩 중일 경우
  if (loading) {
    return (
      <div className="loading-msg">전체 신고 목록을 불러오는 중입니다...</div>
    );
  }

  // 에러일 경우
  if (error) {
    return (
      <div className="error-msg" style={{ color: "red" }}>
        데이터 로딩 실패: {error}
      </div>
    );
  }

  // 데이터 비었을 경우
  if (reportList.length === 0) {
    return <div className="empty-msg">조회된 신고 목록이 없습니다.</div>;
  }
  return (
    <>
      <div className="wrapper">
        <div className="admin-title">신고 관리</div>

        <div className="container">
          <div className="list-tbl grid-6">
            <div className="list-row grid-header">
              <div className="cell">신고 회원</div>
              <div className="cell">신고 제목</div>
              <div className="cell">카테고리</div>
              <div className="cell">신고 일시</div>
              <div className="cell">처리 여부</div>
              <div className="cell">처리 일시</div>
            </div>

            {reportList.map((reportInfo) => (
              <div className="list-row" key={reportInfo.rptId}>
                <div className="cell">{reportInfo.logId}</div>
                <div className="cell">
                  <Link to={`/admin/report-detail/${reportInfo.rptId}`}>
                    {reportInfo.rptFlGrpId !== null &&
                      reportInfo.rptFlGrpId !== "" && <>&#128196;</>}
                    {reportInfo.rptTitle}
                  </Link>
                </div>
                <div className="cell">{reportInfo.cdNm}</div>
                <div className="cell">{reportInfo.crtDt}</div>
                <div className="cell">{reportInfo.prcnYn}</div>
                <div className="cell">{reportInfo.prcnDt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
