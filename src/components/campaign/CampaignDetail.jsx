import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchGetCampaignDetail } from "../../http/campaign/campaignFetch";
import CampaignRightBar from "./CampaignRightBar";
import { UserContext } from "../../contexts/UserContext";

export default function CampaignDetail() {
  const [detail, setDetail] = useState();

  const { campaignId } = useParams();
  useEffect(() => {
    (async () => {
      const detail = await fetchGetCampaignDetail({ campaignId });
      console.log(detail.crtDt + "============");
      setDetail(detail);
    })();
  }, [campaignId]);

  if (!detail) {
    return <div> 로딩중 ... </div>;
  }

  return (
    <>
      <div className="main">
        <c:if test="${userInfo.usrId eq detail.usrId}">
          <jsp:include page="/WEB-INF/views/campaign/campaignTab.jsp">
            <jsp:param value="${detail.cmpnId}" name="cmpnId"></jsp:param>
            <jsp:param value="${detail.cmpnTitle}" name="cmpnTitle"></jsp:param>
            <jsp:param value="${detail.sttsCd}" name="sttsCd"></jsp:param>
          </jsp:include>
        </c:if>
        <div className="campaign-detail-wrapper">
          <div className="cmpn-top-area">
            <div className="cmpn-title flex-space-between">
              <div className="cmpn-title-content">
                <c:if test="${not empty detail.parentArea}">
                  [ {detail.parentArea} ]
                </c:if>
                {detail.cmpnTitle}
                <c:if
                  test="${sessionScope.__LOGIN_USER__.autr eq 1004
                                and detail.usrId eq sessionScope.__LOGIN_USER__.usrId}"
                >
                  <c:choose>
                    <c:when
                      test="${detail.sttsCdNm eq '승인' || detail.sttsCdNm eq '모집중'
					                            || detail.sttsCdNm eq '선정중' || detail.sttsCdNm eq '진행중'}"
                    >
                      <span className="font-green">{detail.sttsCdNm}</span>
                    </c:when>

                    <c:when test="${detail.sttsCdNm eq '시작대기' || detail.sttsCdNm eq '검토중' || detail.sttsCdNm eq '임시저장'}">
                      <span className="font-brown">{detail.sttsCdNm}</span>
                    </c:when>

                    <c:when test="${detail.sttsCdNm eq '반려'}">
                      <span className="font-red">{detail.sttsCdNm}</span>
                    </c:when>

                    <c:when test="${detail.sttsCdNm eq '종료'}">
                      <span className="font-gray">{detail.sttsCdNm}</span>
                    </c:when>
                  </c:choose>
                </c:if>
              </div>
              <c:if test="${not empty sessionScope.__LOGIN_USER__ }">
                <c:if
                  test="${(sessionScope.__LOGIN_USER__.autr == 1002 
                              or sessionScope.__LOGIN_USER__.autr == 1003)}"
                >
                  <div className="cmpn-title-love">
                    <c:if test="${not empty sessionScope.__LOGIN_USER__ }">
                      <c:set var="love" value="${detail.favYn eq 'Y'}" />
                      <div
                        className="campaign-fav campaign-fav1 love-${detail.favYn}"
                        data-usr-id="${sessionScope.__LOGIN_USER__.usrId}"
                        data-cmpn-id="${detail.cmpnId}"
                      >
                        <div className="love-on ${love ? '' : 'display-none'}"></div>
                        <div className="love-off ${love ? 'display-none' : ''}"></div>
                      </div>
                    </c:if>
                  </div>
                </c:if>
              </c:if>
            </div>
            <div className="cmpn-title-offrCn">{detail.offrCn}</div>
            <div className="cmpn-title-person flex-space-between">
              <div>
                신청자 {detail.adptCnt} / 모집인원 {detail.rcrtPrsnn}
              </div>
              <c:if
                test="${(sessionScope.__LOGIN_USER__.autr == 1002 
                              or sessionScope.__LOGIN_USER__.autr == 1003)}"
              >
                <c:if test="${not empty detail.pstSttsCd}">
                  <div className="pst-stts-cd-${detail.pstSttsCd}">
                    {detail.pstSttsCdNm}
                  </div>
                </c:if>
              </c:if>
            </div>
          </div>
          <div className="cmpn-bottom-area">
            <div className="cmpn-content-area">
              <ul className="campaign-detail-table">
                <li>
                  <c:if test="${not empty detail.fileVoList}">
                    <div className="cmpn-images">
                      <c:forEach
                        var="f"
                        items="${detail.fileVoList}"
                        varStatus="st"
                      >
                        <div className="cmpn-image">
                          <div className="path"></div>
                          <img
                            className="cmpnjij"
                            src="/file/1234/${detail.flGrpId}/${f.flId}"
                          />
                        </div>
                      </c:forEach>
                    </div>
                  </c:if>
                </li>
                <li>
                  <label for="">설명</label>
                  <pre>{detail.cmpnCn}</pre>
                </li>
                <li>
                  <label for="">제공</label>
                  <pre>{detail.offrCn}</pre>
                </li>
                <li>
                  <label for="">미션</label>
                  <pre>{detail.pstMssn}</pre>
                </li>
                <li>
                  <label for="">해시 태그</label>
                  <pre>{detail.hstg}</pre>
                </li>
                <li>
                  <label for="">안내 사항</label>
                  <pre>{detail.ntfcn}</pre>
                </li>
                <c:if test="${not empty detail.addrs}">
                  <li>
                    <label for="">위치</label>
                    <div>{detail.addrs}</div>
                  </li>
                  <li>
                    <label>지도</label>
                    <div
                      id="map"
                      style={{ width: "500px", height: "400px" }}
                      data-location="${detail.addrs }"
                    ></div>
                    <script
                      type="text/javascript"
                      src="//dapi.kakao.com/v2/maps/sdk.js?appkey=75d2ae10ae5482a8868edf8364c88dad&libraries=services"
                    ></script>
                    <script
                      type="text/javascript"
                      src="/js/common/map.js"
                    ></script>
                  </li>
                </c:if>
              </ul>
            </div>
            <div className="cmpn-rightbar-area">
              <div className="right-bar">
                {/* <!-- 오른쪽 창 -->
					<jsp:include page="/WEB-INF/views/campaign/campaigndetailrightbar.jsp">
					    <jsp:param name="scripts" value="
					        <script type='text/javascript' src='/js/campaign/campaignmain.js'></script>
					    " />
					    <jsp:param value="${detail.usrId}" name="usrId" />
					    <jsp:param value="${detail.sttsCd}" name="sttsCd" />
					    <jsp:param value="${detail.rtrnRsn}" name="rtrnRsn" />
	                </jsp:include>
	              <!-- 오른쪽 창 --> */}
                <CampaignRightBar detail={detail} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <form className="submit-modal-form display-none">
        <div className="submit-modal-area" data-cmpn-id="${detail.cmpnId}">
          <div className="submit-modal">
            <div className="submit-modal-title height-center">포스팅 입력</div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" for="post-title">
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
              <label className="submit-modal-label" for="post-url">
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
        <div className="submit-modal-area" data-cmpn-id="${detail.cmpnId}">
          <div className="submit-modal">
            <div className="submit-modal-title height-center">
              포스팅 재 제출
            </div>
            <div className="submit-modal-field middle-center re-submit-area">
              <label className="submit-modal-label" for="re-post-cn">
                수정된 내용
              </label>
              <textarea
                className="submit-modal-input re-submit-cn"
                id="re-post-cn"
                name="postSubmitChgCn"
              ></textarea>
            </div>
            <div className="submit-modal-field middle-center">
              <label className="submit-modal-label" for="re-post-title">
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
              <label className="submit-modal-label" for="re-post-url">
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
              <label className="submit-modal-label" for="re-post-file">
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
