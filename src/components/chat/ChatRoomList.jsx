import React, { useState, useEffect, useContext } from "react";
import { fetchGetChatRoomList } from "../../http/chat/chatFetch";
import { UserContext } from "../../contexts/UserContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function ChatRoomList() {
  const naviagate = useNavigate();
  const { user } = useContext(UserContext);
  const { state } = useLocation();
  const cmpnId = state?.cmpnId;
  const [currentFilter, setCurrentFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [chatRoomList, setChatRoomList] = useState([]);
  const [pageInfo, setPageInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const auth = user?.autr;

  console.log("currentPage:", currentPage);

  // 채팅방 목록 로드
  const loadChatRoomList = async (filter, pageNo) => {
    try {
      setLoading(true);
      const response = await fetchGetChatRoomList({
        status: filter,
        pageNo: pageNo,
        cmpnId: auth === "ROLE-20251203-000004" ? cmpnId : undefined,
      });

      const result = response.body;
      setChatRoomList(result.chatRoomList || []);
      setPageInfo(result);
    } catch (error) {
      console.error("채팅방 목록 로드 실패:", error);
      alert("채팅방 목록을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 초기 로드
  useEffect(() => {
    loadChatRoomList("all", 0);
  }, []);

  // 필터 변경
  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
    setCurrentPage(0);
    loadChatRoomList(filter, 0);
  };

  // 페이지 변경
  const handlePageChange = (pageNo) => {
    setCurrentPage(pageNo);
    loadChatRoomList(currentFilter, pageNo);
  };

  // 채팅방 클릭
  const handleChatRoomClick = (chtRmId) => {
    const startUrl = auth === "ROLE-20251203-000004" ? "/adv" : "/blgr";
    window.location.href = `${startUrl}/chat/room/${chtRmId}`;
  };

  // 신고하기
  const handleReport = (targetId, e) => {
    e.stopPropagation();
    window.location.href = `/report/write/${targetId}`;
  };

  // 뒤로가기
  const handleGoBack = () => {
    naviagate(-1);
  };

  return (
    <div className="chat-main" data-cmpn={cmpnId}>
      <div className="content-box-c" data-auth={auth}>
        {auth === "ROLE-20251203-000004" && (
          <img
            src="/img/arrow-left.png"
            className="arrow-back"
            onClick={handleGoBack}
            alt="뒤로가기"
          />
        )}

        <div className="content-title">채팅방 목록</div>

        {/* 필터 버튼 */}
        <div className="progress-check">
          <div
            className={`progress readall ${
              currentFilter === "all" ? "active" : ""
            }`}
            onClick={() => handleFilterChange("all")}
            style={{
              borderBottom: currentFilter === "all" ? "3px solid #000" : "0",
            }}
          >
            전체
          </div>
          <div
            className={`progress not ${
              currentFilter === "unread" ? "active" : ""
            }`}
            onClick={() => handleFilterChange("unread")}
            style={{
              borderBottom: currentFilter === "unread" ? "3px solid #000" : "0",
            }}
          >
            안읽음
          </div>
        </div>

        {/* 채팅방 목록 */}
        <div className="content-list">
          {loading ? (
            <div className="loading">로딩중...</div>
          ) : chatRoomList.length > 0 ? (
            chatRoomList.map((item) => (
              <ChatRoomItem
                key={item.chtRmId}
                item={item}
                auth={auth}
                onClick={() => handleChatRoomClick(item.chtRmId)}
                onReport={(e) => handleReport(item.targetId, e)}
              />
            ))
          ) : (
            <div className="no-data">채팅방이 없습니다.</div>
          )}
        </div>

        {/* 페이지네이션 */}
        <Pagination pageInfo={pageInfo} onPageChange={handlePageChange} />
      </div>
    </div>
  );
}

// 채팅방 아이템 컴포넌트
const ChatRoomItem = ({ item, auth, onClick, onReport }) => {
  const [showMenu, setShowMenu] = useState(false);

  // 메시지 처리
  const getLastMessage = () => {
    let lastMsg = item.lastMsgCn || "";
    const lastMsgCrtDt = item.lastMsgCrtDt || "";

    if (lastMsg === "" && lastMsgCrtDt === "") {
      return `${item.nm} 님과 채팅을 시작해보세요!`;
    }

    if (lastMsg === "") {
      return "파일 메시지 입니다.";
    }

    if (lastMsg.length >= 25) {
      return lastMsg.substr(0, 20) + "...";
    }

    return lastMsg;
  };

  // 상태 스타일 클래스
  const getStatusClass = () => {
    if (item.cdNm === "종료") return "end";
    if (item.cdNm === "진행중") return "ongoing";
    if (item.cdNm === "선정중") return "selecting";
    return "";
  };

  const handleMenuClick = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleMenuItemClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="chatroom-content-item" onClick={onClick}>
      <div className="chatroom-info">
        <div className="chatroom-campaign-title">
          {auth === "ROLE-20251203-000004" ? (
            <div className="campaign-title-chat bloger-name">
              {item.nm || ""}
            </div>
          ) : (
            <>
              <div className="campaign-title-chat camp">{item.cmpnTitle}</div>
              <div className={`campaign-status ${getStatusClass()}`}>
                {item.cdNm}
              </div>
            </>
          )}
        </div>
        <div className="last-chat-message">{getLastMessage()}</div>
      </div>

      <div className="chatroom-extra-info">
        <div className="chat-latest-info">
          <div className="latest-time">{item.lastMsgCrtDt || ""}</div>
          {item.unreadCnt > 0 && (
            <div className="unread-count">{item.unreadCnt}</div>
          )}
        </div>
        <img
          src="/img/more-horizontal.png"
          className="chat-leave-btn"
          onClick={handleMenuClick}
          alt="메뉴"
        />
        {showMenu && (
          <>
            <div className="report-btn" onClick={onReport}>
              신고하기
            </div>
            <div className="leave-chat-btn" onClick={handleMenuItemClick}>
              채팅방 나가기
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// 페이지네이션 컴포넌트
const Pagination = ({ pageInfo, onPageChange }) => {
  if (!pageInfo || pageInfo.totalPages === 0) return null;

  const pages = [];
  for (let i = pageInfo.groupStartPageNo; i <= pageInfo.groupEndPageNo; i++) {
    pages.push(i);
  }

  return (
    <div className="page-list">
      {pageInfo.havePrevPageGroup && (
        <span
          className="page-prev-group"
          onClick={() => onPageChange(pageInfo.prevGroupStartPageNo)}
        >
          &lt;&lt;
        </span>
      )}

      {pages.map((page) => (
        <span
          key={page}
          className={`page-item ${page === pageInfo.pageNo ? "active" : ""}`}
          onClick={() => onPageChange(page)}
        >
          {page + 1}
        </span>
      ))}

      {pageInfo.haveNextPageGroup && (
        <span
          className="page-next-group"
          onClick={() => onPageChange(pageInfo.nextGroupStartPageNo)}
        >
          &gt;&gt;
        </span>
      )}
    </div>
  );
};
