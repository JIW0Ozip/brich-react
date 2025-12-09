import { API_PORT } from "../../common/commonVariables";

export const fetchGetCampaignList = async ({ status = "all", pageNo = 0 }) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/chat/campaigns?status=${status}&pageNo=${pageNo}`,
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

export const fetchGetChatRoomList = async ({
  status = "all",
  pageNo = 0,
  cmpnId,
}) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/chat/rooms?status=${status}&pageNo=${pageNo}&cmpnId=${cmpnId}`,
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
