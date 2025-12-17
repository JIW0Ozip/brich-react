import "@/styles/admin/admin_detail.css";
import { useContext, useState, useEffect } from "react";
import { UserContext } from "../../../contexts/UserContext";
import { useParams } from "react-router-dom";
import {
  fetchGetReportDetail,
  fetchReportPenaltyProcess,
} from "../../../http/admin/report/adminReportFetch.js";
import { handleFileDownload } from "../../../common/fileDownload.js";

export default function AdminReportDetail() {
  console.log("AdminReportDetail 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    login();
  }

  // 관리자 usrId
  const CURRENT_ADMIN_ID = user?.usrId;

  // URL 파라미터
  const { rptId } = useParams();

  // 신고 정보
  const [reportInfo, setReportInfo] = useState({});

  // 신고 처리 옵션 상태
  const [penaltyOption, setPenaltyOption] = useState("");

  // 로딩 및 에러 상태
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 작업 처리 로딩 상태
  const [isProcessing, setIsProcessing] = useState(false);

  // 신고 상세 정보 가져오는 fetch
  useEffect(() => {
    if (!rptId) {
      setError("신고 ID가 유효하지 않습니다.");
      setLoading(false);
      return;
    }

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const fetchResult = await fetchGetReportDetail(rptId);
        setReportInfo(fetchResult);
        // console.log("AdminReportDetail: ", fetchResult);
      } catch (err) {
        setError("신고 상세 정보를 불러오는 데 실패했습니다: " + err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [rptId, reportInfo.prcnYn]);

  // 라디오 버튼 선택 시 상태 업데이트
  const handleOptionChange = (event) => {
    setPenaltyOption(event.target.value);
  };

  // 신고 처리 (기각/경고/정지) 버튼 클릭 핸들러
  const handlePenaltyProcess = async () => {
    if (!penaltyOption) {
      alert("처리 유형을 선택해 주세요.");
      return;
    }

    // 신고 대상 회원의 징계 횟수를 가져와 사용
    const currentPenaltyCount = reportInfo.pnltCnt;

    let penaltyKeyword = "";
    let needsConfirmation = true;

    switch (penaltyOption) {
      case "dismiss":
        penaltyKeyword = "기각";
        needsConfirmation = false;
        break;
      case "warning":
        penaltyKeyword = "경고";
        needsConfirmation = false;
        if (currentPenaltyCount >= 2) {
          // 누적 2회 이상일 경우 (경고 시 영구 정지 처리)
          if (
            !confirm(
              `해당 회원의 징계 누적 횟수는 ${currentPenaltyCount}회로, 경고 시 영구 정지 처리됩니다.\n계속 진행하시겠습니까?`
            )
          ) {
            return; // 사용자가 취소
          }
        } else {
          // 일반 경고 (1회 누적)
          if (
            !confirm(
              "해당 사용자에게 경고를 1회 누적시킵니다.\n경고는 처리 일자 기준 1달간 유지됩니다.\n계속 진행하시겠습니까?"
            )
          ) {
            return; // 사용자가 취소
          }
        }
        break;
      case "ban":
        penaltyKeyword = "영구 정지";
        if (
          !confirm("영구 정지는 되돌릴 수 없습니다.\n계속 진행하시겠습니까?")
        ) {
          return; // 사용자가 취소
        }
        break;
      default:
        return;
    }

    if (needsConfirmation) {
      if (!confirm(`해당 신고 건을 [${penaltyKeyword}] 처리하시겠습니까?`)) {
        return;
      }
    }

    setIsProcessing(true);
    setError(null);

    try {
      const requestData = {
        adminId: CURRENT_ADMIN_ID,
        rptId: rptId,
        rptedUsrId: reportInfo.rptedUsrId, // 신고 대상
        penaltyOption: penaltyOption,
        penaltyKeyword: penaltyKeyword,
      };

      const isSuccess = await fetchReportPenaltyProcess(rptId, requestData);

      if (isSuccess) {
        alert(
          `해당 신고 건은 [${penaltyKeyword}] 처리되었습니다.\n처리한 관리자: ${CURRENT_ADMIN_ID}`
        );
        location.reload();
      } else {
        // isSuccess가 false인 경우 (DB 처리 실패 등)
        throw new Error("신고 처리에 실패했습니다.");
      }
    } catch (err) {
      const errorMessage =
        err.message || "처리 중 알 수 없는 오류가 발생했습니다.";
      setError(errorMessage);
      alert(`처리 실패: ${errorMessage}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 로딩/에러 상태 처리
  if (loading) {
    return (
      <div className="wrapper">
        <div className="loading-msg">신고 상세 정보를 불러오는 중입니다...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="wrapper">
        <div className="error-msg" style={{ color: "red" }}>
          {error}
        </div>
      </div>
    );
  }

  if (!reportInfo) {
    return (
      <div className="wrapper">
        <div className="empty-msg">해당 신고 정보를 찾을 수 없습니다.</div>
      </div>
    );
  }

  // 파일 목록이 유효한지 확인
  // FileVO 리스트에 실제 파일 ID가 있는 항목이 있는지 확인
  const hasValidReportFile = reportInfo.fileList?.some((file) => file.flId);
  const isProcessed = reportInfo.prcnYn === "Y";

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">신고 상세</div>
        <div className="detail-container">
          <div className="detail-info">
            {/* 신고한 회원 */}
            <div className="detail-row">
              <div className="detail-key">신고한 회원</div>
              <div className="detail-value">{reportInfo.rptrLogId}</div>
            </div>

            {/* 신고 대상 */}
            <div className="detail-row">
              <div className="detail-key">신고 대상</div>
              <div className="detail-value">{reportInfo.rptedLogId}</div>
            </div>

            {/* 신고 대상의 징계 횟수 */}
            <div className="detail-row">
              <div className="detail-key">신고 대상 징계 횟수</div>
              <div className="detail-value">{reportInfo.pnltCnt}</div>
            </div>

            {/* 신고 제목 */}
            <div className="detail-row">
              <div className="detail-key">신고 제목</div>
              <div className="detail-value">{reportInfo.rptTitle}</div>
            </div>

            {/* 신고 일시 */}
            <div className="detail-row">
              <div className="detail-key">신고 일시</div>
              <div className="detail-value">{reportInfo.crtDt}</div>
            </div>

            {/* 신고 사유 (카테고리) */}
            <div className="detail-row">
              <div className="detail-key">신고 사유</div>
              <div className="detail-value">{reportInfo.cdNm}</div>
            </div>

            {/* 신고 내용 */}
            <div className="detail-row">
              <div className="detail-key">신고 내용</div>
              <div className="detail-value">{reportInfo.rptCn}</div>
            </div>

            {/* 첨부 파일 */}
            <div className="detail-row">
              <div className="detail-key">첨부 파일</div>
              <div className="detail-value">
                {hasValidReportFile ? (
                  <div className="file-list-container">
                    {reportInfo.fileList
                      .filter((file) => file.flId) // flId가 유효한 파일만 필터링
                      .map((reportFileList) => (
                        <a
                          key={reportFileList.flId}
                          data-fl-grp-id={reportFileList.flGrpId}
                          data-fl-id={reportFileList.flId}
                          title="클릭하여 해당 파일 다운로드"
                          className="file-download-link"
                          onClick={() =>
                            handleFileDownload(rptId, reportFileList)
                          }
                        >
                          <span className="file-item">
                            &#128196; {reportFileList.flNm}
                          </span>
                        </a>
                      ))}
                  </div>
                ) : (
                  <span>-</span>
                )}
              </div>
            </div>

            {/* 처리 여부 */}
            <div className="detail-row">
              <div className="detail-key">처리 여부</div>
              <div className="detail-value">{reportInfo.prcnYn}</div>
            </div>

            {/* 처리 일시/내용 */}
            <div className={`detail-row ${isProcessed ? "last-row" : ""}`}>
              <div className="detail-key">
                {isProcessed ? "처리 일시" : "처리 내용"}
              </div>
              <div className="detail-value">
                {isProcessed ? reportInfo.prcnDt : "미처리"}
              </div>
            </div>
          </div>

          {/* 처리 버튼 그룹 */}
          {!isProcessed && (
            <div className="btn-group">
              <div className="penalty-options">
                <label htmlFor="dismiss">기각</label>
                <input
                  type="radio"
                  id="dismiss"
                  name="penalty-option"
                  className="option_item"
                  value="dismiss"
                  onChange={handleOptionChange}
                  checked={penaltyOption === "dismiss"}
                />

                <label htmlFor="warning">경고</label>
                <input
                  type="radio"
                  id="warning"
                  name="penalty-option"
                  className="option_item"
                  value="warning"
                  onChange={handleOptionChange}
                  checked={penaltyOption === "warning"}
                />

                <label htmlFor="ban">정지</label>
                <input
                  type="radio"
                  id="ban"
                  name="penalty-option"
                  className="option_item"
                  value="ban"
                  onChange={handleOptionChange}
                  checked={penaltyOption === "ban"}
                />
              </div>

              <button
                type="button"
                className="control-btn penalty-btn"
                onClick={handlePenaltyProcess}
                disabled={isProcessing}
              >
                {isProcessing ? "처리 중..." : "처리"}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
