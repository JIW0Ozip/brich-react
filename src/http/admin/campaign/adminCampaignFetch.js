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
  const requestBody = {
    cmpnId: cmpnId,
    adminId: adminId,
  };

  const fetchResult = await fetch(
    `${API_PORT}/api/admin/campaign-approve/${cmpnId}`,
    {
      method: "PUT",
      body: JSON.stringify(requestBody),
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
export const fetchRejectCampaign = async (requestData) => {
  const response = await fetch(
    `${API_PORT}/api/admin/campaign-reject/${requestData.cmpnId}`,
    {
      method: "PUT",
      body: JSON.stringify(requestData),
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  if (!response.ok) {
    throw new Error("서버 통신 실패");
  }

  const json = await response.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

/**
 * 신청자 탭
 */
export const fetchGetApplicants = async ({
  cmpnId,
  sortCol = "",
  order = "",
  pageNo = 0,
  keyword = "",
}) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/campaign-applicant?cmpnId=${cmpnId}&pageNo=${pageNo}&sortCol=${sortCol}&order=${order}&searchKeyword=${keyword}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  console.log("fetchGetApplicants", json);

  return json;
};

/**
 * 채택자 탭
 */

/**
 * 채택자 탭
 * 포스트 반려 사유
 */

/**
 * 채택자 탭
 * 재제출 수정 사항
 */
