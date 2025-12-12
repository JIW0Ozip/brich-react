import { NavLink } from "react-router-dom";
import { CampaignContext } from "../../contexts/CampaignContext";
import { useContext } from "react";

import campaignTabStyle from "./CampaignTab.module.css";

export default function CampaignTab() {
  const campaignInfo = useContext(CampaignContext);
  console.log(campaignInfo);

  return (
    <div className={campaignTabStyle.campaignTab}>
      <ul>
        <li>
          <NavLink
            to={`/campaign/main/detail`}
            state={{ cmpnId: campaignInfo?.campaign.cmpnId }}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {campaignInfo?.campaign.cmpnTitle}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/campaign/applicant"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            신청자 목록
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/campaign/adopt"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            채택
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            반려 기록
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
