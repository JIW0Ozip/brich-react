import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Client } from "@stomp/stompjs";
import { UserContext } from "../../contexts/UserContext";
import {
  fetchGetChatRoomBaseInfo,
  fetchGetChatRoomMessageList,
  fetchSendMessageWithFile,
  fetchLeaveChatRoom,
} from "../../http/chat/chatFetch.js";
import { API_PORT } from "../../common/commonVariables.js";
import { handleFileDownload } from "../../common/fileDownload.js";
import { ChatRoomLeaveModal } from "../../ui/Modal.jsx";

export default function ChatRoom() {
  const { state } = useLocation();
  const chtRmId = state?.chtRmId;
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const lastScrollTop = useRef(null);
  const canLoadMore = useRef(true);

  // 상태 관리
  const [campaign, setCampaign] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  // 페이징 관련
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);
  const pageSize = 20;

  // WebSocket 관련
  const stompClientRef = useRef(null);
  const messageContainerRef = useRef(null);
  const fileInputRef = useRef(null);
  const isFirstLoadRef = useRef(true);
  const menuRef = useRef(null); // 메뉴 ref 추가

  // 사용자 정보
  const myId = user?.usrId;
  const myName = user?.nm;
  const myCmpny = user?.cmpny;

  // 초기 로드
  useEffect(() => {
    if (!myId) {
      console.log("myId가 아직 로드되지 않았습니다. 대기 중...");
      return;
    }

    console.log("ChatRoom 초기화 시작 - myId:", myId);

    if (isLoading || messages.length > 0) {
      console.log("이미 로딩 중이거나 메시지 있음 - 중복 방지");
      return;
    }

    loadCampaignInfo();
    loadChatMessages(0);
    connectWebSocket();

    return () => {
      console.log("ChatRoom cleanup - WebSocket 연결 해제");
      disconnectWebSocket();
    };
  }, [chtRmId, myId]);

  // 캠페인 정보 로드
  const loadCampaignInfo = async () => {
    try {
      const data = await fetchGetChatRoomBaseInfo(chtRmId);
      setCampaign(data);
    } catch (error) {
      console.error("캠페인 정보 로드 실패:", error);
      alert("캠페인 정보를 불러오는데 실패했습니다.");
    }
  };

  // 메시지 목록 로드
  const loadChatMessages = async (page) => {
    if (isLoading || (!hasMoreMessages && page > 0)) return;

    setIsLoading(true);

    try {
      const response = await fetchGetChatRoomMessageList({
        chtRmId,
        page,
        size: pageSize,
      });

      console.log("메시지 로드 결과:", response);

      const data = response.body || response;

      if (data.messages && data.messages.length > 0) {
        setHasMoreMessages(data.hasNext);

        if (page === 0) {
          setMessages(data.messages);
          setIsInitialLoading(false);

          requestAnimationFrame(() => {
            scrollToBottom();
          });
        } else {
          const container = messageContainerRef.current;
          const scrollHeight = container.scrollHeight;
          const scrollTop = container.scrollTop;

          setMessages((prev) => {
            const newMessages = [...data.messages].reverse();
            return [...newMessages, ...prev];
          });

          setTimeout(() => {
            if (container) {
              const newScrollHeight = container.scrollHeight;
              container.scrollTop =
                scrollTop + (newScrollHeight - scrollHeight);
            }
          }, 1);
        }
        setCurrentPage(page);
      } else {
        console.log("더 이상 메시지가 없습니다.");
        setHasMoreMessages(false);
        if (page === 0) {
          setIsInitialLoading(false);
        }
      }
    } catch (error) {
      console.error("메시지 로드 실패:", error);
      setIsInitialLoading(false);
    } finally {
      setIsLoading(false);
      isFirstLoadRef.current = false;
    }
  };

  // WebSocket 연결
  const connectWebSocket = () => {
    if (!myId) {
      console.log("myId가 없어서 WebSocket 연결을 건너뜁니다.");
      return;
    }

    if (stompClientRef.current?.connected) {
      console.log("이미 WebSocket이 연결되어 있습니다.");
      return;
    }

    if (stompClientRef.current?.active) {
      console.log("WebSocket 연결 진행 중입니다.");
      return;
    }

    console.log("=== WebSocket 연결 시작 ===");
    console.log("myId:", myId);

    const wsUrl = `ws:///3.38.95.135:8080/ws-chat`;
    console.log(wsUrl);

    const stompClient = new Client({
      brokerURL: wsUrl,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,

      onConnect: (frame) => {
        console.log("WebSocket 연결 성공:", frame);
        console.log("연결 시 myId:", myId);

        // 채팅방 메시지 구독
        stompClient.subscribe(`/topic/chat/${chtRmId}`, (message) => {
          const chatMessage = JSON.parse(message.body);
          console.log("메시지 수신:", chatMessage);

          setMessages((prev) => {
            const isDuplicate = prev.some(
              (msg) => msg.chtMsgId === chatMessage.chtMsgId
            );

            if (isDuplicate) {
              return prev;
            }

            const newMessages = [...prev, chatMessage];

            // 파일이 있으면 500ms, 없으면 50ms 지연
            const hasFiles =
              chatMessage.fileList && chatMessage.fileList.length > 0;
            const delay = hasFiles ? 400 : 150;
            setTimeout(() => scrollToBottom(), delay);
            return newMessages;
          });

          // 다른 사람의 메시지면 읽음 처리
          if (chatMessage.usrId && chatMessage.usrId !== myId) {
            console.log(
              "상대방 메시지 - 읽음 처리:",
              chatMessage.usrId,
              "vs",
              myId
            );
            markMessagesAsRead(stompClient);
          } else {
            console.log("내 메시지 - 읽음 처리 안 함");
          }
        });

        // 읽음 처리 알림 구독
        stompClient.subscribe(`/topic/chat/${chtRmId}/read`, (message) => {
          const readInfo = JSON.parse(message.body);
          console.log("읽음 처리 알림 수신:", readInfo);

          // 상대방이 읽음 처리를 했다면 내 메시지들을 읽음 처리
          if (readInfo.usrId && readInfo.usrId !== myId) {
            console.log("상대방이 메시지를 읽음 - 내 메시지 읽음 처리");

            setMessages((prev) =>
              prev.map((msg) => {
                if (msg.usrId === myId && msg.rdYn === "N") {
                  return { ...msg, rdYn: "Y" };
                }
                return msg;
              })
            );
          }
        });
        markMessagesAsReadOnEnter(stompClient);
      },

      onStompError: (frame) => {
        console.error("STOMP 에러:", frame.headers["message"]);
        console.error("에러 상세:", frame.body);
      },

      onWebSocketError: (error) => {
        console.error("WebSocket 연결 실패:", error);
      },
    });

    stompClient.activate();
    stompClientRef.current = stompClient;
  };

  // WebSocket 연결 해제
  const disconnectWebSocket = () => {
    if (stompClientRef.current?.connected) {
      stompClientRef.current.deactivate();
      console.log("WebSocket 연결 해제");
    }
  };

  // 입장 시 읽음 처리 (상대방 메시지가 있을 때만)
  const markMessagesAsReadOnEnter = (client = stompClientRef.current) => {
    if (!myId) {
      console.log("myId가 없어서 읽음 처리를 건너뜁니다.");
      return;
    }

    console.log(messages);

    console.log("입장 시: 읽지 않은 상대방 메시지 있음 - 읽음 처리 시도");

    if (client?.connected) {
      const payload = {
        chtRmId,
        usrId: myId,
      };
      client.publish({
        destination: "/app/chat/read",
        body: JSON.stringify(payload),
      });
      console.log("입장 시 읽음 처리 전송:", payload);

      // UI 업데이트
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.usrId !== myId && msg.rdYn === "N") {
            return { ...msg, rdYn: "Y" };
          }
          return msg;
        })
      );
    }
  };

  // 실시간 메시지 수신 시 읽음 처리
  const markMessagesAsRead = (client = stompClientRef.current) => {
    if (!myId) {
      console.log("myId가 없어서 읽음 처리를 건너뜁니다.");
      return;
    }

    console.log("실시간 읽음 처리 시도 - myId:", myId);

    if (client?.connected) {
      const payload = {
        chtRmId,
        usrId: myId,
      };
      client.publish({
        destination: "/app/chat/read",
        body: JSON.stringify(payload),
      });
      console.log("읽음 처리 전송:", payload);

      // UI 업데이트
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.usrId !== myId && msg.rdYn === "N") {
            return { ...msg, rdYn: "Y" };
          }
          return msg;
        })
      );
    }
  };

  // 메시지 전송
  const sendMessage = () => {
    console.log(myId);
    const content = messageInput.trim();

    if (!content) {
      alert("메시지를 입력해주세요.");
      return;
    }

    if (!stompClientRef.current?.connected) {
      alert("채팅 서버와 연결되지 않았습니다. 잠시 후 다시 시도해주세요.");
      connectWebSocket();
      return;
    }

    const chatMessage = {
      chtRmId,
      usrId: myId,
      msgCn: content,
      nm: myName,
      cmpny: myCmpny,
    };

    console.log("메시지 전송:", chatMessage);

    stompClientRef.current.publish({
      destination: "/app/chat/send",
      body: JSON.stringify(chatMessage),
    });

    setMessageInput("");
  };

  // 파일 메시지 전송
  const sendFileMessage = async (files) => {
    if (!files || files.length === 0) return;

    try {
      await fetchSendMessageWithFile({
        chtRmId,
        usrId: myId,
        msgCn: "",
        nm: myName,
        cmpny: myCmpny,
        files,
      });

      console.log("파일 전송 성공");
    } catch (error) {
      console.error("파일 전송 실패:", error);
      alert("파일 전송에 실패했습니다.");
    }
  };

  // 스크롤 최하단 이동
  const scrollToBottom = () => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  };

  // 스크롤 이벤트 - 상단 도달 시 이전 메시지 로드
  const handleScroll = () => {
    const container = messageContainerRef.current;
    if (!container || isLoading || !hasMoreMessages || !canLoadMore.current) {
      return;
    }

    const currentScrollTop = container.scrollTop;

    const isScrollingUp =
      lastScrollTop.current === null ||
      currentScrollTop < lastScrollTop.current;

    if (isScrollingUp && currentScrollTop < 20) {
      console.log("위로 스크롤 + 상단 근처 - 이전 메시지 로드");
      loadChatMessages(currentPage + 1);

      canLoadMore.current = false;
      setTimeout(() => {
        canLoadMore.current = true;
      }, 1000);
    }

    lastScrollTop.current = currentScrollTop;
  };

  // Enter 키 처리
  const handleKeyDown = (e) => {
    if (e.isComposing || e.keyCode === 229) return;

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 파일 선택
  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      sendFileMessage(Array.from(files));
      e.target.value = "";
    }
  };

  // 뒤로가기
  const handleGoBack = () => {
    navigate(-1);
  };

  // 캠페인 상세로 이동
  const handleCampaignClick = () => {
    if (campaign?.cmpnId) {
      navigate(`/campaign/main/detail`, {
        state: { cmpnId: campaign?.cmpnId },
      });
    }
  };

  // 신고하기
  const handleReport = () => {
    let targetUsrId;

    if (campaign?.usrId !== myId) {
      // 내가 블로거인 경우 -> 광고주 신고
      targetUsrId = campaign?.usrId;
    } else {
      // 내가 광고주인 경우 -> 블로거 신고
      const otherUserMessage = messages.find((msg) => msg.usrId !== myId);
      targetUsrId = otherUserMessage?.usrId;
    }

    if (!targetUsrId) {
      alert("상대방 정보를 찾을 수 없습니다.");
      return;
    }

    navigate(`/report/write`, {
      state: { targetUsrId },
    });
  };

  // 채팅방 나가기 버튼 클릭
  const handleLeaveChatRoomClick = () => {
    setShowMenu(false);
    setShowLeaveModal(true);
  };

  // 채팅방 나가기 확인
  const confirmLeaveChatRoom = async () => {
    setShowLeaveModal(false);
    try {
      const result = await fetchLeaveChatRoom(chtRmId);
      alert(result.message);
      navigate(-1);
    } catch (error) {
      console.error("채팅방 나가기 실패:", error);
      alert("채팅방 나가기에 실패했습니다.");
    }
  };

  // 메뉴 외부 클릭 처리
  useEffect(() => {
    const handleClickOutside = (event) => {
      // menuRef 밖을 클릭했을 때만 메뉴 닫기
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [showMenu]);

  // 초기 로딩 중일 때는 메시지 컨테이너를 숨김
  if (isInitialLoading) {
    return (
      <div className="chat-main">
        <div className="content-box-c">
          <img
            src="/img/arrow-left.png"
            className="arrow-back"
            onClick={handleGoBack}
            alt="뒤로가기"
          />
          <div className="content-title">
            <div className="content-title-text">{campaign?.cmpnTitle}</div>
          </div>
          <div className="message-container">
            {/* 로딩 중 표시 (선택사항) */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-main">
      <div className="content-box-c">
        <img
          src="/img/arrow-left.png"
          className="arrow-back"
          onClick={handleGoBack}
          alt="뒤로가기"
        />

        <div className="content-title">
          <div
            className="content-title-text"
            onClick={handleCampaignClick}
            style={{ cursor: "pointer" }}
          >
            {campaign?.cmpnTitle}
          </div>
          <div className="chatroom-extra" ref={menuRef}>
            <img
              src="/img/more-horizontal.png"
              className="chat-leave-btn-rm"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
                console.log("showMenu", showMenu);
              }}
              alt="메뉴"
            />
            {showMenu && (
              <>
                <div
                  className="report-btn-rm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReport();
                  }}
                >
                  신고하기
                </div>
                <div
                  className="leave-chat-btn-rm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLeaveChatRoomClick();
                  }}
                >
                  채팅방 나가기
                </div>
              </>
            )}
          </div>
        </div>

        <div
          className="message-container"
          ref={messageContainerRef}
          onScroll={handleScroll}
        >
          {messages.map((message, index) => (
            <MessageItem
              key={`${message.chtMsgId}-${index}`}
              message={message}
              myId={myId}
            />
          ))}
        </div>

        <div className="chat-message-input">
          <textarea
            className="chat-text-input"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="메시지를 입력하세요"
          />
          <input
            type="file"
            ref={fileInputRef}
            multiple
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <img
            className="file-insert"
            src="/img/file.png"
            onClick={() => fileInputRef.current?.click()}
            alt="파일 첨부"
          />
          <button className="chat-send-btn" type="button" onClick={sendMessage}>
            전송
          </button>
        </div>
      </div>

      {/* 채팅방 나가기 모달 */}
      <ChatRoomLeaveModal
        show={showLeaveModal}
        onCancel={() => setShowLeaveModal(false)}
        onConfirm={confirmLeaveChatRoom}
      />
    </div>
  );
}

// 메시지 아이템 컴포넌트
const MessageItem = ({ message, myId }) => {
  const formattedTime = formatChatDate(message.crtDt);
  const isMyMessage = message.usrId === myId;

  const messageContent = message.msgCn?.trim() || "";

  const senderName =
    (message.cmpny === "null" ? null : message.cmpny)?.trim() ||
    message?.usrNm ||
    message?.nm ||
    "알 수 없음";

  if (isMyMessage) {
    return (
      <div className="my-message">
        {message.rdYn === "Y" && (
          <img className="read-check" src="/img/read_receipt.png" alt="읽음" />
        )}
        <div className="message-time">{formattedTime}</div>
        <div className="message-content-wrapper">
          <FileDisplay message={message} />
          {messageContent && (
            <div className="my-message-text">{messageContent}</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="other-message">
      <div className="other-message-text-box">
        <div className="other-name">{senderName}</div>
        <div className="message-content-wrapper">
          <FileDisplay message={message} />
          {messageContent && (
            <div className="other-message-text">{messageContent}</div>
          )}
        </div>
      </div>
      <div className="message-time">{formattedTime}</div>
    </div>
  );
};

// 파일 표시 컴포넌트
const FileDisplay = ({ message }) => {
  if (
    !message.attchGrpId ||
    !message.fileList ||
    message.fileList.length === 0
  ) {
    return null;
  }

  return (
    <>
      {message.fileList.map((file, index) => {
        const ext = file.flNm
          ? file.flNm.substring(file.flNm.lastIndexOf(".") + 1).toLowerCase()
          : "";
        const fileUrl = `${API_PORT}/file/${message.usrId}/${message.attchGrpId}/${file.flId}`;
        const isImage = ["jpg", "jpeg", "png", "gif", "webp"].includes(ext);

        if (isImage) {
          return (
            <a
              key={index}
              href={fileUrl}
              onClick={(e) => {
                e.preventDefault();
                const handler = handleFileDownload(file.fiId, file);
                if (typeof handler === "function") {
                  handler(e);
                }
              }}
            >
              <img className="chat-img" src={fileUrl} alt={file.flNm} />
            </a>
          );
        }

        return (
          <div
            key={index}
            className="chat-file"
            onClick={(e) => {
              e.preventDefault();
              const handler = handleFileDownload(file.fiId, file);
              if (typeof handler === "function") {
                handler(e);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <a href={fileUrl} onClick={(e) => e.preventDefault()}>
              {file.flNm}
            </a>
          </div>
        );
      })}
    </>
  );
};

// 시간 포맷팅 함수
const formatChatDate = (isoString) => {
  if (!isoString) return "";

  const date = new Date(isoString);
  const now = new Date();

  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const hh = date.getHours();
  const mm = date.getMinutes();

  const nowY = now.getFullYear();
  const nowM = now.getMonth() + 1;
  const nowD = now.getDate();

  const two = (n) => String(n).padStart(2, "0");

  // 오늘 날짜
  if (y === nowY && m === nowM && d === nowD) {
    const ampm = hh < 12 ? "오전" : "오후";
    let hour12 = hh % 12;
    if (hour12 === 0) hour12 = 12;
    return `${ampm} ${hour12}:${two(mm)}`;
  }

  // 올해
  if (y === nowY) {
    return `${two(m)}.${two(d)}`;
  }

  // 다른 연도
  return `${y}.${two(m)}.${two(d)}`;
};
