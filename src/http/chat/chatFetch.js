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
    `${API_PORT}/api/v1/chat?status=${status}&pageNo=${pageNo}&cmpnId=${cmpnId}`,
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

//채팅방의 캠페인 정보
export const fetchGetChatRoomBaseInfo = async (chtRmId) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/chat/${chtRmId}`, {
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

//채팅방용 Fetch
export const fetchGetChatRoomMessageList = async ({
  page = 0,
  size = 10,
  chtRmId,
}) => {
  const fetchResult = await fetch(
    `${API_PORT}/api/v1/chat/messages?chtRmId=${chtRmId}&size=${size}&page=${page}`,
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
export const fetchSendMessageWithFile = async ({
  chtRmId,
  usrId,
  msgCn,
  nm,
  cmpny,
  files,
}) => {
  const formData = new FormData();
  formData.append("chtRmId", chtRmId);
  formData.append("usrId", usrId);
  formData.append("msgCn", msgCn || "");
  formData.append("nm", nm);
  formData.append("cmpny", cmpny);

  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append("files", file);
    });
  }

  const fetchResult = await fetch(`${API_PORT}/api/v1/chat/message`, {
    method: "POST",
    headers: {
      Authorization: localStorage.getItem("_token_"),
    },
    body: formData,
  });

  if (!fetchResult.ok) {
    const errorText = await fetchResult.text();
    console.error("파일 전송 실패:", errorText);
    throw new Error("파일 전송에 실패했습니다.");
  }

  const json = await fetchResult.json();
  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  console.log("파일 전송 성공:", json);

  return json.body?.data || json.body || json;
};

//채팅방 나가기
export const fetchLeaveChatRoom = async (chtRmId) => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/chat/leave`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("_token_"),
    },
    body: chtRmId,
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

// 내 채팅방 아이디 목록 (알림, 채팅방 목록에서 메시지 업데이트 용)
export const fetchGetMyRoomIdList = async () => {
  const fetchResult = await fetch(`${API_PORT}/api/v1/chat/my-rooms`, {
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
