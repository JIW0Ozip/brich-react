import { useEffect, useState } from "react";
import { fetchGetFav } from "../../../http/campaign/campaignFetch";
import BlogCampaignMy from "./BlogMyCampaign";
import CampaignList from "../common/CampaignList";

export default function BlogFavMyCampaign() {
  const [campaignList, setCampaignList] = useState([]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetFav();
      setCampaignList(fetchResult);
    })();
  }, []);
  return (
    <>
      <div class="main">
        <div class="campaign-detail-wrapper">
          {/* <!-- 내 캠페인 프로필-->  */}
          <BlogCampaignMy campaignMyName="관심 캠페인"></BlogCampaignMy>

          {/* <!-- 캠페인 리스트 -->  */}
          <CampaignList
            campaignList={campaignList}
            sttsYn={true}
            isgoing={false}
            initURL={"/blog/mycampaign/fav/detail"}
          ></CampaignList>
        </div>
      </div>
    </>
  );
}
