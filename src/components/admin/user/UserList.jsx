import { useContext, useState } from "react";
import AllUser from "./AllUser.jsx";
import Blogger from "./Blogger.jsx";
import Advertiser from "./Advertiser.jsx";
import "@/styles/admin/admin_list.css";
import { UserContext } from "../../../contexts/UserContext.jsx";

export default function UserList() {
  console.log("UserList 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    alert("토큰 만료, 로그인 페이지로 이동합니다.");
    login();
  }

  // 탭 선택 상태
  const [currentTab, setCurrentTab] = useState("users");

  // 탭 변경 이벤트 핸들러
  const onChangeTabOptionHandler = (event) => {
    let checkedTab = event.target.id;
    setCurrentTab(checkedTab);
    console.log("onChangeTabOptionHandler: ", checkedTab);
  };

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">회원 관리</div>
        <div className="tab" onChange={onChangeTabOptionHandler}>
          <label htmlFor="users">전체</label>
          <input
            type="radio"
            id="users"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "users"}
            readOnly
          />

          <label htmlFor="bloggers">블로거</label>
          <input
            type="radio"
            id="bloggers"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "bloggers"}
            readOnly
          />
          <label htmlFor="advertisers">광고주</label>
          <input
            type="radio"
            id="advertisers"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "advertisers"}
            readOnly
          />
        </div>

        <div className="container">
          {currentTab === "users" && <AllUser />}
          {currentTab === "bloggers" && <Blogger />}
          {currentTab === "advertisers" && <Advertiser />}
        </div>
      </div>
    </>
  );
}
