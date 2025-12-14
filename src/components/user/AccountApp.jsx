import { useContext } from "react";
import { Outlet } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";

export default function AccountApp() {
  const { user } = useContext(UserContext);
  const auth = user?.autr;
  return (
    <div class="account-wrapper">
      <div class="campaign-tab">
        <div
          class="account-menu-box"
          data-auth="${sessionScope.__LOGIN_USER__.autr}"
        >
          <div class="account-top-menu account-info">계정 정보</div>
          <div class="account-top-menu reset-password point">
            비밀번호 재설정
          </div>
          {auth !== "ROLE-20251203-000004" ? (
            <div class="account-top-menu sub-info">구독 정보</div>
          ) : (
            <></>
          )}
        </div>
      </div>
      <Outlet />
    </div>
  );
}
