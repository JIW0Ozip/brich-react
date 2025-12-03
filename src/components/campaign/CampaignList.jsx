export default function CampaignList({ children }) {
  return <div>{children}</div>;
}

CampaignList.header = function CampaignHeader() {
  return (
    <>
      <div class="campaign-title">내 캠페인</div>
      <div class="search-container">
        <div class="id-search">
          <input type="text" placeholder="검색어를 입력하세요." />
          <img src="/img/Search.png" />
        </div>
        <div>
          <select name="filter" id="campaign-filter" class="button_50_30">
            <option value="">전체 보기</option>
            <option value="2001">검토중</option>
            <option value="2002">승인됨</option>
            <option value="2003">반려</option>
            <option value="2004">시작 대기</option>
            <option value="2005">모집중</option>
            <option value="2006">선정중</option>
            <option value="2007">진행중</option>
            <option value="2008">임시 저장</option>
            <option value="2009">종료</option>
          </select>
        </div>
      </div>
    </>
  );
};

CampaignList.block = function CampaignListBlock({ title, cnfmDt, cmpnCdNm }) {
  return (
    <>
      <div className="campaign-block">
        <img src="/img/logo.png" />
        <div className="flex-grow-1">
          <div>{title}</div>
          <div className="enddate">결제 마감일 : {cnfmDt}</div>
        </div>
        <div className="font-green">{cmpnCdNm}</div>
      </div>
    </>
  );
};
