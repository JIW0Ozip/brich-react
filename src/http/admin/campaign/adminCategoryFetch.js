import { API_PORT } from "../../../common/commonVariables";

/**
 * 공통 fetch 유틸 (AjaxResponse 기준)
 */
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
 * 카테고리 목록 (AjaxResponse -> body: List<AdminCampaignCategoryVO>)
 * GET /api/v1/campaign/admin/categories
 */
export const fetchGetCampaignCategoryList = async () => {
  const json = await fetchJson(`${API_PORT}/api/v1/campaign/admin/categories`);
  return json.body;
};

/**
 * 카테고리 분할 모달 - 자신의 하위 카테고리 리스트
 * GET /api/v1/campaign/admin/categories/{parentCdId}/children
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
 * GET /api/v1/campaign/admin/categories/parents?excludeCdId=...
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
 * POST /api/v1/campaign/admin/categories
 * 요청: AdminCampaignCategoryVO
 * 응답: AjaxResponse -> body: boolean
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
 * PUT /api/v1/campaign/admin/categories/div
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
 * PUT /api/v1/campaign/admin/categories/merge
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
 * PUT /api/v1/campaign/admin/categories/order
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
