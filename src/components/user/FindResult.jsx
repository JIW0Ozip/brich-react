import { useLocation, useNavigate } from "react-router-dom";

export default function FindResult() {
  const navigate = useNavigate();
  const location = useLocation();

  //전달받은 데이터
  const userId = location.state?.userId;

  //로그인 페이지, 패스워드 찾기 페이지 이동
  const onClickMove = (link) => {
    if (link === "login") {
      navigate("/login");
    } else if (link === "reset") {
      navigate("/find/password");
    }
  };
  return (
    <div className="regist-wrapper find-wrapper">
      <div className="find-header">Brich</div>
      <div className="find-id-main regist-main result-main">
        <form className="user-regist-form">
          <div className="result-id">아이디는 {userId} 입니다.</div>

          <button
            type="button"
            className="reset-password-btn"
            onClick={() => onClickMove("reset")}
          >
            비밀번호 재설정
          </button>
          <button
            type="button"
            className="go-login-btn"
            onClick={() => onClickMove("login")}
          >
            로그인으로
          </button>
        </form>
      </div>
    </div>
  );
}
