import { API_PORT } from "../../../common/commonVariables.js";

/**
 * 문의 리스트
 */
export const fetchGetInqrList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/inqr-list`, {
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

/**
 * 문의 상세 정보
 */
export const fetchGetInqrDetail = async (inqrId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/inqr-detail/${inqrId}`,
    {
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

/**
 * 문의 답변 등록
 */
export const fetchAnsrRegist = async (formData) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/inqr-ansr-regist/${formData.inqrId}`,
    {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("_token_"),
      },
      body: formData,
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};
