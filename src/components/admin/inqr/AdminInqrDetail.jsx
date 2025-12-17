import "@/styles/admin/admin_detail.css";
import { useContext, useEffect, useRef, useState } from "react";
import { UserContext } from "../../../contexts/UserContext.jsx";
import { Link, useParams } from "react-router-dom";
import {
  fetchAnsrRegist,
  fetchGetInqrDetail,
} from "../../../http/admin/inqr/adminInqrFetch.js";
import { handleFileDownload } from "../../../common/fileDownload.js";

export default function AdminInqrDetail() {
  console.log("AdminInqrDetail 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    login();
  }

  // 관리자 usrId
  const CURRENT_ADMIN_ID = user?.usrId;

  // URL 파라미터
  const { inqrId } = useParams();

  // 문의 정보
  const [inqrInfo, setInqrInfo] = useState({});

  // 답변 입력 상태
  const [answerData, setAnswerData] = useState({
    ansrCn: "", // 답변 내용
    newFiles: [], // 새로 첨부될 파일 (File 객체 리스트)
  });

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 새로고침 상태 (강제 새로고침용)
  const [refreshKey, setRefreshKey] = useState(0);

  // 파일 Input 엘리먼트 참조
  const answerFileInputRef = useRef(null);

  // 문의 정보 가져오는 fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetInqrDetail(inqrId);
        setInqrInfo(fetchResult);
        // console.log("AdminInqrDetail fetch: ", fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [inqrId, refreshKey]);

  // 답변 내용 핸들러
  const handleAnswerCnChange = (event) => {
    setAnswerData((prev) => ({
      ...prev,
      ansrCn: event.target.value,
    }));
  };

  // 새 답변 파일 추가 핸들러
  const handleNewAnswerFileChange = (event) => {
    const files = Array.from(event.target.files);

    if (files.length === 0) {
      if (answerFileInputRef.current) {
        answerFileInputRef.current.value = "";
      }
      return;
    }

    setAnswerData((prev) => {
      const existingFiles = prev.newFiles || [];
      const updatedNewFiles = [...existingFiles, ...files];

      return {
        ...prev,
        newFiles: updatedNewFiles,
      };
    });

    if (answerFileInputRef.current) {
      answerFileInputRef.current.value = "";
    }
  };

  // 새로 첨부한 답변 파일 삭제 핸들러 (indexToRemove: 삭제시킬 파일의 번호(index))
  const handleNewAnswerFileRemove = (indexToRemove) => {
    setAnswerData((prev) => {
      const currentNewFiles = prev.newFiles || [];

      // index를 기준으로 해당 파일 객체만 제외하고 새 배열 생성
      const updatedNewFiles = currentNewFiles.filter(
        (_, index) => index !== indexToRemove
      );

      return {
        ...prev,
        newFiles: updatedNewFiles,
      };
    });
  };

  // "등록" 버튼 클릭 시
  const handleComplete = () => {
    // 등록할 내용이 비어있는지 확인
    if (!answerData.ansrCn.trim()) {
      alert("답변 내용을 입력해 주세요.");
      return;
    }

    if (!confirm("답변을 등록하시겠습니까?")) {
      return;
    }

    const formData = new FormData();

    // 텍스트 처리
    formData.append("inqrId", inqrId);
    formData.append("ansrUsrId", CURRENT_ADMIN_ID);
    formData.append("ansrCn", answerData.ansrCn);

    // 파일 처리
    if (answerData.newFiles && answerData.newFiles.length > 0) {
      answerData.newFiles.forEach((file) => {
        // 서버 VO의 필드 이름과 일치 시켜야 함.
        formData.append("files", file);
      });
    }

    handleAnsrRegist(formData);
  };

  // 답변 등록 핸들러
  const handleAnsrRegist = async (formData) => {
    try {
      const fetchResult = await fetchAnsrRegist(formData);

      alert(
        `답변 등록이 정상적으로 완료되었습니다.\n답변 등록 관리자 ID: ${CURRENT_ADMIN_ID}`
      );

      setInqrInfo(fetchResult);
      setRefreshKey((prev) => prev + 1);

      // 답변 입력 상태 초기화
      setAnswerData({
        ansrCn: "",
        newFiles: [],
      });
    } catch (err) {
      console.log("답변 등록 실패: ", err);
      alert(`답변 등록 실패: ${err.message}`);
    }
  };

  // 로딩 중일 경우
  if (loading) {
    return (
      <div className="loading-msg">전체 문의 목록을 불러오는 중입니다...</div>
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

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">문의 상세</div>
        <div className="detail-container">
          <div className="detail-grid-table">
            <div className="detail-row">
              <div className="detail-header">문의 회원</div>
              <div className="detail-content" id="inqrUsrId">
                {inqrInfo?.logId}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-header">문의 제목</div>
              <div className="detail-content" id="inqrTitle">
                {inqrInfo?.inqrVO?.inqrTitle}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-header">문의 카테고리</div>
              <div className="detail-content" id="inqrCtg">
                {inqrInfo?.cdNm}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-header">문의 일시</div>
              <div className="detail-content" id="crtDt">
                {inqrInfo?.inqrVO?.crtDt}
              </div>
            </div>

            <div className="detail-row detail-row-content">
              <div className="detail-header">문의 내용</div>
              <div className="detail-content detail-content-long" id="inqrCn">
                {inqrInfo?.inqrVO?.inqrCn}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-header">첨부 파일</div>
              <div className="detail-content" id="inqrFlGrpId">
                {/* <%-- 파일 첨부 유/무 체크 --%> */}
                {inqrInfo?.inqrFileList ? (
                  <>
                    {/* <%-- 유효한 파일이 존재할 경우: 링크 출력 --%> */}
                    {inqrInfo?.inqrFileList.map((inqrFileList) => (
                      <a
                        key={inqrFileList.flId}
                        data-fl-grp-id={inqrFileList.flGrpId}
                        data-fl-id={inqrFileList.flId}
                        title="클릭하여 해당 파일 다운로드"
                        onClick={() => handleFileDownload(inqrId, inqrFileList)}
                        className="file-link"
                      >
                        &#128196;{inqrFileList.flNm}
                      </a>
                    ))}

                    {/* <%-- 유효한 파일이 없을 경우 --%> */}
                  </>
                ) : (
                  <span>-</span>
                )}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-header">답변 여부</div>
              <div className="detail-content" id="ansrYn">
                {inqrInfo?.ansrYn}
              </div>
            </div>
          </div>
          {/* <!-- detail-grid-table End --> */}
          {/* <!-- 답변 영역 --> */}
          <div className="answer-section">
            <div className="answer-title">답변</div>
            {inqrInfo?.ansrYn === "Y" && (
              <>
                <div className="ansr-area ansr-y detail-content-box">
                  <div className="ansr-content-wrap">
                    <pre id="ansrCn">{inqrInfo?.inqrVO?.ansrCn}</pre>
                  </div>

                  {/* <%-- 파일 유/무 체크 --%> */}
                  {/* <%-- 유효한 파일이 있을 경우 출력 --%> */}
                  {inqrInfo?.ansrFileList && (
                    <div id="ansrFlGrpId" className="ansr-file-list">
                      {inqrInfo?.ansrFileList.map((ansrFiles) => (
                        <a
                          className="file-link"
                          key={ansrFiles.flId}
                          data-ansr-fl-grp-id={ansrFiles.flGrpId}
                          data-ansr-fl-id={ansrFiles.flId}
                          title="클릭하여 해당 파일 다운로드"
                          onClick={() => handleFileDownload(inqrId, ansrFiles)}
                        >
                          &#128196;{ansrFiles.flNm}
                        </a>
                      ))}
                    </div>
                  )}

                  <div id="updtDt" className="ansr-date-info">
                    {inqrInfo?.ansrDt}
                  </div>
                </div>
              </>
            )}

            {inqrInfo.ansrYn === "N" && (
              <div className="ansr-area ansr-n detail-content-box">
                <div className="ansr-input-wrap">
                  <textarea
                    id="ansr_input"
                    placeholder="답변 내용을 입력하세요."
                    value={answerData.ansrCn}
                    onChange={handleAnswerCnChange}
                  ></textarea>
                </div>
                <div className="ansr-bottom-bar">
                  {/* 새로 첨부되는 파일 목록 */}
                  <div id="newAddedFileList" className="new-file-input-list">
                    {answerData.newFiles.map((file, index) => (
                      <span
                        key={file.name + "_" + index}
                        className="file-item new-file-item"
                      >
                        {file.name}
                        {/* 새로 첨부된 파일 삭제 버튼 */}
                        <button
                          type="button"
                          className="file-remove-btn btn-remove"
                          onClick={() => handleNewAnswerFileRemove(index)}
                        >
                          X
                        </button>
                      </span>
                    ))}
                  </div>
                  {/* 파일 입력 필드 */}
                  <input
                    type="file"
                    multiple
                    className="hidden-file-input"
                    ref={answerFileInputRef}
                    onChange={handleNewAnswerFileChange}
                    style={{ display: "none" }}
                  />

                  <button
                    type="button"
                    id="addNewFileBtn"
                    className="add-new-file-btn"
                    onClick={() => answerFileInputRef.current.click()}
                  >
                    첨부 파일 +
                  </button>
                </div>

                <div className="button-area">
                  <button
                    type="button"
                    className="ansr-save-btn"
                    onClick={handleComplete}
                  >
                    등록
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
