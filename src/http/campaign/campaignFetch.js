// ========================================================================= 석진
export const fetchGetMyCampaigns = async ({
  usrId,
  pageNo = 0,
  searchKeyword = "",
}) => {
  const fetchResult = await fetch(
    `http://localhost:8080/api/v1/campaign/list/${usrId}?pageNo=${pageNo}&searchKeyword=${searchKeyword}`
  );

  const campaignJson = await fetchResult.json();
  // console.log(campaignJson);
  return campaignJson;
};
// ========================================================================= 태현
export const fetchGetCampaignMain = async () => {
  const fetchResult = await fetch(
    `http://192.168.211.11:8080/api/v1/boards?pageNo=${pageNo}&listSize=20`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};
