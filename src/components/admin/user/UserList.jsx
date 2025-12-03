import AllUser from "./AllUser.jsx";
import Blogger from "./Blogger.jsx";
import Advertiser from "./Advertiser.jsx";
import "@/styles/admin/admin_list.css";
import { useState } from "react";

export default function UserList() {
  console.log("UserList 렌더링 완료");

  // 탭 선택 상태
  const [currentTab, setCurrentTab] = useState("all");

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
          <label htmlFor="all">전체</label>
          <input
            type="radio"
            id="all"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "all"}
            readOnly
          />

          <label htmlFor="blogger">블로거</label>
          <input
            type="radio"
            id="blogger"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "blogger"}
            readOnly
          />
          <label htmlFor="advertiser">광고주</label>
          <input
            type="radio"
            id="advertiser"
            name="admin-user-tab"
            className="tab-item"
            checked={currentTab === "advertiser"}
            readOnly
          />
        </div>

        <div className="container">
          {currentTab === "all" && <AllUser />}
          {currentTab === "blogger" && <Blogger />}
          {currentTab === "advertiser" && <Advertiser />}
        </div>
      </div>
    </>
  );
}
