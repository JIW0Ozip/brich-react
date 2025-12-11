import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/UserContext";
import "@/styles/admin/admin_list.css";
import { fetchGetInqrList } from "../../../http/admin/inqr/adminInqrFetch";

export default function AdminInqrList() {
  console.log("AdminInqrList 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    login();
  }

  // 리스트 상태
  const [inqrList, setInqrList] = useState([]);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 리스트 가져오는 fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetInqrList();
        setInqrList(fetchResult);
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
      <div className="loading-msg">전체 문의 목록을 불러오는 중입니다...</div>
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
  if (inqrList.length === 0) {
    return <div className="empty-msg">조회된 문의 목록이 없습니다.</div>;
  }

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">문의 관리</div>

        <div className="container">
          <div className="list-tbl grid-6">
            {/* <!-- Header Row --> */}
            <div className="list-row grid-header">
              <div className="cell">문의 회원</div>
              <div className="cell">문의 제목</div>
              <div className="cell">카테고리</div>
              <div className="cell">문의 일시</div>
              <div className="cell">답변 여부</div>
              <div className="cell">답변 등록 일시</div>
            </div>

            {/* <!-- Body Rows --> */}
            {inqrList.map((inqrInfo) => {
              return (
                <>
                  <div className="list-row">
                    <div className="cell">{inqrInfo.logId}</div>
                    <div className="cell">
                      <Link to={`/admin/inqr-detail/${inqrInfo.inqrId}`}>
                        {/* TODO: 리스트 반복문, 파일 아이콘 조건 */}
                        <c:if test="${not empty inqrInfo.inqrFlGrpId}">
                          &#128196;
                        </c:if>
                        ${inqrInfo.inqrTitle}
                      </Link>
                    </div>
                    <div className="cell">{inqrInfo.cdNm}</div>
                    <div className="cell">{inqrInfo.crtDt}</div>
                    <div className="cell">{inqrInfo.ansrYn}</div>
                    <div className="cell">{inqrInfo.ansrDt}</div>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
