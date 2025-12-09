import { useEffect, useState } from "react";
import { fetchGetReportDetail } from "../../http/report/reportFetch";
import { useNavigate, useParams } from "react-router-dom";
import { handleFileDownload } from "../../common/fileDownload";

export default function ReportView() {
  const [reportDetail, setReportDetail] = useState(null);
  const { reportId } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    console.log("useEffect ");
    if (!reportId) return;

    fetchGetReportDetail(reportId)
      .then((res) => {
        console.log("API 응답:", res);
        setReportDetail(res.body);
      })
      .catch((err) => {
        console.error("신고글 조회 오류", err);
      });
  }, [reportId]);

  const onClickMove = () => {
    navigate(-1);
  };

  return (
    <div className="chat-main">
      <div className="content-box">
        <div className="report-input">
          <label className="report-title">신고 제목</label>
          <input
            className="report-input-tag ttl view-detail"
            id="rptTitle"
            name="rptTitle"
            value={reportDetail?.rptTitle}
            disabled
          />
        </div>
        {/* TODO ROLE에따른 컬럼 구분  */}
        <div className="report-input">
          <label className="report-title">신고 대상</label>

          <input
            className="report-input-tag view-detail"
            id="rptedUsrId"
            name="rptedUsrId"
            value={reportDetail?.rptedUsrNm}
            disabled
          />

          <input
            className="report-input-tag view-detail"
            id="rptedUsrId"
            name="rptedUsrId"
            value={reportDetail?.rptedUsrCmpny}
            disabled
          />

          <input
            type="hidden"
            id="rptedUsrIdHidden"
            name="rptedUsrId"
            value={reportDetail?.rptedUsrId}
          />
        </div>

        <div className="report-input">
          <label className="report-title">신고 사유</label>{" "}
          <select id="rptRsn" name="rptRsn" disabled>
            <option value="">{reportDetail?.rptRsnNm}</option>
          </select>
        </div>

        <div className="report-input">
          <label className="report-title">신고 내용</label>
          <textarea
            className="report-input-tag text view-detail"
            id="rptCn"
            name="rptCn"
            disabled
            defaultValue={reportDetail?.rptCn}
          ></textarea>
        </div>
        <div className="report-input">
          <label className="report-title">첨부한 자료</label>
          {reportDetail?.fileList && reportDetail.fileList.length > 0 ? (
            reportDetail.fileList.map((fileItem, index) => (
              <a
                key={index}
                className="report-file"
                onClick={() => handleFileDownload(reportDetail.rptId, fileItem)}
              >
                {fileItem.flNm || `첨부파일_${index + 1}`}
              </a>
            ))
          ) : (
            <div className="no-report-file">없음</div>
          )}
        </div>

        <div className="btn-flex">
          <div className="btn-back" onClick={onClickMove}>
            신고 내역으로
          </div>
        </div>
      </div>
    </div>
  );
}
