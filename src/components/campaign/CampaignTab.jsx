import { NavLink } from "react-router-dom";

import campaignTabStyle from "./CampaignTab.module.css";

export default function CampaignTab({ campaignInfo }) {
  return (
    <div className={campaignTabStyle.campaignTab}>
      <ul>
        <li>
          <NavLink
            to="/campaign/main/detail"
            state={{ cmpnInfo: campaignInfo, cmpnId: campaignInfo.cmpnId }}
            className={({ isActive }) =>
              isActive ? campaignTabStyle.active : ""
            }
          >
            {campaignInfo.cmpnTitle}
          </NavLink>
        </li>
        {["2007", "2008", "2009"].includes(campaignInfo.sttsCd) ? (
          <li>
            <NavLink
              to="/campaign/adopt"
              state={{ cmpnInfo: campaignInfo }}
              className={({ isActive }) =>
                isActive ? campaignTabStyle.active : ""
              }
            >
              채택
            </NavLink>
          </li>
        ) : (
          <li>
            <NavLink
              to="/campaign/applicant"
              state={{ cmpnInfo: campaignInfo }}
              className={({ isActive }) =>
                isActive ? campaignTabStyle.active : ""
              }
            >
              신청자 목록
            </NavLink>
          </li>
        )}

        <li>
          <NavLink
            to="/campaign/deny-history"
            state={{ cmpnInfo: campaignInfo }}
            className={({ isActive }) =>
              isActive ? campaignTabStyle.active : ""
            }
          >
            반려 기록
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
