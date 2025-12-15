import "../../styles/user/account.css";
import { useContext } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";

export default function AccountApp() {
  const { user } = useContext(UserContext);
  const auth = user?.autr;

  const getClassName = (baseClass, isActive) => {
    return `account-top-menu ${baseClass} ${isActive ? "point" : ""}`;
  };

  return (
    <div className="account-wrapper">
      <div className="campaign-tab">
        <div className="account-menu-box">
          <NavLink to="/account" end>
            {({ isActive }) => (
              <div className={getClassName("account-info", isActive)}>
                계정 정보
              </div>
            )}
          </NavLink>

          <NavLink to="/account/reset-password">
            {({ isActive }) => (
              <div className={getClassName("reset-password", isActive)}>
                비밀번호 재설정
              </div>
            )}
          </NavLink>

          {auth !== "ROLE-20251203-000004" && (
            <NavLink to="/account/subscription">
              {({ isActive }) => (
                <div className={getClassName("sub-info", isActive)}>
                  구독 정보
                </div>
              )}
            </NavLink>
          )}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
