import { API_PORT } from "../../common/commonVariables";

export const fetchCreateUser = async (formData, roleType) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user?roleType=${roleType}`,
    {
      method: "POST",
      // headers: {
      //   Authorization: localStorage.getItem("_token_"),
      // },
      body: formData,
    }
  );
  console.log(fetchResult);

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();

  return json.body;
};

//회원가입 아이디 중복체크
export const fetchCheckId = async (id) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user/duplicate?logId=${id}`,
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

  return json.body;
};

//카테고리 지역 리스트
export const fetchGetCategoriesAndAreas = async () => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user/categories-and-cities`
  );
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();

  return json.body;
};
