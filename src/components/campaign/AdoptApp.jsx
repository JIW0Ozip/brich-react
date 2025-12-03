import AdoptList from "./AdoptList.jsx";

export default function AdoptApp() {
  return (
    <div className="campaign-wrapper">
      <div className="campaign-list-wrapper">
        <AdoptList>
          <AdoptList.header cmpnEndDt="test" />
          <AdoptList.item
            cmpnPstAdptId="test"
            usrId="test"
            logId="test"
            blgAddrs="test"
            pstSttsCd="test"
            postCdNm="test"
            pstDdln="2025-12-03"
            chtRmId="test"
          />
        </AdoptList>
      </div>
    </div>
  );
}
