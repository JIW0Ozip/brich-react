import { Outlet } from "react-router-dom";

export default function ChatApp() {
  return (
    <div className="chat-wrapper">
      <div className="header-title">메세지</div>
      <Outlet />
    </div>
  );
}
