import { useRef, useState } from "react";
import { fetchUpdateCompanyInfo } from "../../http/user/userFetch";
import { useNavigate } from "react-router-dom";

export default function OAuthAdvertiserRegist() {
  const navigate = useNavigate();
  const createRef = useRef({
    cmpny: undefined,
    file: undefined,
  });

  // 각 필드에 한번이라도 입력했는지
  const [touched, setTouched] = useState({
    cmpny: false,
    file: false,
  });

  // 에러 메시지 상태
  const [errors, setErrors] = useState({
    cmpny: "",
    file: "",
  });

  // 파일 목록 상태
  const [fileList, setFileList] = useState([]);

  // 파일 변경 핸들러
  const handleFileChange = () => {
    const files = createRef.current.file?.files;
    if (files && files.length > 0) {
      const newFileList = Array.from(files).map((file, index) => ({
        id: Date.now() + index,
        file: file,
        name: file.name,
      }));
      setFileList(newFileList);
      setTouched((prev) => ({ ...prev, file: true }));

      const error = validateField("file", files);
      setErrors((prev) => ({ ...prev, file: error }));
    }
  };

  // 파일 삭제 핸들러
  const handleFileRemove = (fileId) => {
    const newFileList = fileList.filter((item) => item.id !== fileId);
    setFileList(newFileList);

    const dataTransfer = new DataTransfer();
    newFileList.forEach((item) => {
      dataTransfer.items.add(item.file);
    });

    if (createRef.current.file) {
      createRef.current.file.files = dataTransfer.files;
    }

    // 유효성 검사 업데이트
    const error = validateField("file", dataTransfer.files);
    setErrors((prev) => ({ ...prev, file: error }));
  };

  // 필드별 유효성 검사
  const validateField = (fieldName, value) => {
    let error = "";

    switch (fieldName) {
      case "cmpny":
        if (!value?.trim()) {
          error = "사업자명을 입력해주세요.";
        }
        break;

      case "file":
        if (!value || value.length === 0) {
          error = "사업자 등록증을 첨부해주세요.";
        }
        break;

      default:
        break;
    }

    return error;
  };

  // 입력 변경 처리
  const handleChange = (fieldName) => {
    let value;
    if (fieldName === "file") {
      value = createRef.current.file?.files;
      if (value && value.length > 0) {
        setTouched((prev) => ({ ...prev, [fieldName]: true }));
      }
    } else {
      value = createRef.current[fieldName]?.value;
      setTouched((prev) => ({ ...prev, [fieldName]: true }));
    }

    if (touched[fieldName] || value) {
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  // 전체 폼 유효성 검사
  const validateForm = () => {
    const newErrors = {
      cmpny: validateField("cmpny", createRef.current.cmpny?.value),
      file: validateField("file", createRef.current.file?.files),
    };

    setErrors(newErrors);
    setTouched({
      cmpny: true,
      file: true,
    });
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const onClickSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append("cmpny", createRef.current.cmpny?.value);

      if (createRef.current.file?.files?.length > 0) {
        Array.from(createRef.current.file.files).forEach((file) => {
          formData.append("file", file);
        });
      }

      const res = await fetchUpdateCompanyInfo(formData);
      console.log(res);
      if (res) {
        alert("회원가입 신청이 완료되었습니다.");
        navigate("/login");
      }
    } catch (err) {
      console.error("등록 오류:", err);
    }
  };

  return (
    <div className="regist-wrapper">
      <div className="regist-header">Brich</div>
      <div className="regist-main">
        <form
          method="post"
          encType="multipart/form-data"
          className="user-regist-form"
        >
          <div className="input-flex">
            <label htmlFor="company" className="require cmpny-name">
              사업자명 <span className="require-mark">*</span>
            </label>
            <input
              type="text"
              id="company"
              name="cmpny"
              placeholder="사업자명을 입력해주세요"
              ref={(element) => (createRef.current.cmpny = element)}
              onChange={() => handleChange("cmpny")}
            />
            {touched.cmpny && errors.cmpny && (
              <span className="error-message">{errors.cmpny}</span>
            )}
          </div>

          <div className="file-input-flex">
            <label htmlFor="fileInput" className="require">
              사업자 등록증 <span className="require-mark">*</span>
            </label>
            <input
              id="fileInput"
              type="file"
              name="file"
              multiple
              ref={(element) => (createRef.current.file = element)}
              onChange={handleFileChange}
            />
            <div id="fileList">
              {fileList.map((fileItem) => (
                <div
                  key={fileItem.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "5px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      color: "black",
                    }}
                  >
                    {fileItem.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleFileRemove(fileItem.id)}
                    style={{
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                      fontSize: "12px",
                      color: "#999",
                      padding: "0",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            {touched.file && errors.file && (
              <span className="error-message">{errors.file}</span>
            )}
          </div>

          <button type="button" className="regist-btn" onClick={onClickSubmit}>
            등록
          </button>
        </form>
      </div>
    </div>
  );
}
