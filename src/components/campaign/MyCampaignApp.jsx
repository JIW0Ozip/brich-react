import CampaignList from "./CampaignList.jsx";
// import { fetchGetMyCampaigns } from "../http/campaignFetch.js";

export default function MyCamapignApp() {
  // const campaignList = fetchGetMyCampaigns("USR-20240413-000007");
  // console.log("App ----> " + campaignList);

  return (
    <div className="campaign-wrapper">
      <div className="campaign-content-wrapper">
        <CampaignList>
          <CampaignList.header />
          <div className="campaign-list-content">
            <CampaignList.block
              title="test"
              cnfmDt="2025-12-03"
              cmpnCdNm="test"
            />
            <CampaignList.block
              title="test"
              cnfmDt="2025-12-03"
              cmpnCdNm="test"
            />
          </div>
        </CampaignList>
      </div>
    </div>
  );
}
