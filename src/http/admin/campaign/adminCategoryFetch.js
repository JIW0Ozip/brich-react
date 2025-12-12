import { API_PORT } from "../../../common/commonVariables";

/**
 * 카테고리 목록 (React 사용 JSON)
 */
export const fetchGetCampaignCategoryList = async () => {
  const fetchResult = await fetch(`${API_PORT}/admin/category-manage/list`, {
    // headers: { Authorization: localStorage.getItem("__token__") },
  });

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  // controller은 List<AdminCampaignCategoryVO>를 직접 반환하므로 json 자체가 리스트입니다.
  return json;
};

/**
 * 카테고리 분할 모달 - 자신의 하위 카테고리 리스트
 */
export const fetchGetChildrenCategoryList = async (parentCdId) => {
  const fetchResult = await fetch(
    `${API_PORT}/admin/category-manage/modal-list/children?parentCdId=${encodeURIComponent(
      parentCdId
    )}`,
    {
      // headers: { Authorization: localStorage.getItem("__token__") },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};

/**
 * 카테고리 병합 모달 - 자신 제외 상위 카테고리 리스트
 */
export const fetchGetParentCategoryList = async (excludeCdId) => {
  const fetchResult = await fetch(
    `${API_PORT}/admin/category-manage/modal-list/parent?excludeCdId=${encodeURIComponent(
      excludeCdId
    )}`,
    {
      // headers: { Authorization: localStorage.getItem("__token__") },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};

/**
 * 카테고리 추가 (SELECT/INSERT)
 * 요청: AdminCampaignCategoryVO (JSON)
 * 응답: AjaxResponse -> body: boolean
 */
export const fetchAddCampaignCategory = async (adminCampaignCategoryVO) => {
  const fetchResult = await fetch(`${API_PORT}/admin/category-manage/add`, {
    method: "POST",
    body: JSON.stringify(adminCampaignCategoryVO),
    headers: {
      "Content-Type": "application/json",
      // Authorization: localStorage.getItem("__token__"),
    },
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
 * 카테고리 분할 (UPDATE)
 */
export const fetchDivCampaignCategory = async (adminCampaignCategoryVO) => {
  const fetchResult = await fetch(`${API_PORT}/admin/category-manage/div`, {
    method: "POST",
    body: JSON.stringify(adminCampaignCategoryVO),
    headers: {
      "Content-Type": "application/json",
      // Authorization: localStorage.getItem("__token__"),
    },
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
 * 카테고리 병합 (UPDATE)
 */
export const fetchMergeCampaignCategory = async (adminCampaignCategoryVO) => {
  const fetchResult = await fetch(`${API_PORT}/admin/category-manage/merge`, {
    method: "POST",
    body: JSON.stringify(adminCampaignCategoryVO),
    headers: {
      "Content-Type": "application/json",
      // Authorization: localStorage.getItem("__token__"),
    },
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
 * 카테고리 노출 순서 변경 (UPDATE)
 */
export const fetchChangeOrderCampaignCategory = async (
  adminCampaignCategoryVO
) => {
  const fetchResult = await fetch(
    `${API_PORT}/admin/category-manage/change-order`,
    {
      method: "POST",
      body: JSON.stringify(adminCampaignCategoryVO),
      headers: {
        "Content-Type": "application/json",
        // Authorization: localStorage.getItem("__token__"),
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
