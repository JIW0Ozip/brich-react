import { Children, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import MenuItem from "../navigation/MenuItem.jsx";

export default function TopNavigation() {
  return (
    // <nav classNameName="menu-navigation">
    //   <ul>
    //       <MenuItem to="/">Articles</MenuItem>
    //   </ul>
    // </nav>

    <div className="top-menu">
      <div className="top-menu-content">
        <div className="top-menu-left flex-row">
          <img src="/img/logo.png" />

          <div className="brich-title height-center">
            <a href="/campaignmain">Brich</a>
          </div>
        </div>
        <div className="top-menu-right flex-row">
          <div className="top-menu-search-area">
            <input
              className="search-input menu"
              type="text"
              name="searchKeywordMenu"
              placeholder="Search"
            />
          </div>
          <div className="top-menu-profile-area flex-row">
            <div className="menu-profilename height-center">
              {/* ${sessionScope.__LOGIN_USER__.logId} */}
            </div>
            {/* <c:choose>
                <c:when test="${sessionScope.__LOGIN_USER__ ne null}"> */}
            <a className="logout" href="/logout">
              로그아웃
            </a>
            {/* </c:when>
                <c:otherwise> */}
            <a className="logout" href="/login">
              로그인
            </a>
            {/* </c:otherwise>
              </c:choose> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LeftNavigation({ children }) {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen(!open);
  };

  return (
    <div className="application-main">
      <div className="side-menu">
        <nav className="menu-nav">
          <ul className="common-menu">
            {/* <c:if test="${empty sessionScope.__LOGIN_USER__ }"> */}
            <li className="logout-menu">
              <span>MENU</span>
              <ul className="menu-content">
                <li className="menu-dashboard-selected">
                  <a href="" className="dashboard-font">
                    Dashboard
                  </a>
                </li>
                <li className="menu-campaignmain-selected">
                  <MenuItem to="/campaign/main">캠페인</MenuItem>
                </li>
              </ul>
            </li>
            {/* </c:if> */}
            {/* <c:if
              test="${sessionScope.__LOGIN_USER__ ne null 
                  and (sessionScope.__LOGIN_USER__.autr == 1002 
                    or sessionScope.__LOGIN_USER__.autr == 1003)}"
            > */}
            <li className="blg-menu">
              <span>MENU</span>
              <ul className="menu-content">
                <li className="menu-dashboard-selected">
                  <a
                    id="menu-image"
                    href="/blog/${sessionScope.__LOGIN_USER__.usrId}/dashboard"
                    className="dashboard-font"
                  >
                    Dashboard
                  </a>
                </li>
                <li className="menu-campaignmain-selected">
                  <MenuItem to="/campaign/main">캠페인</MenuItem>
                </li>
                <li className="my-campaign" onClick={handleToggle}>
                  <div className="flex-row flex-space-between height-center">
                    MY 캠페인
                    <div
                      className={`caret-down ${open ? "display-none" : ""}`}
                    ></div>
                    <div
                      className={`caret-up ${open ? "" : "display-none"}`}
                    ></div>
                  </div>
                  <ul className={`my-sub-menu ${open ? "" : "display-none"}`}>
                    <li className="menu-my-submitted-campaign-selected">
                      <MenuItem
                        to="/blog/mycampaign/submitted"
                        setOpen={setOpen}
                      >
                        신청한 캠페인
                      </MenuItem>
                    </li>
                    <li className="menu-my-ongoing-campaign-selected">
                      <MenuItem to="/blog/mycampaign/ongoing" setOpen={setOpen}>
                        진행중 캠페인
                      </MenuItem>
                    </li>
                    <li className="menu-my-closed-campaign-selected">
                      <MenuItem to="/blog/mycampaign/closed" setOpen={setOpen}>
                        마감된 캠페인
                      </MenuItem>
                    </li>
                    <li className="last-item menu-my-fav-campaign-selected">
                      <MenuItem to="/blog/mycampaign/fav" setOpen={setOpen}>
                        {" "}
                        관심캠페인
                      </MenuItem>
                    </li>
                  </ul>
                </li>
                <li className="menu-my-blog-selected">
                  <a href="/blog/${sessionScope.__LOGIN_USER__.usrId}/manage">
                    포스팅 관리
                  </a>
                </li>
                <li className="menu-message-selected">
                  <a href="/blgr/chat/rooms">메세지</a>
                </li>
              </ul>
            </li>
            {/* </c:if> */}

            {/* <c:if
              test="${sessionScope.__LOGIN_USER__ ne null 
                  and sessionScope.__LOGIN_USER__.autr == 1004}"
            > */}
            <li className="advertiser-menu">
              <span>MENU</span>
              <ul className="menu-content">
                <li className="menu-campaignmain-selected">
                  <MenuItem to="/campaign/main">캠페인</MenuItem>{" "}
                </li>
                <li className="menu-my-campaign-list">
                  <a href="/adv/campaign/list">MY 캠페인</a>
                </li>
                <li className="menu-my-campaign-write">
                  <a href="/adv/campaign/write">캠페인 만들기</a>
                </li>
                <li className="menu-message-selected">
                  <a href="/adv/chat/campaigns">메세지</a>
                </li>
              </ul>
            </li>
            {/* </c:if> */}
            {/* <c:if
              test="${sessionScope.__LOGIN_USER__ ne null 
                  and sessionScope.__LOGIN_USER__.autr == 1001}"
            > */}
            <li className="admin-menu">
              <span>MENU</span>
              <li className="menu-campaignmain-selected">
                <a href="/campaignmain" className="admin-campaign">
                  캠페인
                </a>
              </li>
              <span className="menu-admin-header">ADMIN MENU</span>
              <ul className="menu-content">
                <li className="menu-admin-user-selected">
                  <MenuItem to="/admin/user-list">회원 관리</MenuItem>
                </li>
                <li className="menu-admin-inqr-selected">
                  <a href="/admin/inqr_list">문의 관리</a>
                </li>
                <li className="menu-admin-report-selected">
                  <a href="/admin/report_list">신고 관리</a>
                </li>
                <li className="menu-admin-campaign-selected">
                  <a href="/admin/campaign-list">캠페인 관리</a>
                </li>
                <li className="menu-admin-category-selected">
                  <a href="/admin/category-manage">카테고리 관리</a>
                </li>
                {/* <!-- <li><a href="/">도움말 관리</a></li>  --> */}
              </ul>
            </li>
            {/* </c:if> */}
            {/* <c:if
              test="${sessionScope.__LOGIN_USER__ ne null 
                  and sessionScope.__LOGIN_USER__.autr != 1001}"
            > */}
            <li className="others-menu">
              <span>OTHERS</span>
              <ul className="menu-content">
                {/* <c:choose>
                  <c:when test="${sessionScope.__LOGIN_USER__.autr eq 1004}"> */}
                <li className="menu-account-selected other-item">
                  <a href="/adv/account/info">계정 관리</a>
                </li>
                {/* </c:when>
                  <c:otherwise> */}
                <li className="menu-account-selected other-item">
                  <a href="/blgr/account/info">계정 관리</a>
                </li>
                {/* </c:otherwise>
                </c:choose> */}
                <li className="menu-help-selected other-item">
                  <a href="/help/inqr/list">Help</a>
                </li>
                <li className="menu-report-selected other-item">
                  <a href="/report/list">신고</a>
                </li>
              </ul>
            </li>
            {/* </c:if> */}
          </ul>
        </nav>
      </div>
      <>{children}</>
    </div>
  );
}
