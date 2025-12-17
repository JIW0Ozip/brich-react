import { useContext, useRef } from "react";
import { fetchJwt } from "../../http/user/userFetch.js";
import "../../styles/user/regist.css";
import Styles from "./LoginApp.module.css";
import { UserContext } from "../../contexts/UserContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { API_PORT } from "../../common/commonVariables.js";

export default function LoginApp() {
  const { login, user } = useContext(UserContext);
  const navigate = useNavigate();
  const loginRef = useRef({
    logId: undefined,
    pswrd: undefined,
  });

  const onClickOAuthLoginHandler = (provider) => {
    window.location.href = `${API_PORT}/oauth2/authorization/${provider}`;
  };

  const onClickLoginHandler = async (loginRef, onPostLogin) => {
    const logId = loginRef.logId.value;
    const pswrd = loginRef.pswrd.value;

    const jwt = await fetchJwt(logId, pswrd);
    localStorage.setItem("_token_", jwt);

    // wait for the UserContext.login to complete and return the user info
    const returnedUser = await onPostLogin();

    // returnedUser might already be the body (with roles) or an object with .body
    // also fall back to context user which may have been updated

    const roles =
      returnedUser?.roles ??
      returnedUser?.body?.roles ??
      user?.roles ??
      user?.body?.roles ??
      [];
    console.log(roles);

    if (roles.includes("ROLE_BLG") && !roles.includes("ROLE_ADMIN")) {
      console.log("블로거 로그인 성공");
      navigate("/blog/dashboard");
      return;
    }
    if (roles.includes("ROLE_ADMIN")) {
      console.log("관리자 로그인 성공");
      navigate("/admin/user-list");
      return;
    }
    if (roles.includes("ROLE_ADV") && !roles.includes("ROLE_ADMIN")) {
      console.log("광고주 로그인 성공");
      navigate("/campaign/main");
      return;
    }
  };
  return (
    <div className="login-body">
      <div className="login-wrapper">
        <div className="login-area">
          <form
            method="post"
            id="login"
            onSubmit={(e) => {
              e.preventDefault();
              onClickLoginHandler(loginRef.current, login);
            }}
          >
            <div className="login-input-box">
              <img src="img/user.png" alt="user-icon" />
              <label htmlFor="logId" className="require-login"></label>
              <input
                type="text"
                id="logId"
                className="login-input"
                name="logId"
                placeholder="USERNAME"
                ref={(el) => (loginRef.current.logId = el)}
              />
            </div>

            <div className="login-input-box">
              <img src="img/lock.png" alt="lock-icon" />
              <label htmlFor="password" className="require-login"></label>
              <input
                type="password"
                id="password"
                className="login-input"
                name="pswrd"
                placeholder="PASSWORD"
                ref={(el) => (loginRef.current.pswrd = el)}
              />
            </div>

            {/* JSP의 ${errorMessage}는 빈 div로 대체 */}
            <div className="login-error-message"></div>

            {/* JSP 동일 */}
            <button type="submit" className="login-button">
              SIGN IN
            </button>
          </form>
          <div>
            <img
              src="img/naver_login.png"
              alt="네이버 로그인"
              className={Styles.logoImg}
              onClick={() => onClickOAuthLoginHandler("naver")}
            />

            {/* <button onClick={() => onClickOAuthLoginHandler("naver")}>
              네이버로 로그인
            </button> */}
          </div>

          <a href="/find/id" className="login-page-btn">
            로그인 정보를 잊으셨나요?
          </a>

          {/* JSP와 동일한 구조 유지 */}
          <button className="signup-btn">
            <Link to="/regist" className="login-button">
              SIGN UP
            </Link>
          </button>

          <Link to="/campaign/main" className="login-page-btn">
            비회원으로 둘러보기
          </Link>
        </div>
      </div>
    </div>
  );
}
