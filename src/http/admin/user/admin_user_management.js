export const adminFatcher = async () => {
  const fetchResult = await fetch("http://192.168.0.27:8080/API주소", {
    headers: {
      Authorization: localStorage.getItem("__token__"),
    },
  });

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};

// 회원 리스트
// 전체
export const fetchGetAllUserList = async () => {
  const fetchResult = await fetch("http://192.168.0.27:8080/API주소", {
    headers: {
      Authorization: localStorage.getItem("__token__"),
    },
  });

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  return json;
};

// 블로거
export const fetchGetBloggerList = async () => {
  return undefined;
};
// 광고주
export const fetchGetAdvertiserList = async () => {
  return undefined;
};

// 회원 상세 정보
// 블로거
// 광고주

// 회원 정보 수정
// 블로거
// 광고주

// 블로거 - 블로그 주소 수동 인증

// 광고주 - 가입 승인/반려 처리

// 회원 징계
