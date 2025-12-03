export default function Advertiser() {
  console.log("Advertiser 렌더링 완료");
  return (
    <div id="advertiser-tbl" className="list-tbl grid-8">
      <div className="grid-header list-row">
        <div className="cell">아이디</div>
        <div className="cell">이름</div>
        <div className="cell">가입 승인</div>
        <div className="cell">진행 중인 캠페인</div>
        <div className="cell">총 진행한 캠페인</div>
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
      </div>
    </div>
  );
}
