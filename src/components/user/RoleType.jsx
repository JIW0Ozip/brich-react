import { useNavigate } from "react-router-dom";

export default function RoleType() {
  const navigate = useNavigate();
  const onClickRoleType = (roleType) => {
    navigate("term", { state: { roleType: roleType } });
  };

  return (
    <div className="choose-wrapper">
      <div className="choose-message">회원가입 유형 선택</div>
      <div className="choose-box">
        <div className="role-box" onClick={() => onClickRoleType("blogger")}>
          <img src="/img/blogger.png" className="role-image" />
          <div className="role">블로거 (개인)</div>
          <ul>
            <li>내 블로그 순위 관리</li>
            <li>진행 중인 캠페인 추천</li>
            <li>광고주와 손쉬운 연락</li>
            <li>오늘의 블로그 추천 키워드</li>
          </ul>
          <div className="go-regist">가입하기</div>
        </div>
        <div className="role-box" onClick={() => onClickRoleType("advertiser")}>
          <img src="/img/advertiser.png" className="role-image" />
          <div className="role">광고주 (업체)</div>
          <ul>
            <li>체계적인 광고 진행</li>
            <li>내 가게/제품 홍보</li>
            <li>블로거와의 직접적인 연락</li>
            <li>내 광고 관련 블로그 포스팅</li>
          </ul>
          <div className="go-regist">가입하기</div>
        </div>
      </div>
    </div>
  );
}
