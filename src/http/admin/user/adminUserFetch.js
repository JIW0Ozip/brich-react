import { API_PORT } from "../../../common/commonVariables";

/**
 * 회원 리스트 - 전체
 */
export const fetchGetAllUserList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/users`, {
    // headers: {
    //   Authorization: localStorage.getItem("__token__"),
    // },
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
 * 회원 리스트 - 블로거
 */
export const fetchGetBloggerList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/bloggers`, {
    // headers: {
    //   Authorization: localStorage.getItem("__token__"),
    // },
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
 * 회원 리스트 - 광고주
 */
export const fetchGetAdvertiserList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/advertisers`, {
    // headers: {
    //   Authorization: localStorage.getItem("__token__"),
    // },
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
 * 회원 상세 정보
 */
export const fetchGetUserDetail = async (usrId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/user-detail/${usrId}`,
    {
      // headers: {
      //   Authorization: localStorage.getItem("__token__"),
      // },
    }
  );

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }
  console.log(json.body);
  return json.body;
};

/**
 * 회원 정보 수정 - 블로거
 */
/**
 * 회원 정보 수정 - 광고주
 */

/**
 * 블로거 - 블로그 주소 수동 인증
 */

/**
 * 광고주 - 가입 승인
 */
export const fetchApproveUser = async (usrId, adminId) => {};

/**
 * 광고주 - 가입 반려
 */
export const fetchRejectUser = async (usrId, adminId) => {};

// 회원 징계
