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
      `/api/v1/campaign/list/${usrId}?pageNo=${pageNo}&searchKeyword=${searchKeyword}&sortBy=${filter}`
  );

  const json = await fetchResult.json();
  // console.log(json);
  return json;
};

export const fetchGetApplicants = async ({
  cmpnId,
  sortCol = "",
  order = "",
  pageNo = 0,
}) => {
  const fetchResult = await fetch(
    API_PORT +
      `/api/v1/campaign/applicant/${cmpnId}?pageNo=${pageNo}&sortCol=${sortCol}&order=${order}`
  );

  const json = await fetchResult.json();
  console.log(json);
  return json;
};
// ========================================================================= 태현
export const fetchGetCampaignMain = async () => {
  const fetchResult = await fetch(
    `http://192.168.211.11:8080/api/v1/boards?pageNo=${pageNo}&listSize=20`,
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
