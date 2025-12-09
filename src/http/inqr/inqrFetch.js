import { API_PORT } from "../../common/commonVariables";

export const fetchGetInqrList = async ({ usrId, pageNo = 0 }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/inqr?inqrUsrId=${usrId}&pageNo=${pageNo}`,
    {
      // headers: {
      //   Authorization: localStorage.getItem("_token_"),
      // },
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

export const fetchGetInqrDetail = async (inqrId) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/inqr/${inqrId}`, {
    // headers: {
    //   Authorization: localStorage.getItem("_token_"),
    // },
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

export const fetchGetInqrCategory = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/inqr/category`, {
    // headers: {
    //   Authorization: localStorage.getItem("_token_"),
    // },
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

export const fetchCreateInqr = async (formData) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/inqr`, {
    method: "POST",
    // headers: {
    //   Authorization: localStorage.getItem("_token_"),
    // },
    body: formData,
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
