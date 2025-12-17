import { API_PORT } from "../../../common/commonVariables";

const fetchJson = async (url, options = {}) => {
  const token = localStorage.getItem("_token_");

  const fetchResult = await fetch(url, {
    ...options,
    headers: {
      Authorization: token,
      ...(options.headers || {}),
    },
  });

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();

  if (json?.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};

/**
 * 카테고리 목록
 */
export const fetchGetCampaignCategoryList = async () => {
  const json = await fetchJson(`${API_PORT}/api/v1/campaign/admin/categories`);
  return json.body;
};

/**
 * 카테고리 분할 모달 - 자신의 하위 카테고리 리스트
 */
export const fetchGetChildrenCategoryList = async (parentCdId) => {
  const json = await fetchJson(
    `${API_PORT}/api/v1/campaign/admin/categories/${encodeURIComponent(
      parentCdId
    )}/children`
  );
  return json.body;
};

/**
 * 카테고리 병합 모달 - 자신 제외 상위 카테고리 리스트
 */
export const fetchGetParentCategoryList = async (excludeCdId) => {
  const json = await fetchJson(
    `${API_PORT}/api/v1/campaign/admin/categories/parents?excludeCdId=${encodeURIComponent(
      excludeCdId
    )}`
  );
  return json.body;
};

/**
 * 카테고리 추가 (SELECT/INSERT)
 */
export const fetchAddCampaignCategory = async (adminCampaignCategoryVO) => {
  const json = await fetchJson(`${API_PORT}/api/v1/campaign/admin/categories`, {
    method: "POST",
    body: JSON.stringify(adminCampaignCategoryVO),
    headers: { "Content-Type": "application/json" },
  });

  return json.body;
};

/**
 * 카테고리 분할 (UPDATE)
 */
export const fetchDivCampaignCategory = async (adminCampaignCategoryVO) => {
  const json = await fetchJson(
    `${API_PORT}/api/v1/campaign/admin/categories/div`,
    {
      method: "PUT",
      body: JSON.stringify(adminCampaignCategoryVO),
      headers: { "Content-Type": "application/json" },
    }
  );

  return json.body;
};

/**
 * 카테고리 병합 (UPDATE)
 */
export const fetchMergeCampaignCategory = async (adminCampaignCategoryVO) => {
  const json = await fetchJson(
    `${API_PORT}/api/v1/campaign/admin/categories/merge`,
    {
      method: "PUT",
      body: JSON.stringify(adminCampaignCategoryVO),
      headers: { "Content-Type": "application/json" },
    }
  );

  return json.body;
};

/**
 * 카테고리 노출 순서 변경 (UPDATE)
 */
export const fetchChangeOrderCampaignCategory = async (
  adminCampaignCategoryVO
) => {
  const json = await fetchJson(
    `${API_PORT}/api/v1/campaign/admin/categories/order`,
    {
      method: "PUT",
      body: JSON.stringify(adminCampaignCategoryVO),
      headers: { "Content-Type": "application/json" },
    }
  );

  return json.body;
};
