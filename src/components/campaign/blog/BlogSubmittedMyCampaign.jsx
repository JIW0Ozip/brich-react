import { useEffect, useState } from "react";
import BlogCampaignMy from "./BlogMyCampaign";
import CampaignList from "../common/CampaignList";
import { fetchGetsubmitted } from "../../../http/campaign/campaignFetch";
import { Outlet } from "react-router-dom";

export default function BlogSubmittedMyCampaign() {
  const [campaignList, setCampaignList] = useState([]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetsubmitted();
      setCampaignList(fetchResult);
    })();
  }, []);
  return (
    <>
      <div class="main">
        <div class="campaign-detail-wrapper">
          {/* <!-- 내 캠페인 프로필-->  */}
          <BlogCampaignMy campaignMyName="신청한 캠페인"></BlogCampaignMy>

          {/* <!-- 캠페인 리스트 -->  */}
          <CampaignList
            campaignList={campaignList}
            isgoing={false}
            initURL={"/blog/mycampaign/submitted/detail"}
          ></CampaignList>
        </div>
      </div>
    </>
  );
}
