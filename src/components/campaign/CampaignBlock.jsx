export default function CampaignBlock({ title, cnfmDt, cmpnCdNm }) {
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
}
