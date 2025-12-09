import BlogCampaignMy from "./BlogCampaignMy";
import CampaignList from "./CampaignList";

export default function BlogSubmittedMyCampaign() {
  return (
    <>
      <div class="main">
        <div class="campaign-detail-wrapper">
          {/* <!-- 내 캠페인 프로필 -->
			<jsp:include page="/WEB-INF/views/campaign/campaignmy.jsp">
			   <jsp:param name="campaignMyName" value="신청한 캠페인"/>
			</jsp:include>
          <!-- 내 캠페인 프로필--> */}
          <BlogCampaignMy campaignMyName="신청한 캠페인"></BlogCampaignMy>

          {/* <!-- 캠페인 리스트 -->
			<jsp:include page="/WEB-INF/views/campaign/campaignlist.jsp"/>
           <!-- 캠페인 리스트 --> */}
          {/* <CampaignList></CampaignList> */}
        </div>
      </div>
    </>
  );
}
