import { useNavigate, useParams } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import {
  fetchCreateEmailCode,
  fetchVerifytEmailCode,
} from "../../http/email/emailFetch";
import { fetchGetUserId, fetchUpdatePassword } from "../../http/user/userFetch";

export default function Find() {
  const { type } = useParams("type");
  const navigate = useNavigate();

  const findRef = useRef({
    nm: undefined,
    logId: undefined,
    eml: undefined,
    emailConfirm: undefined,
    pswrd: undefined,
    pswrdConfirm: undefined,
  });

  const [verify, setVerify] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerMessage, setTimerMessage] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({
    pswrd: "",
    pswrdConfirm: "",
  });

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

  // 이메일 인증 코드 발급
  const onClickSendEmailCode = async () => {
    const email = findRef.current.eml?.value;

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

    setTimer(180);
    setIsTimerActive(true);
    setTimerMessage("");

    try {
      await fetchCreateEmailCode(email);
    } catch (err) {
      console.error("이메일 생성오류", err);
    }
  };

  // 이메일 인증
  const onClickVerifyEmailCode = async () => {
    const email = findRef.current.eml?.value;
    const code = findRef.current.emailConfirm?.value;

    try {
      const res = await fetchVerifytEmailCode(email, code);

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

  const onClickFindId = async () => {
    const name = findRef.current.nm?.value;
    const email = findRef.current.eml?.value;

    // 입력값 체크 먼저
    if (!name || !email) {
      alert("이름과 이메일을 모두 입력해주세요.");
      return;
    }

    if (!verify) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    try {
      const maskedId = await fetchGetUserId(name, email);
      navigate("/find/result", {
        state: {
          userId: maskedId,
        },
      });
    } catch (err) {
      console.error("아이디 찾기 오류:", err);
      alert("아이디를 찾을 수 없습니다.");
    }
  };

  const onClickResetPassword = async () => {
    const logId = findRef.current.logId?.value;
    const password = findRef.current.pswrd?.value;
    const passwordConfirm = findRef.current.pswrdConfirm?.value;

    // 입력값 체크 먼저
    if (!logId || !password || !passwordConfirm) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    if (!verify) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    // 유효성 검사
    let errors = {
      pswrd: "",
      pswrdConfirm: "",
    };

    if (password.length < 8 || password.length > 16) {
      errors.pswrd = "비밀번호는 8~16자리로 입력해주세요.";
    }

    if (password !== passwordConfirm) {
      errors.pswrdConfirm = "비밀번호가 일치하지 않습니다.";
    }

    setPasswordErrors(errors);

    if (errors.pswrd || errors.pswrdConfirm) {
      return;
    }

    try {
      await fetchUpdatePassword(logId, password);
      alert("비밀번호가 재설정되었습니다.");
      navigate("/login");
    } catch (err) {
      console.error("비밀번호 재설정 오류:", err);
      alert("비밀번호 재설정에 실패했습니다.");
    }
  };

  const handlePasswordChange = () => {
    const password = findRef.current.pswrd?.value;

    if (password) {
      if (password.length < 8 || password.length > 16) {
        setPasswordErrors((prev) => ({
          ...prev,
          pswrd: "비밀번호는 8~16자리로 입력해주세요.",
        }));
      } else {
        setPasswordErrors((prev) => ({ ...prev, pswrd: "" }));
      }
    }
  };

  const handlePasswordConfirmChange = () => {
    const password = findRef.current.pswrd?.value;
    const passwordConfirm = findRef.current.pswrdConfirm?.value;

    if (passwordConfirm) {
      if (password !== passwordConfirm) {
        setPasswordErrors((prev) => ({
          ...prev,
          pswrdConfirm: "비밀번호가 일치하지 않습니다.",
        }));
      } else {
        setPasswordErrors((prev) => ({ ...prev, pswrdConfirm: "" }));
      }
    }
  };

  return (
    <>
      {type === "id" ? (
        <div className="regist-wrapper find-wrapper">
          <div className="find-header">Brich</div>
          <span className="email-not-check"></span>
          <div className="find-id-main regist-main">
            <form className="user-regist-form">
              <div className="input-flex">
                <label htmlFor="name" className="require">
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  name="nm"
                  placeholder="이름을 입력해주세요"
                  ref={(element) => (findRef.current.nm = element)}
                />
              </div>
              <div className="right-flex">
                <div className="input-flex">
                  <label htmlFor="email" className="require">
                    이메일
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="eml"
                    placeholder="이메일을 입력해주세요"
                    ref={(element) => (findRef.current.eml = element)}
                  />
                </div>
                <div
                  className="regist-side-btn email-send find"
                  onClick={onClickSendEmailCode}
                >
                  <div>인증 번호</div>
                </div>
              </div>

              {!verify ? (
                <>
                  <div className="right-flex">
                    <div className="input-flex">
                      <label htmlFor="email-confirm">인증번호 입력</label>
                      <input
                        type="text"
                        id="email-confirm"
                        placeholder="인증번호를 입력하세요"
                        ref={(element) =>
                          (findRef.current.emailConfirm = element)
                        }
                      />
                    </div>
                    <div
                      className="regist-side-btn email-verify find"
                      onClick={onClickVerifyEmailCode}
                    >
                      <div>인증 확인</div>
                    </div>
                  </div>
                  {isTimerActive && timer > 0 && (
                    <div className="email-check-timer">
                      {formatTimer(timer)}
                    </div>
                  )}
                  {timerMessage && (
                    <div className="email-confirm-message">{timerMessage}</div>
                  )}
                </>
              ) : (
                <span className="success-message">인증이 완료되었습니다!</span>
              )}
              <br />

              <button
                type="button"
                className="find-btn"
                onClick={onClickFindId}
              >
                아이디 찾기
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="regist-wrapper find-wrapper">
          <div className="find-header">Brich</div>
          <span className="email-not-check"></span>
          <div className="find-id-main regist-main">
            <form
              method="post"
              action="/reset/password"
              className="user-regist-form reset"
            >
              <div className="right-flex">
                <div className="input-flex">
                  <label htmlFor="id" className="require">
                    아이디
                  </label>
                  <input
                    type="text"
                    id="id"
                    name="logId"
                    className="logId"
                    placeholder="아이디를 입력해주세요"
                    ref={(element) => (findRef.current.logId = element)}
                  />
                </div>
              </div>
              <div className="right-flex">
                <div className="input-flex">
                  <label htmlFor="email" className="require">
                    이메일
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="eml"
                    placeholder="이메일을 입력해주세요"
                    ref={(element) => (findRef.current.eml = element)}
                  />
                </div>
                <div
                  className="regist-side-btn email-send find"
                  onClick={onClickSendEmailCode}
                >
                  <div>인증 번호</div>
                </div>
              </div>

              {!verify ? (
                <>
                  <div className="right-flex">
                    <div className="input-flex">
                      <label htmlFor="email-confirm">인증번호 입력</label>
                      <input
                        type="text"
                        id="email-confirm"
                        placeholder="인증번호를 입력하세요"
                        ref={(element) =>
                          (findRef.current.emailConfirm = element)
                        }
                      />
                    </div>
                    <div
                      className="regist-side-btn email-verify find"
                      onClick={onClickVerifyEmailCode}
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
                    <span className="email-confirm-message">
                      {timerMessage}
                    </span>
                  )}
                </>
              ) : (
                <span className="success-message">인증이 완료되었습니다!</span>
              )}

              <div className="input-flex">
                <label htmlFor="password" className="require">
                  새비밀번호
                </label>
                <input
                  type="password"
                  id="password"
                  name="pswrd"
                  placeholder="8~16자리 비밀번호 입력"
                  maxLength="16"
                  ref={(element) => (findRef.current.pswrd = element)}
                  onChange={handlePasswordChange}
                />
                {passwordErrors.pswrd && (
                  <span className="error-message">{passwordErrors.pswrd}</span>
                )}
                <input
                  type="password"
                  id="password-confirm"
                  name="pswrdConfirm"
                  placeholder="비밀번호 확인"
                  ref={(element) => (findRef.current.pswrdConfirm = element)}
                  onChange={handlePasswordConfirmChange}
                />
                {passwordErrors.pswrdConfirm && (
                  <span className="error-message">
                    {passwordErrors.pswrdConfirm}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="do-reset-btn"
                onClick={onClickResetPassword}
              >
                비밀번호 재설정
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
