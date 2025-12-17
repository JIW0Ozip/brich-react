import { API_PORT } from "../../common/commonVariables.js";

export const fetchCreateUser = async (formData, roleType) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user?roleType=${roleType}`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

//회원가입 아이디 중복체크
export const fetchCheckId = async (id) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user/duplicate?logId=${id}`
  );
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

export const fetchJwt = async (logId, pswrd) => {
  const fetchResult = await fetch(`${API_PORT}/auth`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ logId, pswrd }),
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};

export const fetchUserInfo = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/account`, {
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body; // <-- return the user info body so callers receive it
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
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

//아이디 찾기
export const fetchGetUserId = async (name, email) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/user/id?nm=${name}&eml=${email}`
  );
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json.body;
};

//비밀번호 재설정
export const fetchUpdatePassword = async (logId, password) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      logId: logId,
      pswrd: password,
    }),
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

//OAuth 유저 최초 로그인 시 ROLE 설정
export const fetchUpdateRole = async (role) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/role?role=${role}`, {
    method: "PUT",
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

//계정 정보 가져오기
export const fetchGetAccountInfo = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/account`, {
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

//계정 정보 수정하기
export const fetchUpdateAccountInfo = async (formData) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/account`, {
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    method: "PUT",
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

//계정 비밀번호 업데이트
export const fetchUpdateAccountPassword = async (formData) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/reset-password`, {
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    method: "PUT",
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

//구독 정보 가져오기
export const fetchGetSubscriptionInfo = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/subscription-info`, {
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

//OAuth 광고주 사업자 정보 등록
export const fetchUpdateCompanyInfo = async (formData) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/user/oauth`, {
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    method: "PUT",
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
