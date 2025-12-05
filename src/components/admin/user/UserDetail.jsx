import BloggerDetail from "./BloggerDetail.jsx";
import AdvertiserDetail from "./AdvertiserDetail.jsx";
import { useState, useEffect } from "react";

export default function UserDetail() {
  console.log("UserDetail 렌더링 완료");

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(undefined);

  // fetch
  useEffect(() => {
    (async () => {})();
  }, []);

  // 로딩 중일 경우
  if (loading) {
    return <div className="loading-msg">회원 정보를 불러오는 중입니다...</div>;
  }

  // 에러일 경우
  if (error) {
    return (
      <div className="error-msg" style={{ color: "red" }}>
        데이터 로딩 실패: {error}
      </div>
    );
  }

  return (
    <>
      <div class="wrapper">
        <div class="admin-title">회원 상세</div>
        <div class="container">
          <div class="detail-info">
            <div class="detail-row">
              <div class="detail-key">아이디</div>
              {/* <div class="detail-value">{userInfo.logId}</div> */}
            </div>

            <div class="detail-row">
              <div class="detail-key">이메일</div>
              {/* <div class="detail-value">{userInfo.eml}</div> */}
            </div>

            <div class="detail-row">
              <div class="detail-key">이름</div>
              {/* <div class="detail-value">{userInfo.nm}</div> */}
            </div>

            <div class="detail-row">
              <div class="detail-key">상호명</div>
              {/* <div class="detail-value">{userInfo.cmpny}</div> */}
            </div>

            {/* 블로거/광고주 전용 정보 들어갈 곳 */}
            {/* 블로거 전용 정보 */}
            <BloggerDetail />
            {/* 광고주 전용 정보 */}
            <AdvertiserDetail />

            <div class="detail-row section-separator-top">
              <div class="detail-key">최근 로그인</div>
              {/* <div class="detail-value">{userInfo.rcntLgnScsDt}</div> */}
            </div>

            <div class="detail-row">
              <div class="detail-key">징계 횟수</div>
              {/* <div class="detail-value">{userInfo.pnltCnt}</div> */}
            </div>

            <div class="detail-row">
              <div class="detail-key">가입 일시</div>
              {/* <div class="detail-value">{userInfo.crtDt}</div> */}
            </div>
          </div>

          <div class="btn-group">
            {/* 그 상태 코드가 N일 경우에만 출력 */}
            <div class="penalty-options">
              <label for="warning">경고</label>
              <input
                type="radio"
                id="warning"
                name="penalty-option"
                class="option_item"
                value="warning"
              />

              <label for="ban">정지</label>
              <input
                type="radio"
                id="ban"
                name="penalty-option"
                class="option_item"
                value="ban"
              />

              <button class="penalty-btn control-btn save-btn">처리</button>
            </div>

            <a href="/admin/user_modify/{usrId}">
              <button class="control-btn modify-btn">수정</button>
            </a>

            {/* 광고주이고, 그 상태 코드가 P인 경우에만 출력 */}
            <button
              class="regist-yn-group-btn control-btn reject-btn"
              data-action="reject"
            >
              가입 반려
            </button>
            <button
              class="regist-yn-group-btn control-btn approve-btn"
              data-action="approve"
            >
              가입 승인
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
