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
    credentials: "include",
    method: "POST",
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};

export const fetchVerifyBlog = async (usrId, blogUrl) => {
  const token = localStorage.getItem("_token_");
  try {
    const response = await fetch(`${API_PORT}/api/v1/crawling/verify`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        usrId: usrId,
        blogUrl: blogUrl,
      }),
    });

    if (!response.ok) {
      throw new Error("Network error");
    }
    console.log(response);
    const json = await response.json();
    return json.body; // { success: true/false, message: "..." }
  } catch (err) {
    console.error(err);
    return { success: false, message: "서버 통신 실패" };
  }
};

export const fetchBlogManagePosts = async (usrId) => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch(`${API_PORT}/api/v1/blog/manage/${usrId}`, {
    headers: {
      Authorization: token,
    },
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};

export const fetchBlogDetails = async (usrId) => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch(`${API_PORT}/api/v1/blog/details/${usrId}`, {
    headers: {
      Authorization: token,
    },
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};

export const fetchReturnReason = async (pstId) => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/blog/return-reason/${pstId}`,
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

export const fetchBlogInfo = async (usrId) => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch(`${API_PORT}/api/v1/blog/info/${usrId}`, {
    headers: {
      Authorization: token,
    },
  });
  if (!fetchResult.ok) {
    throw new Error("서버와 통신에 실패했습니다.");
  }
  const json = await fetchResult.json();
  return json.body;
};
