import { API_PORT } from "../../common/commonVariables";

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

// ==============================================================================
// ==================================== 태현 =====================================
// ==============================================================================

// 캠페인 메인 목록 가져오기
export const fetchGetCampaignMain = async ({
  category,
  sortBy,
  searchKeyword,
  pageNo,
  listSize = 16,
}) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/main`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category, sortBy, searchKeyword, pageNo, listSize }),
  });

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

export const fetchGetCampaignDetail = async ({ campaignId }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/campaign/detail/${campaignId}`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};
