import { NavLink } from "react-router-dom";
import "../../styles/campaign/campaignmain.css";

export default function CampaignList({ campaignList }) {
  // 포스팅 상태
  function cmpnstate(sttsCd, pstSttsCd) {
    if (sttsCd === "2005") {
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
            className="campaign-main-block"
            data-cmpn-id={campaignList.cmpnId}
          >
            {/* 경로추적해야함! */}
            <NavLink to={`/campaign/main/detail/${campaignList.cmpnId}`}>
              <div className="campaign-thumbnail">
                {cmpnImage(campaignList.fileVoList, campaignList.flGrpId)}

                {/* <c:if
              test="${(sessionScope.__LOGIN_USER__.autr == 1002 
            or sessionScope.__LOGIN_USER__.autr == 1003)}"
            > */}
                {/* <c:if test="${not empty sessionScope.__LOGIN_USER__ }"> */}
                <c:set var="love" value="${campaignList.favYn eq 'Y'}" />
                <div
                  className="campaign-fav love-${campaignList.favYn}"
                  data-usr-id="${sessionScope.__LOGIN_USER__.usrId}"
                  data-cmpn-id="${campaignList.cmpnId}"
                >
                  <div className="love-on ${love ? '' : 'display-none'}"></div>
                  <div className="love-off ${love ? 'display-none' : ''}"></div>
                </div>
                {/* </c:if> */}
                {/* </c:if> */}
              </div>
            </NavLink>
            <div className="campaign-one-title padding-10px">
              <c:if test="${not empty campaignList.parentArea}">
                {campaignList.parentArea}
              </c:if>
              {campaignList.cmpnTitle}
            </div>

            <div className="campaign-one-offrcn padding-10px">
              {campaignList.offrCn}
            </div>

            <div className="campaign-one-adptcnt padding-10px flex-row flex-space-between">
              {adptPerson(
                campaignList.sttsCd,
                campaignList.adptCnt,
                campaignList.rcrtPrsnn
              )}

              <div className="campaign-now-status-${campaignList.sttsCd} campaign-status campaign-pst-status-${campaignList.pstSttsCd}">
                {cmpnstate(campaignList.sttsCd, campaignList.pstSttsCd)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
