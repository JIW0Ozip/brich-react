import { API_PORT } from "../../common/commonVariables";

//이메일 인증 코드 발급
export const fetchCreateEmailCode = async (email) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/email/send?email=${email}`,
    {
      method: "POST",
      credentials: "include",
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

//이메일 인증
export const fetchVerifytEmailCode = async (email, code) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/email/verify?email=${email}&code=${code}`,
    {
      method: "POST",
      credentials: "include",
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
