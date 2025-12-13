import { useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";

export default function OAuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useContext(UserContext);

  useEffect(() => {
    const handleOAuthCallback = async () => {
      const token = searchParams.get("token");

      if (token) {
        try {
          localStorage.setItem("_token_", token);

          const returnedUser = await login();

          const roles = returnedUser?.roles ?? returnedUser?.body?.roles ?? [];

          // 역할이 있는 경우 (기존 회원)
          if (roles.includes("ROLE_BLG")) {
            navigate("/blog/dashboard");
          } else if (roles.includes("ROLE_ADMIN")) {
            navigate("/admin/user-list");
          } else if (roles.includes("ROLE_ADV")) {
            navigate("/campaign/main");
          }
          // 역할이 없는 경우 (신규 OAuth 가입자) → 역할 선택 페이지로
          else {
            navigate("/oauth/select-role");
          }
        } catch (error) {
          console.error("OAuth 로그인 실패:", error);
          alert("로그인에 실패했습니다.");
          navigate("/login");
        }
      } else {
        alert("로그인에 실패했습니다.");
        navigate("/login");
      }
    };

    handleOAuthCallback();
  }, [searchParams, navigate, login]);

  return (
    <div>
      <h3>로그인 처리 중...</h3>
    </div>
  );
}
