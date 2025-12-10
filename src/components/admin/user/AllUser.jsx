import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGetAllUserList } from "../../../http/admin/user/adminUserFetch";

export default function AllUser() {
  console.log("AllUser 렌더링 완료");

  // 리스트 상태
  const [userList, setUserList] = useState([]);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetAllUserList();
        setUserList(fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 로딩 중일 경우
  if (loading) {
    return (
      <div className="loading-msg">전체 회원 목록을 불러오는 중입니다...</div>
    );
  }

  // 에러일 경우
  if (error) {
    return (
      <div className="error-msg" style={{ color: "red" }}>
        데이터 로딩 실패: {error}
      </div>
    );
  }

  // 데이터 비었을 경우
  if (userList.length === 0) {
    return <div className="empty-msg">조회된 회원 목록이 없습니다.</div>;
  }

  return (
    <div id="all-tbl" className="list-tbl grid-11">
      <div className="grid-header list-row">
        <div className="cell">아이디</div>
        <div className="cell">이름</div>
        <div className="cell">진행 중인 캠페인</div>
        <div className="cell">총 진행한 캠페인</div>
        <div className="cell">가입 승인</div>
        <div className="cell">블로그 주소</div>
        <div className="cell">최근 블로그 인증일</div>
        <div className="cell">구독 만료일</div>
        <div className="cell">최근 로그인</div>
        <div className="cell">징계 횟수</div>
        <div className="cell">가입 일시</div>
      </div>

      {userList?.map((user) => {
        return (
          <div key={user.usrId} className="list-row">
            <div className="cell">
              <Link to={`/admin/user-detail/${user.usrId}`}>{user.logId}</Link>
            </div>
            <div className="cell">{user.nm}</div>
            <div className="cell">{user.cmpnPrgrssCnt}</div>
            <div className="cell">{user.cmpnAllCnt}</div>
            <div className="cell">{user.registAcpt}</div>
            {user.blgAddrs ? (
              <div className="cell">
                <Link to={`${user.blgAddrs}`}>{user.blgAddrs}</Link>
              </div>
            ) : (
              <div className="cell">-</div>
            )}
            {user.rcntBlgCrtfctnDt ? (
              <div className="cell">{user.rcntBlgCrtfctnDt}</div>
            ) : (
              <div className="cell">-</div>
            )}
            {user.sbscrptnExprsDt ? (
              <div className="cell">{user.sbscrptnExprsDt}</div>
            ) : (
              <div className="cell">-</div>
            )}

            <div className="cell">{user.rcntLgnScsDt}</div>
            <div className="cell">{user.pnltCnt}</div>
            <div className="cell">{user.crtDt}</div>
          </div>
        );
      })}
    </div>
  );
}
