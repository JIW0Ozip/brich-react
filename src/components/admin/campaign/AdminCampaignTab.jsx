import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CampaignContext } from "../../../contexts/CampaignContext.jsx";
import CampaignTabStyle from "@/components/campaign/CampaignTab.module.css";

export default function AdminCampaignTab() {
  console.log("- AdminCampaignTab 렌더링 완료");

  const campaignInfo = useContext(CampaignContext);

  // console.log("AdminCampaignTab - campaignInfo: ", campaignInfo);

  const sttsCd = campaignInfo?.campaign?.sttsCd;
  const cmpnId = campaignInfo?.campaign?.cmpnId;

  // 신청자 탭 표시 조건
  const isApplicantTabVisible =
    sttsCd === "2005" ||
    sttsCd === "2006" ||
    sttsCd === "2007" ||
    sttsCd === "2009";
  // const isApplicantTabVisible = !!cmpnId; // cmpnId가 있다면 true

  // 채택자 탭 표시 조건
  const isAdoptersTabVisible = sttsCd === "2007" || sttsCd === "2009";
  // const isAdoptersTabVisible = !!cmpnId; // cmpnId가 있다면 true

  // 절대 경로 세팅
  const URL_DETAIL = `/admin/campaign-detail/${cmpnId}`;
  const URL_APPLICANT = `/admin/campaign-applicant/${cmpnId}`;
  const URL_ADOPTERS = `/admin/campaign-adopters/${cmpnId}`;

  return (
    <>
      <div className={CampaignTabStyle.campaignTab}>
        <ul>
          {/* 캠페인 상세 탭 */}
          <li>
            <NavLink
              to={URL_DETAIL}
              className={({ isActive }) =>
                isActive ? CampaignTabStyle.active : ""
              }
              state={{ cmpnId: cmpnId }}
            >
              캠페인
            </NavLink>
          </li>

          {/* 신청자 탭 */}
          {isApplicantTabVisible && (
            <li>
              <NavLink
                to={URL_APPLICANT}
                className={({ isActive }) =>
                  isActive ? CampaignTabStyle.active : ""
                }
                state={{ cmpnId: cmpnId }}
              >
                신청자
              </NavLink>
            </li>
          )}

          {/* 채택자 탭 */}
          {isAdoptersTabVisible && (
            <li>
              <NavLink
                to={URL_ADOPTERS}
                className={({ isActive }) =>
                  isActive ? CampaignTabStyle.active : ""
                }
                state={{ cmpnId: cmpnId }}
              >
                채택자
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </>
  );
}
