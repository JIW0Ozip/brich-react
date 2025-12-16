import { useCallback, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchGetCampaignDetail } from "../../../http/campaign/campaignFetch.js";
import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchGetCampaignDetail } from "../../http/campaign/campaignFetch";
import CampaignRightBar from "./CampaignRightBar";
import CampaignTab from "../CampaignTab.jsx";
import { CampaignContext } from "../../../contexts/CampaignContext.jsx";
import CampaignTab from "./CampaignTab";

import { UserContext } from "../../../contexts/UserContext.jsx";
import FavByUser from "./FavByUser.jsx";
import KakaoMap from "../../common/KakaoMap.jsx";
import {
  ReSubmitCampaignPost,
  SubmitCampaignPost,
} from "../../../ui/Modal.jsx";

export default function CampaignDetail() {
  const [showSubmitPostModal, setShowSubmitPostModal] = useState(false);
  const [showReSubmitPostModal, setShowReSubmitPostModal] = useState(false);
  const { user } = useContext(UserContext);
  const roles = user?.roles || [];

  const [detail, setDetail] = useState();
  const location = useLocation();
  const cmpnId = location.state?.cmpnId ?? null;
  // const campaignInfo = useContext(CampaignContext);
  const refreshDetail = useCallback(async () => {
    if (!cmpnId) return;
    const newDetail = await fetchGetCampaignDetail({ cmpnId });
    setDetail(newDetail);
  }, [cmpnId]);

  useEffect(() => {
    refreshDetail();
  }, [refreshDetail]);

  // useEffect(() => {
  //   (async () => {
  //     const detail = await fetchGetCampaignDetail({ cmpnId });
  //     // campaignInfo.init(detail);
  //     setDetail(detail);
  //   })();
  // }, [cmpnId]);
  //   (async () => {
  //     const detail = await fetchGetCampaignDetail({ cmpnId });
  //     console.log(detail.crtDt + "============");
  //     setDetail(detail);
  //   })();
  // }, [cmpnId]);

  if (!detail) {
    return <div> 로딩중 ... </div>;
  }

  return (
    <>
      <div className="main">
        {detail?.usrId === user?.usrId && <CampaignTab campaignInfo={detail} />}
        <div className="campaign-detail-wrapper">
          <div className="cmpn-top-area">
            <div className="cmpn-title flex-space-between">
              <div className="cmpn-title-content">
                {detail.parentArea && `[ ${detail.parentArea} ]`}
                {detail.cmpnTitle}

                {roles.includes("ROLE_ADV") && detail.usrId === user.usrId && (
                  <c:choose>
                    {detail.sttsCdNm === "승인됨" ||
                      detail.sttsCdNm === "모집중" ||
                      detail.sttsCdNm === "선정중" ||
                      (detail.sttsCdNm === "진행중" && (
                        <span className="font-green">{detail.sttsCdNm}</span>
                      ))}
                    {detail.sttsCdNm === "시작대기" ||
                      detail.sttsCdNm === "검토중" ||
                      (detail.sttsCdNm === "임시저장" && (
                        <span className="font-brown">{detail.sttsCdNm}</span>
                      ))}
                    {detail.sttsCdNm === "반려" && (
                      <span className="font-red">{detail.sttsCdNm}</span>
                    )}
                    {detail.sttsCdNm === "종료" && (
                      <span className="font-gray">{detail.sttsCdNm}</span>
                    )}
                  </c:choose>
                )}
              </div>
              {(roles.includes("ROLE_BLG") || roles.includes("ROLE_BLG_SUB")) &&
                !roles.includes("ROLE_ADMIN") && (
                  <div className="cmpn-title-love">
                    <FavByUser
                      campaignList={detail}
                      whereClass={"campaign-fav1"}
                    />
                  </div>
                )}
            </div>
            <div className="cmpn-title-offrCn">{detail.offrCn}</div>
            <div className="cmpn-title-person flex-space-between">
              <div>
                신청자 {detail.adptCnt} / 모집인원 {detail.rcrtPrsnn}
              </div>
              {(roles.includes("ROLE_BLG") || roles.includes("ROLE_BLG_SUB")) &&
                !roles.includes("ROLE_ADMIN") &&
                detail?.sttsCd !== "2009" &&
                detail?.pstSttsCd && (
                  <div className={`pst-stts-cd-${detail.pstSttsCd}`}>
                    {detail.pstSttsCdNm}
                  </div>
                )}
            </div>
          </div>
          <div className="cmpn-bottom-area">
            <div className="cmpn-content-area">
              <ul className="campaign-detail-table">
                <li>
                  {detail?.fileVoList.length > 0 && (
                    <div className="cmpn-images">
                      {detail.fileVoList.map((f) => (
                        <div className="cmpn-image">
                          <div className="path"></div>
                          <img
                            className="cmpnjij"
                            src={`/file/1234/${detail.flGrpId}/${f.flId}`}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </li>
                <li>
                  <label htmlFor="">설명</label>
                  <pre>{detail.cmpnCn}</pre>
                </li>
                <li>
                  <label htmlFor="">제공</label>
                  <pre>{detail.offrCn}</pre>
                </li>
                <li>
                  <label htmlFor="">미션</label>
                  <pre>{detail.pstMssn}</pre>
                </li>
                <li>
                  <label htmlFor="">해시 태그</label>
                  <pre>{detail.hstg}</pre>
                </li>
                <li>
                  <label htmlFor="">안내 사항</label>
                  <pre>{detail.ntfcn}</pre>
                </li>
                {detail?.addrs && (
                  <>
                    {/* <li>
                      <label htmlFor="">위치</label>
                      <div>{detail.addrs}</div>
                    </li>
                    <li>
                      <label>지도</label>
                      <KakaoMap address={detail.addrs} />
                    </li> */}
                  </>
                )}
              </ul>
            </div>
            <div className="cmpn-rightbar-area">
              <div className="right-bar">
                <CampaignRightBar
                  detail={detail}
                  setShowModal={setShowSubmitPostModal}
                  setReShowModal={setShowReSubmitPostModal}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 포스팅 제출 모달 */}
      <SubmitCampaignPost
        show={showSubmitPostModal}
        onCancel={() => setShowSubmitPostModal(false)}
        cmpnId={detail?.cmpnId}
        onSuccess={refreshDetail}
      />
      {/* 포스팅 재제출 모달 */}
      {/* <ReSubmitCampaignPost
        show={showReSubmitPostModal}
        onCancel={() => setShowReSubmitPostModal(false)}
        cmpnId={detail?.cmpnId}
        onSuccess={refreshDetail}
      /> */}
      {/* <jsp:include page="/WEB-INF/views/layout/footer.jsp"/> */}
    </>
  );
}
