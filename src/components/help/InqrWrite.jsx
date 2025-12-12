import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HelpTab from "./HelpTab";
import {
  fetchGetInqrCategory,
  fetchCreateInqr,
} from "../../http/inqr/inqrFetch";
import { UserContext } from "../../contexts/UserContext";

export default function InqrWrite() {
  const { user } = useContext(UserContext);
  const usrId = user?.usrId;

  const [category, setCategory] = useState([]);
  const [formData, setFormData] = useState({
    inqrTitle: "",
    inqrCtg: "",
    inqrCn: "",
  });
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGetInqrCategory()
      .then((res) => {
        console.log("API 응답:", res);
        // res가 배열인지 확인
        if (Array.isArray(res)) {
          setCategory(res);
        } else if (res.category && Array.isArray(res.category)) {
          setCategory(res.category);
        } else {
          console.error("카테고리 데이터 형식 오류:", res);
          setCategory([]);
        }
      })
      .catch((err) => {
        console.error("카테고리 조회 오류", err);
        setCategory([]);
      });
  }, []);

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
    e.target.value = "";
  };

  const handleFileRemove = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const onClickSubmit = async () => {
    // 유효성 검사
    if (!formData.inqrTitle.trim()) {
      alert("문의 제목을 입력해주세요.");
      return;
    }
    if (!formData.inqrCtg) {
      alert("문의 유형을 선택해주세요.");
      return;
    }
    if (!formData.inqrCn.trim()) {
      alert("문의 내용을 입력해주세요.");
      return;
    }

    try {
      const submitData = new FormData();
      submitData.append("inqrTitle", formData.inqrTitle);
      submitData.append("inqrCtg", formData.inqrCtg);
      submitData.append("inqrCn", formData.inqrCn);
      submitData.append("inqrUsrId", usrId);

      files.forEach((file) => {
        submitData.append("file", file);
      });

      await fetchCreateInqr(submitData);
      alert("문의가 접수되었습니다.");
      navigate("/help");
    } catch (err) {
      console.error("문의 제출 오류", err);
      alert("문의 제출 중 오류가 발생했습니다.");
    }
  };

  return (
    <>
      <HelpTab />
      <div className="chat-main inqr-page">
        <div className="content-box-c inqr-page">
          <div className="report-input">
            <label className="report-title inqr-page">
              문의 제목 <span className="require-mark">*</span>
            </label>
            <input
              className="report-input-tag ttl"
              id="inqrTitle"
              name="inqrTitle"
              value={formData.inqrTitle}
              onChange={handleInputChange}
            />
          </div>

          <input type="hidden" name="inqrUsrId" value={usrId} />

          <div className="report-input">
            <label className="report-title">
              문의 유형 <span className="require-mark">*</span>
            </label>
            <select
              id="inqrCtg"
              name="inqrCtg"
              value={formData.inqrCtg}
              onChange={handleInputChange}
            >
              <option value="">선택</option>
              {category.map((cat) => (
                <option key={cat.cdId} value={cat.cdId}>
                  {cat.cdNm}
                </option>
              ))}
            </select>
          </div>

          <div className="report-input">
            <label className="report-title">
              문의 내용 <span className="require-mark">*</span>
            </label>
            <textarea
              className="report-input-tag text textarea-c"
              id="inqrCn"
              name="inqrCn"
              value={formData.inqrCn}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div className="report-input">
            <label className="report-title">자료 첨부</label>
            <div style={{ position: "relative" }}>
              <input
                type="file"
                id="inqrFiles"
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
                htmlFor="inqrFiles"
                style={{
                  display: "inline-block",
                  padding: "5px 10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  cursor: "pointer",
                  backgroundColor: "#f8f8f8",
                }}
              >
                {files.length > 0
                  ? `${files.length}개 파일 선택됨`
                  : "파일 선택"}
              </label>
            </div>
            <div className="fileList">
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
            <div className="btn-submit" onClick={onClickSubmit}>
              제출하기
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
