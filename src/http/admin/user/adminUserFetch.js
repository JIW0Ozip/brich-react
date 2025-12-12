import { API_PORT } from "../../../common/commonVariables";

/**
 * 회원 리스트 - 전체
 */
export const fetchGetAllUserList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/users`, {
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
 * 회원 리스트 - 블로거
 */
export const fetchGetBloggerList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/bloggers`, {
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
 * 회원 리스트 - 광고주
 */
export const fetchGetAdvertiserList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/advertisers`, {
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
 * 회원 상세 정보
 */
export const fetchGetUserDetail = async (usrId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/user-detail/${usrId}`,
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
  console.log(json.body);
  return json.body;
};

/**
 * 블로그 전체 카테고리 리스트
 */
export const fetchGetBlogCategoryList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/admin/blogcategory-list`, {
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
  console.log(json.body);
  return json.body;
};

/**
 * 회원 정보 수정
 */
export async function fetchUpdateUser(formData) {
  const fetchResult = await fetch(`${API_PORT}/api/admin/user-update`, {
    method: "POST",
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    body: formData,
  });

  if (!fetchResult.ok) {
    throw new Error("서버 연결 실패");
  }

  const json = await fetchResult.json();
  console.log(json);

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }
  console.log(json.body);
  return json.body;
}

/**
 * 블로거 - 블로그 주소 수동 인증
 */
export const fetchPutBlogAddressCertify = async (requestData) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/blog-address-certify/${requestData.usrId}`,
    {
      method: "PUT",
      body: JSON.stringify(requestData),
      headers: {
        "Content-Type": "application/json",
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

  return json.body;
};

/**
 * 광고주 - 가입 승인
 */
export const fetchApproveUser = async (usrId, adminId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/regist-approve/${usrId}`,
    {
      method: "PUT",
      body: JSON.stringify({ adminId: adminId }),
      headers: {
        "Content-Type": "application/json",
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

  return json.body;
};

/**
 * 광고주 - 가입 반려
 */
export const fetchRejectUser = async (usrId, adminId) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/regist-reject/${usrId}`,
    {
      method: "PUT",
      body: JSON.stringify({ adminId: adminId }),
      headers: {
        "Content-Type": "application/json",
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

  return json.body;
};

// 회원 징계 (경고/영구 정지)
export const fetchPenaltyProcess = async (requestData) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/admin/user-panelty/${requestData.usrId}`,
    {
      method: "POST",
      body: JSON.stringify(requestData),
      headers: {
        "Content-Type": "application/json",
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

  return json.body;
};
