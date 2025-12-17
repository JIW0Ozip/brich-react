import { Fragment, useEffect, useRef } from "react";
import { CHATBOT_PORT } from "../../common/commonVariables";
import ChatbotStyle from "./Chatbot.module.css";

export default function ChatbotWidget({ isOpen }) {
  const queryRef = useRef();

  const data = sessionStorage.getItem("chatbot");
  const chatList = data
    ? JSON.parse(data)
    : [{ answer: "Brich 챗봇입니다. 궁금한 점을 물어보세요!" }];

  useEffect(() => {
    const container = document.getElementById("chatbot-container");
    const appendInput = document.getElementsByClassName("append-input");
    if (appendInput.length > 0) {
      for (let i = 0; i < appendInput.length; i++) {
        container.removeChild(appendInput[i]);
      }
    }

    container.scrollTop = container.scrollHeight;
  }, [isOpen]);

  const onFetchQueryClick = async () => {
    if (queryRef.current.value.trim() !== "") {
      const container = document.getElementById("chatbot-container");
      const query = queryRef.current.value;

      const queryDiv = document.createElement("div");
      queryDiv.classList.add(ChatbotStyle.chatting);
      queryDiv.classList.add(ChatbotStyle.query);
      queryDiv.classList.add("append-input");

      const queryText = document.createElement("div");
      queryText.classList.add(ChatbotStyle.queryText);
      queryText.textContent = queryRef.current.value;

      queryDiv.appendChild(queryText);
      container.append(queryDiv);
      queryRef.current.value = "";

      const textArea = document.getElementById("query-text");
      textArea.focus();

      const waiting = document.createElement("div");
      waiting.textContent = "답변 생성 중";
      container.append(waiting);
      container.scrollTop = container.scrollHeight;

      const fetchResult = await fetch(CHATBOT_PORT + "/chatbot", {
        method: "POST",
        body: JSON.stringify({ query: query }),
        headers: { "Content-Type": "application/json" },
      });

      const json = await fetchResult.json();
      const answer = json.answer;
      console.log(answer);
      container.removeChild(waiting);

      const answerDiv = document.createElement("div");
      answerDiv.classList.add(ChatbotStyle.chatting);
      answerDiv.classList.add("append-input");

      const answerText = document.createElement("div");
      answerText.classList.add(ChatbotStyle.answerText);
      answerText.textContent = answer;

      answerDiv.appendChild(answerText);
      container.append(answerDiv);
      container.scrollTop = container.scrollHeight;

      chatList.push({ query, answer });
      sessionStorage.setItem("chatbot", JSON.stringify(chatList));
      // sessionStorage가 문자열만 저장할 수 있기 때문에 list에 먼저 push 하고 list 자체를 문자열로 변경해 저장해야 함.
    }
  };

  const onKeyDownEnter = (event) => {
    if (event.key === "Enter" && event.shiftKey) {
      return;
    } else if (event.key === "Enter") {
      onFetchQueryClick();
      event.preventDefault();
    }
  };

  const botStyle = {
    display: isOpen ? "block" : "none",
  };

  return (
    <div className={ChatbotStyle.chatbotWidget} style={botStyle}>
      <div id="chatbot-container" className={ChatbotStyle.chattingContainer}>
        {chatList?.map((c, index) => (
          <Fragment key={`chat-${index}`}>
            {c.query && (
              <div className={`${ChatbotStyle.chatting} ${ChatbotStyle.query}`}>
                <div className={ChatbotStyle.queryText}>{c.query}</div>
              </div>
            )}
            <div className={ChatbotStyle.chatting}>
              <div className={ChatbotStyle.answerText}>{c.answer}</div>
            </div>
          </Fragment>
        ))}
      </div>
      <div className={ChatbotStyle.inputContainer}>
        <textarea
          id="query-text"
          ref={queryRef}
          onKeyDown={onKeyDownEnter}
        ></textarea>
        <button type="button" onClick={onFetchQueryClick}>
          전송
        </button>
      </div>
    </div>
  );
}
