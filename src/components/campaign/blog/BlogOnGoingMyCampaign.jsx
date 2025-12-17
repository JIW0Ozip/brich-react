import { useEffect, useState } from "react";
import { fetchGetOnGoing } from "../../../http/campaign/campaignFetch";
import BlogCampaignMy from "./BlogMyCampaign";
import CampaignList from "../common/CampaignList";

export default function BlogOnGoingMyCampaign() {
  const [campaignList, setCampaignList] = useState([]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetOnGoing();
      setCampaignList(fetchResult);
    })();
  }, []);
  return (
    <>
      <div class="main">
        <div class="campaign-detail-wrapper">
          {/* <!-- 내 캠페인 프로필-->  */}
          <BlogCampaignMy campaignMyName="진행중 캠페인"></BlogCampaignMy>

          {/* <!-- 캠페인 리스트 -->  */}
          <CampaignList
            campaignList={campaignList}
            isgoing={true}
            initURL={"/blog/mycampaign/ongoing/detail"}
          ></CampaignList>
        </div>
      </div>
    </>
  );
}
