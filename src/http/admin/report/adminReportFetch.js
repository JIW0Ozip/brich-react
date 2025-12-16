import { API_PORT } from "@/common/commonVariables.js";

/**
 * 신고 목록
 * @returns
 */
export const fetchGetReportList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/report-list`, {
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
 * 신고 상세
 */
export const fetchGetReportDetail = async (rptId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/report-detail/${rptId}`,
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
 * 신고 당한 사용자의 징계 횟수
 */
export const fetchGetReportedCount = async (rptedUsrId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/user-penalty-count/${rptedUsrId}`,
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
 * 신고 처리
 */
export const fetchReportPenaltyProcess = async (rptId, requestData) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/report-penalty/${rptId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("_token_"),
      },
      body: JSON.stringify(requestData),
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
