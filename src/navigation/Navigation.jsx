import { Children, useState, useContext, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import MenuItem from "../navigation/MenuItem.jsx";

import { UserContext } from "../contexts/UserContext";
import ChatbotWidget from "../components/chatbot/Chatbot.jsx";

export default function TopNavigation() {
  const { login, logout, user } = useContext(UserContext);
  const [isBotOpen, setIsBotOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("_token_");
    if (token && !user) {
      login();
    }
  }, [user, login]);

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
              {user ? user.logId : "Guest"}
            </div>

            <img
              src="..\img\bot.png"
              onClick={() => {
                isBotOpen ? setIsBotOpen(false) : setIsBotOpen(true);
              }}
            />
            <ChatbotWidget isOpen={isBotOpen} />

            {user && (
              <button className="logout" onClick={logout.bind(this)}>
                로그아웃
              </button>
            )}
            {!user && (
              <Link className="logout" to="/login">
                로그인
              </Link>
            )}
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

  const { login, user } = useContext(UserContext);

  useEffect(() => {
    const token = localStorage.getItem("_token_");
    if (token && !user) {
      login();
    }
  }, [user, login]);

  const roles = user?.roles || [];
  return (
    <div className="application-main">
      <div className="side-menu">
        <nav className="menu-nav">
          <ul className="common-menu">
            {user == null && (
              <li className="logout-menu">
                <span>MENU</span>
                <ul className="menu-content">
                  <li className="menu-dashboard-selected">
                    <Link to="/blog/dashboard" className="dashboard-font">
                      Dashboard
                    </Link>
                  </li>
                  <li className="menu-campaignmain-selected">
                    <MenuItem to="/campaign/main">캠페인</MenuItem>
                  </li>
                </ul>
              </li>
            )}

            {roles.includes("ROLE_BLG") && !roles.includes("ROLE_ADMIN") && (
              <li className="blg-menu">
                <span>MENU</span>

                <ul className="menu-content">
                  <li className="menu-dashboard-selected">
                    <Link
                      id="menu-image"
                      to="/blog/dashboard"
                      className="dashboard-font"
                    >
                      {" "}
                      Dashboard
                    </Link>
                  </li>
                  <li className="menu-campaignmain-selected">
                    <MenuItem to="/campaign/main">캠페인</MenuItem>
                  </li>
                  <li className="my-campaign">
                    <div
                      className="flex-row flex-space-between height-center"
                      onClick={handleToggle}
                    >
                      MY 캠페인
                      <div
                        className={`caret-down ${open ? "caret-open" : ""}`}
                      ></div>
                      {/* <div
                        className={`caret-down ${open ? "display-none" : ""}`}
                      ></div>
                      <div
                        className={`caret-up ${open ? "" : "display-none"}`}
                      ></div> */}
                    </div>
                    <ul
                      className={`my-sub-menu ${
                        open ? "my-sub-menu-open" : ""
                      }`}
                    >
                      <li className="menu-my-submitted-campaign-selected">
                        <MenuItem to="blog/mycampaign/submitted">
                          신청한 캠페인
                        </MenuItem>
                      </li>
                      <li className="menu-my-ongoing-campaign-selected">
                        <MenuItem to="blog/mycampaign/ongoing">
                          진행중 캠페인
                        </MenuItem>
                      </li>
                      <li className="menu-my-closed-campaign-selected">
                        <MenuItem to="blog/mycampaign/closed">
                          마감된 캠페인
                        </MenuItem>
                      </li>
                      <li className="last-item menu-my-fav-campaign-selected">
                        <MenuItem to="blog/mycampaign/fav">
                          관심 캠페인
                        </MenuItem>
                      </li>
                    </ul>
                  </li>
                  <li className="menu-my-blog-selected">
                    <MenuItem to={`/blog/manage`}>포스팅 관리</MenuItem>
                  </li>
                  <li className="menu-message-selected">
                    <a href="/blgr/chat/rooms">메세지</a>
                  </li>
                </ul>
              </li>
            )}

            {roles.includes("ROLE_ADV") && !roles.includes("ROLE_ADMIN") && (
              <li className="advertiser-menu">
                <span>MENU</span>
                <ul className="menu-content">
                  <li className="menu-campaignmain-selected">
                    <MenuItem to="/campaign/main">캠페인</MenuItem>
                  </li>
                  <li className="menu-my-campaign-list">
                    <MenuItem to="/campaign/list">MY 캠페인</MenuItem>
                  </li>
                  <li className="menu-my-campaign-write">
                    <MenuItem to="/campaign/write">캠페인 만들기</MenuItem>
                  </li>
                  <li className="menu-message-selected">
                    <a href="/adv/chat/campaigns">메세지</a>
                  </li>
                </ul>
              </li>
            )}

            {roles.includes("ROLE_ADMIN") && (
              <li className="admin-menu">
                <span>MENU</span>
                <li className="menu-campaignmain-selected">
                  <MenuItem to="/campaign/main" className="admin-campaign">
                    캠페인
                  </MenuItem>
                </li>
                <span className="menu-admin-header">ADMIN MENU</span>
                <ul className="menu-content">
                  <li className="menu-admin-user-selected">
                    <MenuItem to="/admin/user-list">회원 관리</MenuItem>
                  </li>
                  <li className="menu-admin-inqr-selected">
                    <MenuItem to="/admin/inqr-list">문의 관리</MenuItem>
                  </li>
                  <li className="menu-admin-report-selected">
                    <MenuItem to="/admin/report-list">신고 관리</MenuItem>
                  </li>
                  <li className="menu-admin-campaign-selected">
                    <MenuItem to="/admin/campaign-list">캠페인 관리</MenuItem>
                  </li>
                  <li className="menu-admin-category-selected">
                    <MenuItem to="/admin/category-manage">
                      카테고리 관리
                    </MenuItem>
                  </li>
                  {/* <!-- <li><a href="/">도움말 관리</a></li>  --> */}
                </ul>
              </li>
            )}
            {/* </c:if> */}
            {/* <c:if
              test="${sessionScope.__LOGIN_USER__ ne null 
                  and sessionScope.__LOGIN_USER__.autr != 1001}"
            > */}
            <li className="others-menu">
              <span>OTHERS</span>
              <ul className="menu-content">
                {roles.includes("ROLE_ADV") &&
                  !roles.includes("ROLE_ADMIN") && (
                    <li className="menu-account-selected other-item">
                      <a href="/adv/account/info">계정 관리</a>
                    </li>
                  )}
                {/* </c:when>
                  <c:otherwise> */}
                {roles.includes("ROLE_BLG") &&
                  !roles.includes("ROLE_ADMIN") && (
                    <li className="menu-account-selected other-item">
                      <a href="/blgr/account/info">계정 관리</a>
                    </li>
                  )}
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
