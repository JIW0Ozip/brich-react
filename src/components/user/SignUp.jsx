import { useNavigate, useParams } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { fetchCheckId, fetchCreateUser } from "../../http/user/userFetch";
import {
  fetchCreateEmailCode,
  fetchVerifytEmailCode,
} from "../../http/email/emailFetch";
import CategoryCheckbox from "./CategoryCheckbox";
import { Area } from "../../ui/Modal.jsx";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../../store/redux/AreaReduxStore";
import { fetchGetCreatePage } from "../../http/campaign/campaignFetch";

export default function SignUp() {
  const navigate = useNavigate();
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
    cdList: undefined,
  });

  const areaRef = useRef();

  // Redux로 선택된 지역 관리
  const checkedCity = useSelector((store) => store.area);
  const dispatcher = useDispatch();

  // 공통 데이터 (시/도 목록 포함)
  const [common, setCommon] = useState();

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

  // 타이머 관련 상태 추가
  const [timer, setTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerMessage, setTimerMessage] = useState("");

  // ID 중복 체크 메시지 상태
  const [idCheckMessage, setIdCheckMessage] = useState("");
  const [idCheckType, setIdCheckType] = useState("");

  // 파일 목록 상태 추가
  const [fileList, setFileList] = useState([]);

  //카테고리 상태
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryChange = (categories) => {
    setSelectedCategories(categories);
  };

  // 컴포넌트 마운트 시 공통 데이터(시/도 목록) 불러오기
  useEffect(() => {
    (async () => {
      const com = await fetchGetCreatePage();
      setCommon(com);
    })();
  }, []);

  // 타이머 useEffect
  useEffect(() => {
    let interval = null;

    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            setIsTimerActive(false);
            setTimerMessage("시간 만료");
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timer]);

  // 타이머 포맷 함수
  const formatTimer = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes < 10 ? "0" + minutes : minutes}:${
      secs < 10 ? "0" + secs : secs
    }`;
  };

  //아이디 중복 검사
  const onClickDuplicateIdCheck = async () => {
    const id = createRef.current.logId?.value;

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

    if (!email || email.trim() === "") {
      setTimerMessage("이메일을 입력해주세요.");
      return;
    }

    const emailRegex =
      /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

    if (!emailRegex.test(email)) {
      setTimerMessage("적절하지 않은 이메일입니다.");
      return;
    }

    // 이메일 형식이 맞으면 바로 타이머 시작
    setTimer(180);
    setIsTimerActive(true);
    setTimerMessage("");

    try {
      fetchCreateEmailCode(email).then((res) => {
        console.log(res);
      });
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

      if (res.success) {
        setVerify(true);
        setIsTimerActive(false);
        setTimerMessage("");
      } else {
        setVerify(false);
        setTimerMessage(res.message || "인증번호가 일치하지 않습니다.");
      }
    } catch (err) {
      console.error("이메일 인증 오류", err);
      setVerify(false);
      setTimerMessage("인증에 실패했습니다.");
    }
  };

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

  // ID 입력 시 중복 체크 메시지 초기화
  const handleIdChange = () => {
    handleChange("logId");
    setIdCheckMessage("");
    setIdCheckType("");
  };

  // 비밀번호 변경 시 비밀번호 확인 필드도 재검증
  const handlePasswordChange = () => {
    handleChange("pswrd");

    if (touched.pswrdConfirm || createRef.current.pswrdConfirm?.value) {
      const confirmError = validateField(
        "pswrdConfirm",
        createRef.current.pswrdConfirm?.value
      );
      setErrors((prev) => ({ ...prev, pswrdConfirm: confirmError }));
    }
  };

  // 전체 폼 유효성 검사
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

      if (role === "blogger") {
        // 카테고리 추가
        if (selectedCategories.length > 0) {
          selectedCategories.forEach((categoryId) => {
            formData.append("cdIdList", categoryId);
          });
        }

        // 지역 추가
        checkedCity.forEach((city) => {
          formData.append("areaList", city.id);
        });
      }

      if (role === "advertiser") {
        formData.append("cmpny", createRef.current.cmpny?.value);

        if (createRef.current.file?.files?.length > 0) {
          Array.from(createRef.current.file.files).forEach((file) => {
            formData.append("file", file);
          });
        }
      }

      const res = await fetchCreateUser(formData, role);

      if (role === "blogger") {
        alert("회원가입이 완료되었습니다.");
      } else {
        alert("회원가입 신청이 완료되었습니다.");
      }
      // 성공 시 Redux 지역 정보 초기화
      if (res) {
        dispatcher({ type: actionTypes.AREA_CLEAN });
      }

      navigate("/login");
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

            {!verify ? (
              <>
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
                      ref={(element) =>
                        (createRef.current.emailConfirm = element)
                      }
                    />
                  </div>
                  <div
                    className="regist-side-btn email-verify"
                    onClick={() => onClickVerifyEmailCode()}
                  >
                    <div>인증 확인</div>
                  </div>
                </div>
                {isTimerActive && timer > 0 && (
                  <span className="email-check-timer">
                    {formatTimer(timer)}
                  </span>
                )}
                {timerMessage && (
                  <span className="email-confirm-message">{timerMessage}</span>
                )}
              </>
            ) : (
              <span className="success-message">인증이 완료되었습니다!</span>
            )}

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

            {!verify ? (
              <>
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
                      ref={(element) =>
                        (createRef.current.emailConfirm = element)
                      }
                    />
                  </div>
                  <div
                    className="regist-side-btn email-verify blogger"
                    onClick={() => onClickVerifyEmailCode()}
                  >
                    <div>인증 확인</div>
                  </div>
                </div>
                {isTimerActive && timer > 0 && (
                  <span className="email-check-timer">
                    {formatTimer(timer)}
                  </span>
                )}
                {timerMessage && (
                  <span className="email-confirm-message">{timerMessage}</span>
                )}
              </>
            ) : (
              <span className="success-message">인증이 완료되었습니다!</span>
            )}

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

            <CategoryCheckbox onCategoryChange={handleCategoryChange} />

            <div className="input-flex">
              <label className="optional-label">지역</label>
              <div className="area-flex">
                <div className="selected-area-list">
                  {checkedCity?.map((city) => (
                    <div className="check-city" key={`checked-${city.id}`}>
                      <div>{city.name}</div>
                      <div
                        onClick={() => {
                          dispatcher({
                            type: actionTypes.AREA_DELETE,
                            payload: city,
                          });
                        }}
                      >
                        x
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="add-area-btn"
                  onClick={() => {
                    areaRef.current.open();
                  }}
                >
                  지역 추가
                </div>
              </div>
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

      {/* blogger인 경우에만 Area 모달 렌더링 */}
      {role === "blogger" && (
        <Area
          areaRef={areaRef}
          cityList={common?.doAndCityList}
          onClose={() => {
            areaRef.current.close();
          }}
        />
      )}
    </div>
  );
}
