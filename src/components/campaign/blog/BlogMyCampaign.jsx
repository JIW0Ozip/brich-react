import { useContext } from "react";
import { UserContext } from "../../../contexts/UserContext";

export default function BlogCampaignMy({ campaignMyName }) {
  const { user } = useContext(UserContext);
  const roles = user?.roles || [];
  return (
    <>
      <div class="cmpn-top-area">
        <div class="cmpn-title flex-space-between">
          <div class="cmpn-title-content">{campaignMyName}</div>
        </div>
      </div>
      <div class="cmpn-bottom-area flex-column">
        <div class="cmpn-profile-area flex-row flex-space-between text-align">
          <div class="px24 profile-star middle-center">{user?.logId}</div>
          <div class="profile-middle middle-center">
            {roles.includes("ROLE_BLG_SUB") &&
              !roles.includes("ROLE_BLG") &&
              !roles.includes("ROLE_ADMIN")(
                <div class="green-24px  ">멤버쉽 ON</div>
              )}
            {roles.includes("ROLE_BLG") && !roles.includes("ROLE_ADMIN") && (
              <div class="red-24px ">멤버쉽 OFF</div>
            )}
          </div>
          <div class="profile-end middle-center flex-column">
            <span>연결 계정</span>
            {user?.blgTitle && user?.blgTitle}
            {!user?.blgTitle && "연결된 블로그가 없습니다."}
          </div>
        </div>
      </div>
    </>
  );
}
