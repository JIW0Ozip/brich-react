import { API_PORT } from "../../common/commonVariables.js";

// ========================================================================= 석진
export const fetchGetMyCampaigns = async ({
  usrId,
  pageNo = 0,
  searchKeyword = "",
  filter = "",
}) => {
  const fetchResult = await fetch(
    API_PORT +
      `/api/v1/campaign/list?loginId=${usrId}&pageNo=${pageNo}&searchKeyword=${searchKeyword}&sortBy=${filter}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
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
      `/api/v1/campaign/applicant?cmpnId=${cmpnId}&pageNo=${pageNo}&sortCol=${sortCol}&order=${order}&searchKeyword=${keyword}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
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
      Authorization: localStorage.getItem("_token_"),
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
      `/api/v1/campaign/adopt?cmpnId=${cmpnId}&pageNo=${pageNo}&sortCol=${sortCol}&order=${order}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};

export const fetchGetPostDenyHistories = async ({ cmpnPstAdptId }) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/post-deny-history/${cmpnPstAdptId}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetchPutPostApprove = async ({ cmpnPstAdptId }) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/post-approve/${cmpnPstAdptId}`,
    {
      method: "PUT",
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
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
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });

  const json = fetchResult.json();
  return json;
};

export const fetchGetCreatePage = async () => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/write", {
    // headers: {
    //   Authorization: localStorage.getItem("_token_"),
    // },
  });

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
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });
  const json = await fetchResult.json();
  return json;
};

export const fetchGetModify = async (cmpnId) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/modify?cmpnId=${cmpnId}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  const json = await fetchResult.json();
  console.log(json.body);
  return json.body;
};

export const fetChPostCampaignModify = async (formData) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/modify", {
    method: "POST",
    body: formData,
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });

  const json = await fetchResult.json();
  return json;
};

export const fetchPostCampaignTemporary = async (formData) => {
  const fetchResult = await fetch(API_PORT + "/api/v1/campaign/temporary", {
    method: "POST",
    body: formData,
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });

  const json = await fetchResult.json();
  return json;
};

export const fetchGetCampaignDenyHistory = async (cmpnId) => {
  const fetchResult = await fetch(
    API_PORT + `/api/v1/campaign/deny-history/${cmpnId}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};

// ==============================================================================
// ==================================== 태현 =====================================
// ==============================================================================

function createAuthHeaders() {
  const token = localStorage.getItem("_token_");

  const headers = {
    "Content-Type": "application/json",
  };

  // 토큰이 존재하고, "null"/"undefined" 같은 값이 아닐 때만 Authorization 추가
  if (token && token !== "null" && token !== "undefined") {
    headers.Authorization = token;
  }

  return headers;
}

function createAuthHeadersForMultipart() {
  const token = localStorage.getItem("_token_");
  return {
    Authorization: `Bearer ${token}`,
    // Content-Type 넣지 않기
  };
}

// 캠페인 메인 목록 가져오기
export const fetchGetCampaignMain = async ({
  category,
  sortBy,
  searchKeyword,
  pageNo,
  listSize = 8,
}) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/main`, {
    method: "POST",
    headers: createAuthHeaders(),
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

// 캠페인 상세보기
export const fetchGetCampaignDetail = async ({ cmpnId }) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/detail`, {
    method: "POST",
    headers: createAuthHeaders(),
    body: JSON.stringify({ cmpnId }),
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

// 좋아요, 않좋아요 누르기 fetchLoveYN
export const fetchLoveYN = async ({ cmpnId, loginId }) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/blgr/dolove`, {
    method: "POST",
    headers: createAuthHeaders(),
    body: JSON.stringify({
      cmpnId,
      loginId,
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

// blog My캠페인 - 신청한 캠페인
export const fetchGetsubmitted = async () => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/campaign/blgr/submitted`,
    {
      method: "POST",
      headers: createAuthHeaders(),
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

// blog My캠페인 - 진행중 캠페인
export const fetchGetOnGoing = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/blgr/ongoing`, {
    method: "POST",
    headers: createAuthHeaders(),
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

// blog My캠페인 - 마감된 캠페인
export const fetchGetClosed = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/blgr/closed`, {
    method: "POST",
    headers: createAuthHeaders(),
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

// blog My캠페인 - 관심 캠페인
export const fetchGetFav = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/blgr/fav`, {
    method: "POST",
    headers: createAuthHeaders(),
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

// applyCampaign
// 캠페인 신청, 취소 하기
export const fetchApplyCampaign = async ({ cmpnId }) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/campaign/blgr/apply`, {
    method: "POST",
    headers: createAuthHeaders(),
    body: JSON.stringify({
      cmpnId,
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

// postSubmit
// 포스팅 작성
export const fetchPostSubmit = async ({ postUrl, postTitle, cmpnId }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/campaign/blgr/pstsubmit`,
    {
      method: "POST",
      headers: createAuthHeaders(),
      body: JSON.stringify({
        postUrl,
        postTitle,
        cmpnId,
      }),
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

// rePostSubmit
// 포스팅 재 제출
export const fetchRePostSubmit = async ({
  postSubmitChgCn,
  cmpnId,
  postUrl,
  postTitle,
}) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/campaign/blgr/repstsubmit`,
    {
      method: "POST",
      headers: createAuthHeaders(),
      body: JSON.stringify({ postSubmitChgCn, cmpnId, postUrl, postTitle }),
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

// export const fetchRePostSubmit = async ({ postSubmitChgCn, postUrl, postTitle, cmpnId, files }) => {
//   const form = new FormData();
//   form.append("postSubmitChgCn", postSubmitChgCn ?? "");
//   form.append("postUrl", postUrl ?? "");
//   form.append("postTitle", postTitle ?? "");
//   form.append("cmpnId", cmpnId ?? "");
//   (files || []).forEach((f) => form.append("file", f));

//   const res = await fetch(`${API_PORT}/api/v1/campaign/blgr/repstsubmit`, {
//     method: "POST",
//     headers: createAuthHeadersForMultipart(),
//     body: form,
//   });

//   if (!res.ok) throw new Error("서버와 통신에 실패했습니다.");
//   return await res.json();
// };
