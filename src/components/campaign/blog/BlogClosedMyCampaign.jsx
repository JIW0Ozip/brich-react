import { useEffect, useState } from "react";
import { fetchGetClosed } from "../../../http/campaign/campaignFetch";
import BlogCampaignMy from "./BlogMyCampaign";
import CampaignList from "../common/CampaignList";

export default function BlogClosedMyCampaign() {
  const [campaignList, setCampaignList] = useState([]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetClosed();
      setCampaignList(fetchResult);
    })();
  }, []);
  return (
    <>
      <div class="main">
        <div class="campaign-detail-wrapper">
          {/* <!-- 내 캠페인 프로필-->  */}
          <BlogCampaignMy campaignMyName="마감된 캠페인"></BlogCampaignMy>

          {/* <!-- 캠페인 리스트 -->  */}
          <CampaignList
            campaignList={campaignList}
            sttsYn={true}
            isgoing={false}
            initURL={"/blog/mycampaign/closed/detail"}
          ></CampaignList>
        </div>
      </div>
    </>
  );
}
