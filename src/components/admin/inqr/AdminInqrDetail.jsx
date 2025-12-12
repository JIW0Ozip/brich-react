import "@/styles/admin/admin_detail.css";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/UserContext";
import { Link, useParams } from "react-router-dom";
import { fetchGetInqrDetail } from "../../../http/inqr/inqrFetch";
import { handleFileDownload } from "../../../common/fileDownload";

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

  console.log(inqrId);

  // 문의 정보
  const [inqrInfo, setInqrInfo] = useState({});

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 문의 정보 가져오는 fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetInqrDetail(inqrId);
        setInqrInfo(fetchResult);
        console.log("AdminInqrDetail fetch: ", fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [inqrId]);

  // 로딩 중일 경우
  if (loading) {
    return (
      <div classNameName="loading-msg">
        전체 문의 목록을 불러오는 중입니다...
      </div>
    );
  }

  // 에러일 경우
  if (error) {
    return (
      <div classNameName="error-msg" style={{ color: "red" }}>
        데이터 로딩 실패: {error}
      </div>
    );
  }

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">문의 상세</div>
        <div className="container">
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
                        onClick={() =>
                          handleFileDownload(inqrFileList.flGrpId, inqrFileList)
                        }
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
                          onClick={() =>
                            handleFileDownload(ansrFiles.flGrpId, ansrFiles)
                          }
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
                  ></textarea>
                </div>

                <div className="ansr-bottom-bar">
                  <button
                    type="button"
                    id="addNewFileBtn"
                    className="add-new-file-btn"
                  >
                    첨부 파일 +
                  </button>
                  <div id="newAddedFileList" className="new-file-preview"></div>
                  <div id="fileInputList"></div>
                </div>

                <div className="button-area">
                  <button type="button" className="ansr-save-btn">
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
