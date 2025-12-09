import { useEffect, useState } from "react";
import { fetchGetReportList } from "../../http/report/reportFetch";
import { useNavigate } from "react-router-dom";
import styles from "../common/Paginator.module.css";
import StyledPaginator from "../common/StyledPaginator";

export default function ReportList() {
  const [reportList, setReportList] = useState(null);
  // const { usrId } = useParams();
  // usercontext에서 가져오는 usrId
  const usrId = "USR-20250919-000019";
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetReportList({
        usrId: usrId,
      });
      setReportList(fetchResult);
      console.log("전체 응답:", fetchResult);
      console.log("리스트:", fetchResult.body.reportList);
      console.log("검색 조건:", fetchResult.body.reportSearch);
    })();
  }, [usrId]);

  const onClickMovePageHandler = async (pageNo) => {
    const fetchResult = await fetchGetReportList({
      usrId: usrId,
      pageNo,
    });
    console.log(fetchResult);
    setReportList(fetchResult);
  };

  const handleDetailClick = (rptId) => {
    navigate(`/report/view/${rptId}`);
  };

  //로딩 전 오류 현상 방지 위해
  if (!reportList) {
    return <div>로딩 중...</div>;
  }

  const reports = reportList.body?.reportList || [];
  const searchVO = reportList.body?.reportSearch || {};

  return (
    <>
      <div className="list-head">
        <div className="f1">접수일</div>
        <div className="f2">신고 제목</div>
        <div className="f3">신고 대상</div>
        <div className="f4">처리 여부</div>
        <div className="f5">신고 내용 보기</div>
      </div>

      {reports.length === 0 ? (
        <div className="list-item white">
          <div style={{ textAlign: "center", padding: "20px", width: "100%" }}>
            신고 내역이 없습니다.
          </div>
        </div>
      ) : (
        reports.map((report) => (
          <div key={report.rptId} className="list-item white">
            <div className="f1">{report.crtDt}</div>
            <div className="f2">{report.rptTitle}</div>
            <div className="f3">{report.nm || report.cmpny}</div>
            <div className="f4">
              {report.prcnYn === "Y" ? (
                <div className="complete">완료</div>
              ) : (
                <div className="not-complete">미완료</div>
              )}
            </div>
            <div
              className="f5 detail"
              onClick={() => handleDetailClick(report.rptId)}
            >
              <span>내용 보기</span>
            </div>
          </div>
        ))
      )}

      <div className={styles.paginatorWrapper}>
        <StyledPaginator
          havePrevPageGroup={searchVO.havePrevPageGroup}
          prevGroupStartPageNo={searchVO.prevGroupStartPageNo}
          groupStartPageNo={searchVO.groupStartPageNo}
          groupEndPageNo={searchVO.groupEndPageNo}
          pageNo={searchVO.pageNo}
          haveNextPageGroup={searchVO.haveNextPageGroup}
          nextGroupStartPageNo={searchVO.nextGroupStartPageNo}
          pageCount={searchVO.pageCount}
          onMove={onClickMovePageHandler}
        />
      </div>
    </>
  );
}
