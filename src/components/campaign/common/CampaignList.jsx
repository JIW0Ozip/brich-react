import { NavLink } from "react-router-dom";
import "../../../styles/campaign/campaignmain.css";
import FavByUser from "./FavByUser";

export default function CampaignList({ campaignList, sttsYn, isgoing }) {
  // 포스팅 상태
  function cmpnstate(sttsCd, pstSttsCd, sttsYn) {
    if (sttsYn === true) {
      return "";
    } else if (sttsCd === "2005") {
      return "모집중";
    } else if (sttsCd === "2006") {
      return "선정중";
    } else if (sttsCd === "2007") {
      if (pstSttsCd === "6001") {
        return "진행중";
      } else if (pstSttsCd === "6002") {
        return "검토중";
      } else if (pstSttsCd === "6003") {
        return "반려됨";
      } else if (pstSttsCd === "6004") {
        return "승인됨";
      }
    } else if (sttsCd === "2009") {
      return "반려됨";
    }
  }

  // 신청/모집인원 가져오기
  function adptPerson(sttsCd, adptCnt, rcrtPrsnn) {
    if (sttsCd === "2009" || sttsCd === "2007") {
      return null;
    } else {
      return `신청자 ${adptCnt} / 모집인원 ${rcrtPrsnn}`;
    }
  }

  // 캠페인 이미지 가져오기
  function cmpnImage(fileVoList, flGrpId) {
    const hasFile = fileVoList[0]?.flPth != null;

    // 기본 이미지
    if (!hasFile) {
      return (
        <img className="cmpn-image" src="/img/logo.png" alt="기본 이미지" />
      );
    }
    // 캠페인 이미지
    return (
      <img
        className="cmpn-image"
        src={`/file/1234/${flGrpId}/${fileVoList[0].flId}`}
        alt="캠페인 이미지"
      />
    );
  }
  return (
    <>
      <div className="campaign-main-list-area">
        {campaignList.map((campaignList) => (
          <div
            key={campaignList.cmpnId}
            className="campaign-main-block"
            data-cmpn-id={campaignList.cmpnId}
          >
            {/* 경로추적해야함! */}
            <NavLink
              to={`/campaign/main/detail`}
              state={{ cmpnId: campaignList.cmpnId }}
            >
              <div className="campaign-thumbnail">
                {cmpnImage(campaignList.fileVoList, campaignList.flGrpId)}
                {/* 하트하트하트 */}
                <FavByUser campaignList={campaignList}></FavByUser>
              </div>
            </NavLink>
            <div className="campaign-one-title padding-10px">
              {campaignList.parentArea && `[ ${campaignList.parentArea} ]`}
              {campaignList.cmpnTitle}
            </div>

            {/* 제공내역 */}
            <div className="campaign-one-offrcn padding-10px flex-space-between align-items-center">
              {campaignList.offrCn}
              {isgoing === true && (
                <div
                  className={`campaign-now-status-${campaignList.sttsCd} campaign-status campaign-pst-status-${campaignList.pstSttsCd}`}
                >
                  {cmpnstate(
                    campaignList.sttsCd,
                    campaignList.pstSttsCd,
                    sttsYn
                  )}
                </div>
              )}
            </div>

            {/* 신청인원 */}
            <div className="campaign-one-adptcnt padding-10px flex-row flex-space-between">
              {adptPerson(
                campaignList.sttsCd,
                campaignList.adptCnt,
                campaignList.rcrtPrsnn
              )}

              {/* 캠페인 상태 */}
              {isgoing === false && (
                <div
                  className={`campaign-now-status-${campaignList.sttsCd} campaign-status campaign-pst-status-${campaignList.pstSttsCd}`}
                >
                  {cmpnstate(
                    campaignList.sttsCd,
                    campaignList.pstSttsCd,
                    sttsYn
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
