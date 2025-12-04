import { useParams } from "react-router-dom";
import "../../styles/user/regist.css";
import { useRef, useState } from "react";
import { fetchCheckId, fetchCreateUser } from "../../http/user/userFetch";
import {
  fetchCreateEmailCode,
  fetchVerifytEmailCode,
} from "../../http/email/emailFetch";

export default function SignUp() {
  const { role } = useParams("role");
  const createRef = useRef({
    logId: undefined,
    nm: undefined,
    eml: undefined,
    emailConfirm: undefined,
    cmpny: undefined,
    file: undefined,
    pswrd: undefined,
    pswrdConfirm: undefined,
    autr: undefined,
  });

  // 각 필드에 한번이라도 입력했는지
  const [touched, setTouched] = useState({
    logId: false,
    nm: false,
    eml: false,
    cmpny: false,
    file: false,
    pswrd: false,
    pswrdConfirm: false,
  });

  // 에러 메시지 상태
  const [errors, setErrors] = useState({
    logId: "",
    nm: "",
    eml: "",
    cmpny: "",
    file: "",
    pswrd: "",
    pswrdConfirm: "",
  });

  const [verify, setVerify] = useState(undefined);

  // ID 중복 체크 메시지 상태
  const [idCheckMessage, setIdCheckMessage] = useState("");
  const [idCheckType, setIdCheckType] = useState(""); // "success" 또는 "error"

  //아이디 중복 검사
  const onClickDuplicateIdCheck = async () => {
    const id = createRef.current.logId?.value;

    // ID 입력 여부 확인
    if (!id?.trim()) {
      setIdCheckMessage("아이디를 입력해주세요.");
      setIdCheckType("error");
      return;
    }

    try {
      const res = await fetchCheckId(id);

      if (res === 0) {
        setIdCheckMessage("사용가능한 아이디입니다.");
        setIdCheckType("success");
      } else if (res === 1) {
        setIdCheckMessage("이미 존재하는 아이디입니다.");
        setIdCheckType("error");
      } else if (res === 2) {
        setIdCheckMessage(
          "아이디는 8~16자까지 가능하며 영문자와 숫자를 혼합해야합니다."
        );
        setIdCheckType("error");
      }
    } catch (err) {
      setIdCheckMessage("중복 확인에 실패했습니다. 다시 시도해주세요.");
      setIdCheckType("error");
      console.error("ID 중복 체크 오류:", err);
    }
  };

  //이메일 인증 코드 발급
  const onClickSendEmailCode = async () => {
    const email = createRef.current.eml?.value;

    try {
      const res = await fetchCreateEmailCode(email);
      console.log(res);
    } catch (err) {
      console.error("이메일 생성오류", err);
    }
  };

  //이메일 인증
  const onClickVerifyEmailCode = async () => {
    const email = createRef.current.eml?.value;
    const code = createRef.current.emailConfirm?.value;

    try {
      const res = await fetchVerifytEmailCode(email, code);
      console.log(res.success);
      setVerify(res.success);
      console.log("verify: ", verify);
    } catch (err) {
      console.error("이메일 인증 오류", err);
    }
  };

  // 필드별 유효성 검사
  const validateField = (fieldName, value) => {
    let error = "";

    switch (fieldName) {
      case "logId":
        if (!value?.trim()) {
          error = "아이디를 입력해주세요.";
        }
        break;

      case "nm":
        if (!value?.trim()) {
          error = "이름을 입력해주세요.";
        }
        break;

      case "eml":
        if (!value?.trim()) {
          error = "이메일을 입력해주세요.";
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            error = "올바른 이메일 형식을 입력해주세요.";
          }
        }
        break;

      case "cmpny":
        if (role === "advertiser" && !value?.trim()) {
          error = "사업자명을 입력해주세요.";
        }
        break;

      case "file":
        if (role === "advertiser" && (!value || value.length === 0)) {
          error = "사업자 등록증을 첨부해주세요.";
        }
        break;

      case "pswrd":
        if (!value) {
          error = "비밀번호를 입력해주세요.";
        } else if (value.length < 8 || value.length > 16) {
          error = "비밀번호는 8~16자리로 입력해주세요.";
        }
        break;

      case "pswrdConfirm":
        if (!value) {
          error = "비밀번호 확인을 입력해주세요.";
        } else if (value !== createRef.current.pswrd?.value) {
          error = "비밀번호가 일치하지 않습니다.";
        }
        break;

      default:
        break;
    }

    return error;
  };

  // 입력 변경 처리 - 값이 한번이라도 입력되면 touched를 true로
  const handleChange = (fieldName) => {
    let value;
    if (fieldName === "file") {
      value = createRef.current.file?.files;
      // 파일이 선택되면 touched를 true로
      if (value && value.length > 0) {
        setTouched((prev) => ({ ...prev, [fieldName]: true }));
      }
    } else {
      value = createRef.current[fieldName]?.value;
      // 값이 입력되면 touched를 true로 (빈칸이어도 한번이라도 입력하면 true)
      setTouched((prev) => ({ ...prev, [fieldName]: true }));
    }

    // touched가 true인 경우에만 에러 표시
    if (touched[fieldName] || value) {
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
    }
  };

  // ID 입력 시 중복 체크 메시지 초기화
  const handleIdChange = () => {
    handleChange("logId");
    setIdCheckMessage(""); // ID 입력 시 메시지 초기화
    setIdCheckType("");
  };

  // 비밀번호 변경 시 비밀번호 확인 필드도 재검증
  const handlePasswordChange = () => {
    handleChange("pswrd");

    // 비밀번호 확인이 이미 입력된 경우 재검증
    if (touched.pswrdConfirm || createRef.current.pswrdConfirm?.value) {
      const confirmError = validateField(
        "pswrdConfirm",
        createRef.current.pswrdConfirm?.value
      );
      setErrors((prev) => ({ ...prev, pswrdConfirm: confirmError }));
    }
  };

  // 전체 폼 유효성 검사 (회원가입 버튼 클릭 시)
  const validateForm = () => {
    const newErrors = {
      logId: validateField("logId", createRef.current.logId?.value),
      nm: validateField("nm", createRef.current.nm?.value),
      eml: validateField("eml", createRef.current.eml?.value),
      cmpny: validateField("cmpny", createRef.current.cmpny?.value),
      file: validateField("file", createRef.current.file?.files),
      pswrd: validateField("pswrd", createRef.current.pswrd?.value),
      pswrdConfirm: validateField(
        "pswrdConfirm",
        createRef.current.pswrdConfirm?.value
      ),
    };

    setErrors(newErrors);
    setTouched({
      logId: true,
      nm: true,
      eml: true,
      cmpny: true,
      file: true,
      pswrd: true,
      pswrdConfirm: true,
    });
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const onClickSignUpUser = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const formData = new FormData();

      formData.append("logId", createRef.current.logId?.value);
      formData.append("nm", createRef.current.nm?.value);
      formData.append("eml", createRef.current.eml?.value);
      formData.append("pswrd", createRef.current.pswrd?.value);
      formData.append("pswrdConfirm", createRef.current.pswrdConfirm?.value);
      formData.append("autr", createRef.current.autr?.value);

      if (role === "advertiser") {
        formData.append("cmpny", createRef.current.cmpny?.value);

        // 모든 파일을 FormData에 추가
        if (createRef.current.file?.files?.length > 0) {
          Array.from(createRef.current.file.files).forEach((file) => {
            formData.append("file", file);
          });
        }
      }
      const res = await fetchCreateUser(formData, role);

      console.log("회원가입 성공:", res);
    } catch (err) {
      console.error("회원가입 오류:", err);
    }
  };

  return (
    <div className="regist-wrapper">
      <div className="regist-header">Brich</div>
      <div className="regist-main">
        {role === "advertiser" ? (
          <form
            method="post"
            action="/regist"
            encType="multipart/form-data"
            className="user-regist-form"
          >
            <div className="right-flex">
              <div className="input-flex">
                <label htmlFor="id" className="require" id="regist-id">
                  아이디 <span className="require-mark">*</span>
                </label>
                <input
                  type="text"
                  id="id"
                  name="logId"
                  className="logId"
                  placeholder="아이디를 입력해주세요"
                  maxLength={16}
                  ref={(element) => (createRef.current.logId = element)}
                  onChange={(handleIdChange, onClickDuplicateIdCheck)}
                />
                {touched.logId && errors.logId && (
                  <span className="error-message">{errors.logId}</span>
                )}
                {idCheckMessage && (
                  <span
                    className={
                      idCheckType === "success"
                        ? "success-message"
                        : "error-message"
                    }
                  >
                    {idCheckMessage}
                  </span>
                )}
              </div>
            </div>

            <div className="input-flex">
              <label htmlFor="name" className="require">
                이름 <span className="require-mark">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="nm"
                placeholder="이름을 입력해주세요"
                ref={(element) => (createRef.current.nm = element)}
                onChange={() => handleChange("nm")}
              />
              {touched.nm && errors.nm && (
                <span className="error-message">{errors.nm}</span>
              )}
            </div>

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
                onChange={() => handleChange("file")}
              />
              <div id="fileList"></div>
              {touched.file && errors.file && (
                <span className="error-message">{errors.file}</span>
              )}
            </div>

            <div className="right-flex">
              <div className="input-flex short">
                <label htmlFor="email" className="require">
                  이메일 <span className="require-mark">*</span>
                </label>
                <input
                  type="text"
                  id="email"
                  name="eml"
                  placeholder="이메일을 입력해주세요"
                  ref={(element) => (createRef.current.eml = element)}
                  onChange={() => handleChange("eml")}
                />
                {touched.eml && errors.eml && (
                  <span className="error-message">{errors.eml}</span>
                )}
              </div>
              <div
                className="regist-side-btn email-send"
                onClick={() => onClickSendEmailCode()}
              >
                <div>인증 번호</div>
              </div>
            </div>

            <div className="right-flex">
              <div className="input-flex short">
                <label htmlFor="email-confirm" className="email-confirm">
                  인증번호 입력
                </label>
                <input
                  type="text"
                  id="email-confirm"
                  name="emailConfirm"
                  placeholder="인증번호를 입력하세요"
                  ref={(element) => (createRef.current.emailConfirm = element)}
                />
              </div>
              {!verify ? (
                <div
                  className="regist-side-btn email-verify"
                  onClick={() => onClickVerifyEmailCode()}
                >
                  <div>인증 확인</div>
                </div>
              ) : (
                <span className={"success-message"}>
                  인증이 완료되었습니다!
                </span>
              )}
            </div>
            <span className="email-check-timer"></span>
            <span className="email-confirm-message"></span>

            <div className="input-flex">
              <label htmlFor="password" className="require">
                비밀번호 <span className="require-mark">*</span>
              </label>
              <input
                type="password"
                id="password"
                name="pswrd"
                placeholder="8~16자리 비밀번호 입력"
                maxLength="16"
                ref={(element) => (createRef.current.pswrd = element)}
                onChange={handlePasswordChange}
              />
              {touched.pswrd && errors.pswrd && (
                <span className="error-message">{errors.pswrd}</span>
              )}
              <input
                type="password"
                id="password-confirm"
                name="pswrdConfirm"
                placeholder="비밀번호 확인"
                ref={(element) => (createRef.current.pswrdConfirm = element)}
                onChange={() => handleChange("pswrdConfirm")}
              />
              {touched.pswrdConfirm && errors.pswrdConfirm && (
                <span className="error-message">{errors.pswrdConfirm}</span>
              )}
            </div>

            <input
              type="hidden"
              name="autr"
              value="ROLE-20251203-000004"
              ref={(element) => (createRef.current.autr = element)}
            />
            <button
              type="button"
              className="regist-btn"
              onClick={onClickSignUpUser}
            >
              회원가입
            </button>
          </form>
        ) : (
          <form method="post" action="/regist" className="user-regist-form">
            <div className="right-flex">
              <div className="input-flex">
                <label htmlFor="id" className="require">
                  아이디 <span className="require-mark">*</span>
                </label>
                <input
                  type="text"
                  id="id"
                  name="logId"
                  className="logId"
                  placeholder="아이디를 입력해주세요"
                  maxLength={16}
                  ref={(element) => (createRef.current.logId = element)}
                  onChange={(handleIdChange, onClickDuplicateIdCheck)}
                />
                {touched.logId && errors.logId && (
                  <span className="error-message">{errors.logId}</span>
                )}
                {idCheckMessage && (
                  <span
                    className={
                      idCheckType === "success"
                        ? "success-message"
                        : "error-message"
                    }
                  >
                    {idCheckMessage}
                  </span>
                )}
              </div>
            </div>

            <div className="input-flex">
              <label htmlFor="name" className="require">
                이름 <span className="require-mark">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="nm"
                placeholder="이름을 입력해주세요"
                ref={(element) => (createRef.current.nm = element)}
                onChange={() => handleChange("nm")}
              />
              {touched.nm && errors.nm && (
                <span className="error-message">{errors.nm}</span>
              )}
            </div>

            <div className="right-flex">
              <div className="input-flex short">
                <label htmlFor="email" className="require">
                  이메일 <span className="require-mark">*</span>
                </label>
                <input
                  type="text"
                  name="eml"
                  id="email"
                  placeholder="이메일을 입력해주세요"
                  ref={(element) => (createRef.current.eml = element)}
                  onChange={() => handleChange("eml")}
                />
                {touched.eml && errors.eml && (
                  <span className="error-message">{errors.eml}</span>
                )}
              </div>
              <div
                className="regist-side-btn email-send"
                onClick={() => onClickSendEmailCode()}
              >
                <div>인증 번호</div>
              </div>
            </div>

            <div className="right-flex">
              <div className="input-flex short">
                <label htmlFor="email-confirm" className="require">
                  인증번호 입력
                </label>
                <input
                  type="text"
                  id="email-confirm"
                  name="emailConfirm"
                  placeholder="인증번호를 입력하세요"
                  ref={(element) => (createRef.current.emailConfirm = element)}
                />
              </div>
              <div
                className="regist-side-btn email-verify blogger"
                onClick={() => onClickVerifyEmailCode()}
              >
                <div>인증 확인</div>
              </div>
            </div>
            <span className="email-check-timer"></span>
            <span className="email-confirm-message"></span>

            <div className="input-flex">
              <label htmlFor="password" className="require">
                비밀번호 <span className="require-mark">*</span>
              </label>
              <input
                type="password"
                id="password"
                name="pswrd"
                placeholder="8~16자리 비밀번호 입력"
                maxLength="16"
                ref={(element) => (createRef.current.pswrd = element)}
                onChange={handlePasswordChange}
              />
              {touched.pswrd && errors.pswrd && (
                <span className="error-message">{errors.pswrd}</span>
              )}
              <input
                type="password"
                id="password-confirm"
                name="pswrdConfirm"
                placeholder="비밀번호 확인"
                ref={(element) => (createRef.current.pswrdConfirm = element)}
                onChange={() => handleChange("pswrdConfirm")}
              />
              {touched.pswrdConfirm && errors.pswrdConfirm && (
                <span className="error-message">{errors.pswrdConfirm}</span>
              )}
            </div>

            <div className="input-flex">
              <label className="optional-label">카테고리</label>
              <div></div>
            </div>
            <div className="input-flex">
              <label className="optional-label">지역</label>
              <div className="area-flex">
                <div className="selected-area-list"></div>
                <div className="add-area-btn">지역 추가</div>
              </div>
              <div className="hidden-area-list"></div>
            </div>
            <input
              type="hidden"
              name="autr"
              value="ROLE-20251203-000003"
              ref={(element) => (createRef.current.autr = element)}
            />

            <button
              type="button"
              className="regist-btn"
              onClick={onClickSignUpUser}
            >
              회원가입
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
