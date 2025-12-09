export const fetchDashboardData = async () => {
  const token = localStorage.getItem("_token_");
  const fetchResult = await fetch("/api/blog/dashboard", {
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
