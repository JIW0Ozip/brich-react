import { Link } from "react-router-dom";
import "@/styles/campaign/campaignmain.css";

export default function AdminCampaignList({ campaignList }) {
  console.log("- AdminCampaignList 렌더링 완료");

  // 캠페인 포스팅 상태
  function cmpnstate(sttsCd) {
    /* , pstSttsCd */
    if (sttsCd === "2001") {
      return "검토 중";
    } else if (sttsCd === "2002") {
      return "승인";
    } else if (sttsCd === "2003") {
      return "반려";
    } else if (sttsCd === "2004") {
      return "시작 대기";
    } else if (sttsCd === "2005") {
      return "모집 중";
    } else if (sttsCd === "2006") {
      return "선정 중";
    } else if (sttsCd === "2007") {
      return "진행 중";
    } else if (sttsCd === "2009") {
      return "종료";
    }
  }

  // 신청자 및 모집 인원 가져오기
  function adptPerson(sttsCd, adptCnt, rcrtPrsnn) {
    if (sttsCd === "2009" || sttsCd === "2007") {
      return null;
    } else {
      return `신청자 ${adptCnt} / 모집 인원 ${rcrtPrsnn}`;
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
        {campaignList.map((campaign) => (
          <div
            key={campaign.cmpnId}
            className="campaign-main-block"
            data-cmpn-id={campaign.cmpnId}
          >
            {/* 경로 추적 필요 */}
            <Link
              to={`/admin/campaign-detail/${campaign.cmpnId}`}
              state={{ cmpnId: campaign.cmpnId }}
            >
              <div className="campaign-thumbnail">
                {cmpnImage(campaign.fileVoList, campaign.flGrpId)}
              </div>
            </Link>
            <div className="campaign-one-title padding-10px">
              {campaign.parentArea && `[ ${campaign.parentArea} ]`}
              {campaign.cmpnTitle}
            </div>

            <div className="campaign-one-offrcn padding-10px">
              {campaign.offrCn}
            </div>

            <div className="campaign-one-adptcnt padding-10px flex-row flex-space-between">
              {adptPerson(
                campaign.sttsCd,
                campaign.adptCnt,
                campaign.rcrtPrsnn
              )}

              <div className="campaign-now-status-${campaign.sttsCd} campaign-status campaign-pst-status-${campaign.pstSttsCd}">
                {cmpnstate(campaign.sttsCd, campaign.pstSttsCd)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
