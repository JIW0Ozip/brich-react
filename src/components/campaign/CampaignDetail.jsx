import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchGetCampaignDetail } from "../../http/campaign/campaignFetch";
import CampaignRightBar from "./CampaignRightBar";
import { UserContext } from "../../contexts/UserContext";
import FavByUser from "./FavByUser.jsx";
import KakaoMap from "../common/KakaoMap.jsx";

export default function CampaignDetail() {
  const { user } = useContext(UserContext);
  const roles = user?.roles || [];

  const [detail, setDetail] = useState();
  const location = useLocation();
  const cmpnId = location.state?.cmpnId ?? null;

  useEffect(() => {
    (async () => {
      const detail = await fetchGetCampaignDetail({ cmpnId });
      setDetail(detail);
    })();
  }, [cmpnId]);

  if (!detail) {
    return <div> 로딩중 ... </div>;
  }

  return (
    <>
      <div className="main">
        {/* <c:if test="${userInfo.usrId eq detail.usrId}">
          <jsp:include page="/WEB-INF/views/campaign/campaignTab.jsp">
            <jsp:param value="${detail.cmpnId}" name="cmpnId"></jsp:param>
            <jsp:param value="${detail.cmpnTitle}" name="cmpnTitle"></jsp:param>
            <jsp:param value="${detail.sttsCd}" name="sttsCd"></jsp:param>
          </jsp:include>
        </c:if> */}
        <div className="campaign-detail-wrapper">
          <div className="cmpn-top-area">
            <div className="cmpn-title flex-space-between">
              <div className="cmpn-title-content">
                {detail.parentArea && `[ ${detail.parentArea} ]`}
                {detail.cmpnTitle}

                {roles.includes("ROLE_ADV") && detail.usrId === user.usrId && (
                  <c:choose>
                    {detail.sttsCdNm === "승인" ||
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
                <CampaignRightBar detail={detail} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <form className="submit-modal-form display-none">
        <div className="submit-modal-area" data-cmpn-id={`${detail.cmpnId}`}>
          <div className="submit-modal">
            <div className="submit-modal-title height-center">포스팅 입력</div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" htmlFor="post-title">
                포스팅 제목
              </label>
              <input
                className="submit-modal-input"
                id="post-title"
                type="text"
                name="postTitle"
              />
            </div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" htmlFor="post-url">
                포스팅 주소
              </label>
              <input
                className="submit-modal-input"
                id="post-url"
                type="url"
                placeholder="https://"
                name="postUrl"
              />
            </div>
            <div className="submit-modal-actions flex-row">
              <div className="submit-modal-btn submit-modal-btn-close middle-center">
                닫기
              </div>
              <div className="submit-modal-btn submit-modal-btn-ok middle-center">
                제출
              </div>
            </div>
          </div>
        </div>
      </form>

      <form
        className="re-submit-modal-form display-none"
        enctype="multipart/form-data"
      >
        <div className="submit-modal-area" data-cmpn-id={`${detail.cmpnId}`}>
          <div className="submit-modal">
            <div className="submit-modal-title height-center">
              포스팅 재 제출
            </div>
            <div className="submit-modal-field middle-center re-submit-area">
              <label className="submit-modal-label" htmlFor="re-post-cn">
                수정된 내용
              </label>
              <textarea
                className="submit-modal-input re-submit-cn"
                id="re-post-cn"
                name="postSubmitChgCn"
              ></textarea>
            </div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" htmlFor="re-post-title">
                포스팅 제목
              </label>
              <input
                className="submit-modal-input"
                id="re-post-title"
                type="text"
                name="postTitle"
              />
            </div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" htmlFor="re-post-url">
                포스팅 주소
              </label>
              <input
                className="submit-modal-input"
                id="re-post-url"
                type="url"
                placeholder="https://"
                name="postUrl"
              />
            </div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" htmlFor="re-post-file">
                파일추가
              </label>
              <div className="submit-modal-file">
                <input
                  type="file"
                  id="file-input"
                  name="file"
                  multiple
                  style={{ display: "none" }}
                />
                <img
                  className="file-insert"
                  id="re-post-file"
                  src="/img/file.png"
                  alt="파일 추가"
                />
              </div>
            </div>
            <div className="submit-modal-actions flex-row">
              <div className="re-submit-modal-btn submit-modal-btn-close middle-center">
                닫기
              </div>
              <div className="submit-modal-btn re-submit-modal-btn-ok middle-center">
                제출
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* <jsp:include page="/WEB-INF/views/layout/footer.jsp"/> */}
    </>
  );
}
