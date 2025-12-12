import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  fetchGetBaseReportInfo,
  fetchCreateReport,
} from "../../http/report/reportFetch";
import { UserContext } from "../../contexts/UserContext";

export default function ReportWrite() {
  const { state } = useLocation();
  const targetUsrId = state?.targetUsrId;
  const { user } = useContext(UserContext);
  const myUsrId = user?.usrId;
  const [reportBaseInfo, setReportBaseInfo] = useState(null);
  const [formData, setFormData] = useState({
    rptTitle: "",
    rptRsn: "",
    rptCn: "",
  });
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("useEffect ");
    if (!targetUsrId) return;

    fetchGetBaseReportInfo(targetUsrId)
      .then((res) => {
        console.log("API 응답:", res);
        setReportBaseInfo(res);
      })
      .catch((err) => {
        console.error("신고글 조회 오류", err);
      });
  }, [targetUsrId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
    e.target.value = ""; // 같은 파일 재선택 가능하도록
  };

  const handleFileRemove = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const onClickBack = () => {
    navigate(-1);
  };

  const onClickSubmit = async () => {
    // 유효성 검사
    if (!formData.rptTitle.trim()) {
      alert("신고 제목을 입력해주세요.");
      return;
    }
    if (!formData.rptRsn) {
      alert("신고 사유를 선택해주세요.");
      return;
    }
    if (!formData.rptCn.trim()) {
      alert("신고 내용을 입력해주세요.");
      return;
    }

    try {
      const submitData = new FormData();
      submitData.append("rptTitle", formData.rptTitle);
      submitData.append("rptedUsrId", targetUsrId);
      submitData.append("rptRsn", formData.rptRsn);
      submitData.append("rptCn", formData.rptCn);
      submitData.append("rptrUsrId", myUsrId);

      files.forEach((file) => {
        submitData.append("file", file);
      });

      await fetchCreateReport(submitData);
      alert("신고가 접수되었습니다.");
      navigate("/report");
    } catch (err) {
      console.error("신고 제출 오류", err);
      alert("신고 제출 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="chat-main">
      <div className="content-box-c content-box-r">
        <div className="report-input">
          <label className="report-title">
            신고 제목 <span className="require-mark">*</span>
          </label>
          <input
            className="report-input-tag ttl"
            id="rptTitle"
            name="rptTitle"
            value={formData.rptTitle}
            onChange={handleInputChange}
          />
        </div>

        <div className="report-input">
          <label className="report-title">
            신고 대상 <span className="require-mark">*</span>
          </label>
          <input
            className="report-input-tag"
            id="rptedUsrId"
            name="rptedUsrId"
            value={reportBaseInfo?.targetName || ""}
            disabled
          />
          <input
            type="hidden"
            id="rptedUsrIdHidden"
            name="rptedUsrId"
            value={reportBaseInfo?.targetId || ""}
          />
        </div>

        <div className="report-input">
          <label className="report-title">
            신고 사유 <span className="require-mark">*</span>
          </label>
          <select
            id="rptRsn"
            name="rptRsn"
            value={formData.rptRsn}
            onChange={handleInputChange}
          >
            <option value="">선택</option>
            {reportBaseInfo?.rptCategory.map((category) => (
              <option key={category.cdId} value={category.cdId}>
                {category.cdNm}
              </option>
            ))}
          </select>
        </div>

        <div className="report-input">
          <label className="report-title">
            신고 내용 <span className="require-mark">*</span>
          </label>
          <textarea
            className="report-input-tag text textarea-c"
            id="rptCn"
            name="rptCn"
            value={formData.rptCn}
            onChange={handleInputChange}
          ></textarea>
        </div>

        <div className="report-input">
          <label className="report-title">자료 첨부 </label>
          <div style={{ position: "relative" }}>
            <input
              type="file"
              id="reportFiles"
              className="fileInput"
              name="file"
              multiple
              onChange={handleFileChange}
              style={{
                opacity: 0,
                position: "absolute",
                pointerEvents: "none",
              }}
            />
            <label
              htmlFor="reportFiles"
              style={{
                display: "inline-block",
                padding: "5px 10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                cursor: "pointer",
                backgroundColor: "#f8f8f8",
              }}
            >
              {files.length > 0 ? `${files.length}개 파일 선택됨` : "파일 선택"}
            </label>
          </div>
          <div className="fileList" style={{ display: "flex" }}>
            {files.map((file, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: "10px",
                  marginTop: "4px",
                }}
              >
                <span>{file.name}</span>
                <button
                  type="button"
                  onClick={() => handleFileRemove(index)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "18px",
                    color: "#999",
                    padding: "0",
                    marginLeft: "8px",
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="btn-flex">
          <div className="btn-back" onClick={onClickBack}>
            돌아가기
          </div>
          <div className="btn-report" onClick={onClickSubmit}>
            신고하기
          </div>
        </div>
      </div>
    </div>
  );
}
