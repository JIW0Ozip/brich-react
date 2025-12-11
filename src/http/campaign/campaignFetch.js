import { API_PORT } from "../../common/commonVariables.js";
import { fetchRejectUser } from "../admin/user/adminUserFetch.js";

// ========================================================================= 석진
export const fetchGetMyCampaigns = async ({
  usrId,
  pageNo = 0,
  searchKeyword = "",
  filter = "",
}) => {
  const fetchResult = await fetch(
    API_PORT +
      `/api/v1/campaign/list?loginId=${usrId}&pageNo=${pageNo}&searchKeyword=${searchKeyword}&sortBy=${filter}`
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};

export const fetchGetApplicants = async ({
  cmpnId,
  sortCol = "",
  order = "",
  pageNo = 0,
  keyword = "",
}) => {
  const fetchResult = await fetch(
    API_PORT +
      `/api/v1/campaign/applicant?cmpnId=${cmpnId}&pageNo=${pageNo}&sortCol=${sortCol}&order=${order}&searchKeyword=${keyword}`
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};

export const fetchPutAdopt = async (ids) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/adoptChange", {
    method: "PUT",
    body: JSON.stringify(ids),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }
  console.log(json);
  return json;
};

export const fetchGetAdopts = async ({
  cmpnId,
  sortCol = "",
  order = "",
  pageNo = 0,
}) => {
  const fetchResult = await fetch(
    API_PORT +
      `/api/v1/campaign/adopt?cmpnId=${cmpnId}&pageNo=${pageNo}&sortCol=${sortCol}&order=${order}`
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};

export const fetchGetPostDenyHistories = async ({ cmpnPstAdptId }) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/post-deny-history/${cmpnPstAdptId}`
  );

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetchPutPostApprove = async ({ cmpnPstAdptId }) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/post-approve/${cmpnPstAdptId}`,
    { method: "PUT" }
  );

  const json = await fetchResult.json();
  return json;
};

export const fetchPostPostDeny = async ({
  cmpnPstAdptId,
  cmpnId,
  reason,
  pstDdln,
  files,
}) => {
  const formData = new FormData();
  formData.append("cmpnPstAdptId", cmpnPstAdptId);
  formData.append("cmpnId", cmpnId);
  formData.append("reason", reason);
  formData.append("pstDdln", pstDdln);

  if (files.length > 0) {
    for (let i = 0; i < files.length; i++) {
      formData.append("file", files[i]);
    }
  }

  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/post-deny", {
    method: "POST",
    body: formData,
  });

  const json = fetchResult.json();
  return json;
};

export const fetchGetCreatePage = async () => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/write");

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetchGetDistrict = async (cdId) => {
  const fetchResult = await fetch(API_PORT + `/api/v1/campaign/${cdId}`);

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetchPostCampaignWrite = async (formData) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/write", {
    method: "POST",
    body: formData,
  });
  const json = await fetchResult.json();
  return json;
};

export const fetchGetModify = async (cmpnId) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/modify?cmpnId=${cmpnId}`
  );

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetChPostCampaignModify = async (formData) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/modify", {
    method: "POST",
    body: formData,
  });

  const json = fetchResult.json();
  return json;
};

export const fetchPostCampaignTemporary = async (formData) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/temporary", {
    method: "POST",
    body: formData,
  });

  const json = fetchResult.json();
  return json;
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
