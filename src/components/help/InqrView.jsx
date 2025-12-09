import { useLocation, useNavigate } from "react-router-dom";
import HelpTab from "./HelpTab";
import { useEffect, useState } from "react";
import { fetchGetInqrDetail } from "../../http/inqr/inqrFetch";
import { handleFileDownload } from "../../common/fileDownload";

export default function InqrView() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [inqrDetail, setInqrDetail] = useState(null);
  const inqrId = state?.inqrId;
  console.log(inqrId);

  useEffect(() => {
    if (!inqrId) return;
    fetchGetInqrDetail(inqrId)
      .then((res) => {
        console.log("API 응답:", res);
        setInqrDetail(res);
      })
      .catch((err) => {
        console.error("문의글 조회 오류", err);
      });
  }, [inqrId]);

  const onClickBack = () => {
    navigate("/help");
  };

  if (!inqrDetail) {
    return <div>로딩 중...</div>;
  }

  const inqr = inqrDetail;
  const hasAnswer = inqr.ansrCn && inqr.ansrCn !== "[NULL]";

  return (
    <>
      <HelpTab />
      <div className="chat-main inqr-page">
        <div className="content-box-c inqr-page">
          <div className="report-input">
            <label className="report-title inqr-page">
              문의 제목{" "}
              <span className="require-mark ctg">{inqr.inqrCtgNm}</span>
            </label>
            <input
              className="report-input-tag ttl"
              id="inqrTitle"
              name="rptTitle"
              value={inqr.inqrTitle || ""}
              disabled
            />
          </div>

          <div className="report-input">
            <label className="report-title">문의 내용</label>
            <textarea
              className="report-input-tag text textarea-c"
              id="inqrCn"
              name="rptCn"
              value={inqr.inqrCn || ""}
              disabled
            />
          </div>

          <div className="report-input">
            <label className="report-title">첨부한 자료</label>
            {inqr.myFile && inqr.myFile.length > 0 ? (
              <div className="fileList">
                {inqr.myFile.map((fileItem, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "10px",
                      marginTop: "4px",
                      cursor: "pointer",
                      color: "#7b61ff",
                    }}
                    onClick={() => handleFileDownload(inqrId, fileItem)}
                  >
                    <span>{fileItem.flNm}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-report-file">없음</div>
            )}
          </div>

          <hr className="seperate" />

          <div className="report-input">
            <label className="report-title">답변 내용</label>
            <textarea
              className="report-input-tag answer text"
              id="ansrCn"
              name="ansrCn"
              value={hasAnswer ? inqr.ansrCn : "답변이 없습니다."}
              disabled
            />
          </div>

          {hasAnswer && (
            <div className="report-input">
              <label className="report-title">답변 첨부 자료</label>
              {inqr.answerFile && inqr.answerFile.length > 0 ? (
                <div className="fileList">
                  {inqr.answerFile.map((fileItem, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: "10px",
                        marginTop: "4px",
                        cursor: "pointer",
                        color: "#7b61ff",
                      }}
                      onClick={() => handleFileDownload(inqrId, fileItem)}
                    >
                      <span>{fileItem.flNm}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-report-file">없음</div>
              )}
            </div>
          )}

          <div className="btn-flex">
            <div className="btn-back" onClick={onClickBack}>
              문의 내역으로
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
