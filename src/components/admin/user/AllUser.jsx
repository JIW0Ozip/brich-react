export default function AllUser() {
  console.log("AllUser 렌더링 완료");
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

      <div className="list-row">
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
        <div className="cell">${}</div>
      </div>
    </div>
  );
}
