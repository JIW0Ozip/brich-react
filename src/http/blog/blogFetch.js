import { API_PORT } from "../../common/commonVariables";

export const fetchDashboardData = async (usrId) => {
  const token = localStorage.getItem("_token_");

  const fetchResult = await fetch(
    `${API_PORT}/api/v1/blog/dashboard/${usrId}`,
    {
      headers: {
        Authorization: token,
      },
    }
  );
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};

export const fetchGeneratedCode = async () => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch(`${API_PORT}/api/v1/crawling/verify-code`, {
    headers: {
      Authorization: token,
    },
    method: "POST",
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};
