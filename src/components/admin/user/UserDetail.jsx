import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchGetUserDetail } from "../../../http/admin/user/adminUserFetch.js";
import "@/styles/admin/admin_detail.css";

import BloggerDetail from "./BloggerDetail.jsx";
import AdvertiserDetail from "./AdvertiserDetail.jsx";

export default function UserDetail() {
  console.log("UserDetail 렌더링 완료");

  const { usrId } = useParams();

  // 사용자 정보를 담을 state
  const [userInfo, setUserInfo] = useState({});

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(undefined);

  // fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(undefined);

      try {
        const fetchResult = await fetchGetUserDetail(usrId);
        setUserInfo(fetchResult);
        console.log("UserDetail fetch: ", fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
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
      <div className="wrapper">
        <div className="admin-title">회원 상세</div>
        <div className="container">
          <div className="detail-info">
            <div className="detail-row">
              <div className="detail-key">아이디</div>
              <div className="detail-value">{userInfo.logId}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">이메일</div>
              <div className="detail-value">{userInfo.eml}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">이름</div>
              <div className="detail-value">{userInfo.nm}</div>
            </div>

            {/* 블로거/광고주 전용 정보 들어갈 곳 */}
            {/* 블로거 전용 정보 */}
            {!userInfo.cmpny && <BloggerDetail userInfo={userInfo} />}
            {/* 광고주 전용 정보 */}
            {userInfo.cmpny && <AdvertiserDetail userInfo={userInfo} />}

            <div className="detail-row section-separator-top">
              <div className="detail-key">최근 로그인</div>
              <div className="detail-value">{userInfo.rcntLgnScsDt}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">징계 횟수</div>
              <div className="detail-value">{userInfo.pnltCnt}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">가입 일시</div>
              <div className="detail-value">{userInfo.crtDt}</div>
            </div>
          </div>

          <div className="btn-group">
            {/* 그 상태 코드가 N일 경우에만 출력 */}
            {userInfo.accntBlckStts === "N" && (
              <>
                <div className="penalty-options">
                  <label htmlFor="warning">경고</label>
                  <input
                    type="radio"
                    id="warning"
                    name="penalty-option"
                    className="option_item"
                    value="warning"
                  />

                  <label htmlFor="ban">정지</label>
                  <input
                    type="radio"
                    id="ban"
                    name="penalty-option"
                    className="option_item"
                    value="ban"
                  />

                  <button className="penalty-btn control-btn save-btn">
                    처리
                  </button>
                </div>

                <a href="/admin/user_modify/{usrId}">
                  <button className="control-btn modify-btn">수정</button>
                </a>
              </>
            )}

            {/* 광고주이고, 그 상태 코드가 P인 경우에만 출력 */}
            {userInfo.accntBlckStts === "P" && (
              <>
                <button
                  className="regist-yn-group-btn control-btn reject-btn"
                  data-action="reject"
                >
                  가입 반려
                </button>
                <button
                  className="regist-yn-group-btn control-btn approve-btn"
                  data-action="approve"
                >
                  가입 승인
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
