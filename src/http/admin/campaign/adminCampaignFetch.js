import { API_PORT } from "../../../common/commonVariables";

/**
 * 캠페인 목록 조회
 */
export const fetchGetCampaignList = async ({
  category,
  sortBy,
  searchKeyword,
  pageNo,
  listSize = 8,
}) => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/campaign-list`, {
    method: "POST",
    headers: {
      Authorization: localStorage.getItem("_token_"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      category,
      sortBy,
      searchKeyword,
      pageNo,
      listSize,
    }),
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

/**
 * 캠페인 상세
 */
export const fetchGetAdminCampaignDetail = async ({ cmpnId }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/campaign-detail/${cmpnId}`,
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

  // console.log("detail fetch json.body: ", json.body);
  // http://localhost:5173/admin/campaign-detail/CMPN-20251109-000212

  return json.body;
};

/**
 * 캠페인 승인
 */
export const fetchApproveCampaign = async (cmpnId, adminId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/campaign-reject/${cmpnId}`,
    {
      method: "PUT",
      body: JSON.stringify({ adminId: adminId }),
      headers: {
        "Content-Type": "application/json",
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

  return json.body;
};

/**
 * 캠페인 반려
 */
