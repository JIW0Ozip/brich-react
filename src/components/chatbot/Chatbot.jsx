import { Fragment, useRef } from "react";
import { CHATBOT_PORT } from "../../common/commonVariables";
import ChatbotStyle from "./Chatbot.module.css";

export default function ChatbotWidget() {
  const queryRef = useRef();
  const data = sessionStorage.getItem("chatbot");
  const chatList = data ? JSON.parse(data) : [];

  const onFetchQueryClick = async () => {
    const container = document.getElementById("chatbot-container");
    const query = queryRef.current.value;

    const queryDiv = document.createElement("div");
    queryDiv.textContent = queryRef.current.value;
    queryDiv.classList.add("query");
    container.append(queryDiv);
    queryRef.current.value = "";

    const waiting = document.createElement("div");
    waiting.textContent = "답변 생성 중";
    container.append(waiting);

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
    answerDiv.classList.add("answer");
    answerDiv.textContent = answer;
    container.append(answerDiv);

    chatList.push({ query, answer });
    sessionStorage.setItem("chatbot", JSON.stringify(chatList));
    // sessionStorage가 문자열만 저장할 수 있기 때문에 list에 먼저 push 하고 list 자체를 문자열로 변경해 저장해야 함.
  };

  return (
    <div className={ChatbotStyle.chatbotWidget}>
      <div id="chatbot-container" className={ChatbotStyle.chatbotContainer}>
        {chatList?.map((c, index) => (
          <Fragment key={`chat-${index}`}>
            <div className={ChatbotStyle.query}>{c.query}</div>
            <div className="answer">{c.answer}</div>
          </Fragment>
        ))}
      </div>
      <textarea ref={queryRef}></textarea>
      <button type="button" onClick={onFetchQueryClick}>
        전송
      </button>
    </div>
  );
}
