import { API_PORT } from "../../common/commonVariables";

export const fetchGetReportList = async ({ usrId, pageNo = 0 }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/report?rptrUsrId=${usrId}&pageNo=${pageNo}`,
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

  return json;
};

export const fetchGetReportDetail = async (reportId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/report/view/${reportId}`,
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

  return json;
};

export const fetchGetBaseReportInfo = async (targetUsrId) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/report/${targetUsrId}`, {
    headers: {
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

  return json.body;
};

export const fetchCreateReport = async (formData) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/report`, {
    method: "POST",
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    body: formData,
  });

  console.log(fetchResult);

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};
