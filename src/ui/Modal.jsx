import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import { FaRegCopy } from "react-icons/fa";
import {
  useImperativeHandle,
  useState,
  useRef,
  useEffect,
  Fragment,
  useContext,
} from "react";
import {
  fetchGetDistrict,
  fetchPostPostDeny,
  fetchPostSubmit,
  fetchPutPostApprove,
  fetchRePostSubmit,
} from "../http/campaign/campaignFetch";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../store/redux/AreaReduxStore";
import { handleFileDownload } from "../common/fileDownload";
import {
  fetchBlogDetails,
  fetchGeneratedCode,
  fetchReturnReason,
  fetchVerifyBlog,
} from "../http/blog/blogFetch";
import { UserContext } from "../contexts/UserContext";
import { fetchPutBlogAddressCertify } from "../http/admin/user/adminUserFetch.js";
import {
  fetchGetReSubmitContentList,
  fetchGetReturnReasonList,
  fetchRejectCampaign,
} from "../http/admin/campaign/adminCampaignFetch.js";
import "@/styles/admin/admin_blog_crtfctn_modal.css";
import "@/styles/admin/admin_campaign_reject_modal.css";
import "@/styles/admin/admin_return_reason_modal.css";
import adminAdopters from "../styles/admin/AdoptersPostDataModal.module.css";

export function Area({ areaRef, cityList, onClose }) {
  const [show, setShow] = useState(false);
  const [district, setDistrict] = useState();
  const [cityName, setCityName] = useState();

  const checkedList = useSelector((store) => store.area);
  const dispatcher = useDispatch();

  const beforeChecked = useSelector((store) => store.beforeChecked);

  useImperativeHandle(areaRef, () => ({
    open() {
      setShow(true);
      dispatcher({ type: actionTypes.BEFORE_SET, payload: checkedList });
    },
    close() {
      setShow(false);
    },
  }));

  const onGetDistrictClick = (event) => {
    (async () => {
      const fetchResult = await fetchGetDistrict(event.currentTarget.id);
      setDistrict(fetchResult);
    })();
    setCityName(event.currentTarget.dataset.doName);
  };

  const onSelectCityClick = (event) => {
    let isIn = false;
    checkedList.forEach((dist) => {
      if (dist.id === event.currentTarget.id) {
        dispatcher({ type: actionTypes.AREA_DELETE, payload: dist });
        isIn = true;
      }
    });

    if (!isIn) {
      if (checkedList.length < 3) {
        const newId = event.currentTarget.id;
        const newName = event.currentTarget.dataset.doName;

        dispatcher({
          type: actionTypes.AREA_ADD,
          payload: { id: newId, name: `${cityName} ${newName}` },
        });
      } else {
        alert("최대 3개까지만 선택 가능합니다.");
      }
    }
  };

  const onCancelClick = () => {
    onClose();
    dispatcher({ type: actionTypes.AREA_ROLLBACK, payload: beforeChecked });
  };

  const onSelectClick = () => {
    onClose();
  };

  const modalStyle = {
    display: show ? "flex" : "none",
  };

  const area = (
    <div className="modal" ref={areaRef} style={modalStyle}>
      <div className="modal-area">
        <div className="grid-item">지역</div>
        <div className="do-city grid-item">
          {cityList?.map((city) => (
            <Fragment key={city.cdId}>
              <input
                type="radio"
                name="do-city"
                id={city.cdId}
                data-do-name={city.cdNm}
                onClick={onGetDistrictClick}
              />
              <label htmlFor={city.cdId} className="button_120_50">
                {city.cdNm}
              </label>
            </Fragment>
          ))}
        </div>

        <div className="city-gu-gun grid-item">
          {district?.map((dist) => (
            <Fragment key={dist.cdId}>
              <input
                type="checkbox"
                name="city-gu-gun"
                id={dist.cdId}
                data-do-name={dist.cdNm}
                onClick={onSelectCityClick}
              />
              <label htmlFor={dist.cdId}>{dist.cdNm}</label>
            </Fragment>
          ))}
        </div>

        <div className="checked-cities grid-item">
          {checkedList?.map((checkCity) => (
            <div className="check-city" key={`checked-${checkCity.id}`}>
              <div>{checkCity.name}</div>
              <div
                onClick={() => {
                  dispatcher({
                    type: actionTypes.AREA_DELETE,
                    payload: checkCity,
                  });
                }}
              >
                x
              </div>
            </div>
          ))}
        </div>

        <div className="modal-button-list grid-item">
          <button
            type="button"
            className="modal-close area-close"
            onClick={onCancelClick}
          >
            닫기
          </button>
          <button
            type="button"
            className="modal-submit"
            onClick={onSelectClick}
          >
            선택
          </button>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(area, document.querySelector("#modals"))}</>;
}

export function ViewPost({
  modalRef,
  title,
  cnfmDt,
  cmpnCdNm,
  onClose,
  denyHist,
  onResponse,
  cmpnId,
  cmpnFlGrpId,
  cmpnFlId,
}) {
  const denyRef = useRef({
    reason: undefined,
    pstDdln: undefined,
    file: undefined,
  });

  const [require, setRequire] = useState({
    pstUrl: undefined,
    denyCount: undefined,
    pstSttsCd: undefined,
    cmpnPstAdptId: undefined,
  });

  const [show, setShow] = useState();
  const [showDeny, setDenyShow] = useState(false);
  const [showContainer, setShowContainer] = useState(false);
  const [autoActive, setAutoActive] = useState(false);

  useImperativeHandle(modalRef, () => ({
    open({ cmpnPstAdptId, pstUrl, denyCount, pstSttsCd }) {
      setRequire({ cmpnPstAdptId, pstUrl, denyCount, pstSttsCd });
      setShow(true);
    },
    close() {
      setShow(false);
      setShowContainer(false);
      setDenyShow(false);
    },
  }));

  const ddlnInit = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    const defaultDdln = date.toISOString().substr(0, 10);

    denyRef.current.pstDdln.value = defaultDdln;
  };

  useEffect(() => {
    ddlnInit();
  }, []);

  const showDenyHistoryHandler = () => {
    setDenyShow(showDeny === false ? true : false);
  };

  const showContainerHandler = () => {
    setShowContainer(showContainer === false ? true : false);
  };

  const postApproveHandler = async () => {
    try {
      const update = await fetchPutPostApprove({
        cmpnPstAdptId: require.cmpnPstAdptId,
      });

      if (update) {
        onClose();
        onResponse();
      }
    } catch (e) {
      if (e.message.startsWith("{")) {
        const errors = JSON.parse(e.message).error;
        console.log(errors.message);
      } else {
        console.log(e);
      }
    }
  };

  const onCloseClick = () => {
    onClose();
    ddlnInit();
    denyRef.current.reason.value = "";
    denyRef.current.file.value = null;
  };

  const checkDdln = () => {
    const nowDate = new Date();
    const selectDate = new Date(denyRef.current.pstDdln.value);
    selectDate.setHours(nowDate.getHours());
    selectDate.setMinutes(nowDate.getMinutes());
    selectDate.setSeconds(nowDate.getSeconds());
    selectDate.setMilliseconds(nowDate.getMilliseconds());

    if (selectDate - nowDate < 3) {
      alert("제출일은 3일 이후로 가능합니다.");
      nowDate.setDate(nowDate.getDate() + 3);
      const defaultDdln = nowDate.toISOString().substr(0, 10);
      denyRef.current.pstDdln.value = defaultDdln;
    }
  };

  const onRequireInputChangeHandler = () => {
    checkDdln();
    if (
      denyRef.current.pstDdln.value !== "" &&
      denyRef.current.reason.value.trim() !== ""
    ) {
      setAutoActive(true);
    } else {
      setAutoActive(false);
    }
  };

  const onPostDenyHandler = async () => {
    if (autoActive) {
      try {
        const update = await fetchPostPostDeny({
          cmpnPstAdptId: require.cmpnPstAdptId,
          cmpnId,
          reason: denyRef.current.reason.value,
          pstDdln: denyRef.current.pstDdln.value,
          files: denyRef.current.file.files,
        });

        if (update) {
          onClose();
          onResponse();
          denyRef.current.reason.value = "";
          denyRef.current.file.value = null;
          ddlnInit();
        }
      } catch (e) {
        if (e.message.startsWith("{")) {
          const errors = JSON.parse(e.message).error;
          console.log(errors.message);
        } else {
          console.log(e);
        }
      }
    } else {
      alert("반려 사유와 포스팅 제출일을 작성해주세요.");
    }
  };

  const modalStyle = {
    display: show ? "flex" : "none",
  };

  const denyHistStyle = {
    display: showDeny ? "block" : "none",
  };

  const containerStyle = {
    display: showContainer ? "block" : "none",
  };

  const post = (
    <div className="modal" ref={modalRef} style={modalStyle}>
      <div className="modal-post">
        <CampaignBlock
          title={title}
          cnfmDt={cnfmDt}
          cmpnCdNm={cmpnCdNm}
          cmpnId={cmpnId}
          cmpnFlGrpId={cmpnFlGrpId}
          cmpnFlId={cmpnFlId}
        />
        <div>포스팅 보기</div>
        <div>
          포스팅 URL :
          <a className="post-url" href={require.pstUrl} target="_blank">
            {require.pstUrl}
          </a>
        </div>
        <div className="button-list"></div>
        {require.denyCount < 3 && require.pstSttsCd === "6002" && (
          <div className="button-list">
            <button
              type="button"
              className="button_120_50 post-approve"
              onClick={postApproveHandler}
            >
              승인
            </button>
            <button
              type="button"
              className="button_120_50 post-deny"
              onClick={showContainerHandler}
            >
              반려
            </button>
          </div>
        )}
        <div className="deny-history-show" onClick={showDenyHistoryHandler}>
          <span>반려기록 </span>
          {showDeny ? <span>숨기기</span> : <span>보기</span>}
        </div>
        <div className="deny-history" style={denyHistStyle}>
          <div>{`반려: ${require.denyCount} 회`}</div>
          <div>반려는 3회까지 가능합니다.</div>

          {denyHist?.map((hist, index) => (
            <div className="deny" key={index}>
              {`반려 ${index + 1} 회`}
              <div
                className="deny-reason"
                key={`deny-${index + 1}`}
              >{`반려 사유 : ${hist.postRetnRsn}`}</div>

              {hist.retnFile.length > 0 && (
                <div className="deny-file">
                  파일 :
                  {hist.retnFile.map((file) => (
                    <div
                      key={file.flId}
                      onClick={() => {
                        handleFileDownload(require.cmpnPstAdptId, file);
                      }}
                    >
                      {file.flNm}
                    </div>
                  ))}
                </div>
              )}

              {hist.postSubmitChgCn && (
                <div
                  key={`deny-reason-${index + 1}`}
                >{`재제출 : ${hist.postSubmitChgCn}`}</div>
              )}

              {hist.submitFile.length > 0 && (
                <div className="deny-file">
                  파일 :
                  {hist.submitFile.map((file) => (
                    <div
                      key={file.flId}
                      onClick={() => {
                        handleFileDownload(require.cmpnPstAdptId, file);
                      }}
                    >
                      {file.flNm}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="deny-container" style={containerStyle}>
          <textarea
            name="reason"
            id="reason"
            className="text-input require-input require-empty"
            placeholder="반려 사유를 입력하세요."
            ref={(element) => (denyRef.current.reason = element)}
            onChange={onRequireInputChangeHandler}
          ></textarea>
          <div className="add-file-flex">
            <input
              id="add-file"
              type="file"
              name="file"
              multiple
              ref={(element) => (denyRef.current.file = element)}
            />
            <div id="file-list"></div>
          </div>
          <div className="pst-ddln">
            <span>포스팅 제출일</span>
            <input
              type="date"
              name="pstDdln"
              ref={(element) => (denyRef.current.pstDdln = element)}
              onChange={onRequireInputChangeHandler}
            />
          </div>
          <div className="modal-button-list">
            <button
              type="button"
              className="modal-close"
              onClick={onCloseClick}
            >
              닫기
            </button>
            <button
              type="button"
              className={autoActive ? "modal-submit" : "disabled"}
              onClick={onPostDenyHandler}
            >
              제출
            </button>
          </div>
        </div>
        <button
          type="button"
          className="modal-close close-mark"
          onClick={onCloseClick}
        >
          X
        </button>
      </div>
    </div>
  );

  return <>{createPortal(post, document.querySelector("#modals"))}</>;
}

export function VerifyModal({ modalRef, onClose }) {
  const [show, setShow] = useState();
  const { login, user } = useContext(UserContext);
  const [generating, setGenerating] = useState(false);

  // new: verification code state + copy status
  const [verificationCode, setVerificationCode] = useState("");
  const [copied, setCopied] = useState(false);

  // new: spinner state for verify process
  const [verifying, setVerifying] = useState(false);

  useImperativeHandle(modalRef, () => ({
    open() {
      setShow(true);
    },
    close() {
      setShow(false);
    },
  }));
  const modalStyle = {
    display: "flex",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(10px)",
    transition: "opacity 250ms ease, transform 250ms ease",
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: show && !verifying ? "auto" : "none", // 인증 중일 때 클릭 막음
  };

  const generateBtnHandler = async () => {
    if (generating) return;
    setGenerating(true);

    try {
      const response = await fetchGeneratedCode();

      const code = response?.code ?? "";
      setVerificationCode(code);

      // 자동으로 클립보드에 복사 (브라우저에서 허용하면)
      try {
        if (code && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }
      } catch (err) {
        // 복사 실패해도 에러는 무시하고 버튼으로 복사 가능
        console.warn("clipboard write failed", err);
      }

      // disable generate button by state
      // (we keep generating state for that purpose)
    } catch (err) {
      console.error(err);
      // 실패 시 재활성화
      setGenerating(false);
    }
  };

  const copyCodeHandler = async () => {
    if (!verificationCode) return;
    try {
      await navigator.clipboard.writeText(verificationCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      alert("클립보드 복사에 실패했습니다. 수동으로 복사해 주세요.");
    }
  };
  const verifyHandler = async () => {
    const usrId = user?.usrId;
    const blogUrl = document.getElementById("blog-url")?.value || "";

    if (!blogUrl) {
      alert("블로그 주소를 입력해 주세요.");
      return;
    }

    // 시작 — spinner 보이기
    setVerifying(true);
    try {
      const result = await fetchVerifyBlog(usrId, blogUrl);

      if (result?.success) {
        alert("블로그 인증에 성공했습니다!");
        // 닫기 콜백 호출
        setShow(false);
        if (typeof onClose === "function") onClose();

        // 갱신 시도: login 완료 후 새로고침
        await login(); // login이 완료될 때까지 기다림
        window.location.reload(); // 페이지 새로고침으로 ManageApp 재렌더링
      } else {
        alert("블로그 인증에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("블로그 인증 중 오류가 발생했습니다.");
    } finally {
      // 완료 — spinner 숨기기
      setVerifying(false);
    }
  };

  const modal = (
    <div id="verify-modal" className="verify-modal" style={modalStyle}>
      <div
        className="verify-modal-content"
        style={{
          transform: show ? "translateY(0)" : "translateY(8px)",
          transition: "transform 250ms ease",
          position: "relative", // spinner 절대배치 기준
        }}
      >
        <button
          type="button"
          className="verify-close"
          onClick={() => {
            setShow(false);
            if (typeof onClose === "function") onClose();
          }}
        >
          &times;
        </button>
        <h3>블로그 인증</h3>

        <p>인증 코드를 생성하고 블로그 소개글에 추가하세요.</p>
        <button
          className="verify-btn"
          id="generate-code"
          onClick={generateBtnHandler}
          disabled={generating}
        >
          인증 코드 생성
        </button>

        {/* show generated code and copy button */}
        <div
          style={{
            margin: "10px 0",
            fontSize: "1.1em",
            display: "flex",
            gap: 8,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div id="verification-code" style={{ minWidth: 220 }}>
            {verificationCode ? `인증 코드: ${verificationCode}` : ""}
          </div>
          {verificationCode && (
            <>
              <button
                id="copy-code"
                className="verify-btn"
                type="button"
                onClick={copyCodeHandler}
              >
                {copied ? "복사됨!" : <FaRegCopy size={16} />}
              </button>
            </>
          )}
        </div>

        <span>
          블로그 주소: <input id="blog-url" type="text" />
        </span>
        <p>아래 버튼을 눌러 블로그 인증을 진행하세요.</p>
        <button
          id="run-verification"
          className="verify-btn-green"
          onClick={verifyHandler}
        >
          인증 시작
        </button>

        <div id="verify-result" className="result"></div>

        {/* verification spinner: 모달 하단 중앙에 표시 */}
        {verifying && (
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(255,255,255,0.95)",
              padding: "8px 12px",
              borderRadius: 6,
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 40,
            }}
          >
            인증 진행중입니다.
            <img
              src="../img/verification-spinner.gif"
              alt="Loading..."
              style={{ width: 20, height: 20 }}
            />
          </div>
        )}
      </div>
    </div>
  );
  return <>{createPortal(modal, document.querySelector("#modals"))}</>;
}

export function BlogDataDetailModal({ modalRef, onClose }) {
  const { user } = useContext(UserContext);
  const closeModal = () => {
    modalRef.current?.close();
    onClose();
  };
  const [show, setShow] = useState(false); // 초기값 false로 변경
  useImperativeHandle(modalRef, () => ({
    open() {
      setShow(true);
    },
    close() {
      setShow(false);
    },
  }));

  const [blogDetails, setBlogDetails] = useState(null);

  useEffect(() => {
    if (!show) return; // 모달이 열렸을 때만 실행

    let mounted = true;
    (async () => {
      try {
        const details = await fetchBlogDetails(user.usrId); // 블로그 상세 통계 데이터 가져오기
        if (!mounted) return;

        setBlogDetails(details);
      } catch (error) {
        console.error(
          "블로그 상세 통계 데이터를 가져오는 중 오류 발생:",
          error
        );
      }
    })();

    return () => {
      mounted = false;
    };
  }, [show]);

  const modal = (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        transform: show ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 250ms ease, transform 250ms ease",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: show ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={closeModal}
    >
      <div
        className="modal-content"
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          maxWidth: "600px",
          width: "90%",
          position: "relative",
          zIndex: 1001,
          transform: show ? "translateY(0)" : "translateY(10px)",
          transition: "transform 250ms ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="close"
          style={{
            position: "absolute",
            top: "10px",
            right: "15px",
            cursor: "pointer",
            fontSize: "20px",
          }}
          onClick={closeModal}
        >
          &times;
        </span>
        <h3>블로그 상세 통계</h3>
        <div id="blog-detail-content">
          <p>아래는 블로그 주요 지표의 요약입니다.</p>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th
                  style={{
                    textAlign: "left",
                    padding: "8px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  방문일
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "8px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  공감 수 (avgLk)
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "8px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  댓글 수 (avgCmmt)
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "8px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  방문자 수 (vstCnt)
                </th>
              </tr>
            </thead>
            <tbody>
              {blogDetails?.length > 0 ? (
                blogDetails.map((detail, index) => (
                  <tr key={index}>
                    <td
                      style={{
                        padding: "8px",
                        borderBottom: "1px solid #f3f3f3",
                      }}
                    >
                      {typeof detail.dt === "number"
                        ? detail.dt.toLocaleString()
                        : detail.dt ?? "-"}
                    </td>
                    <td
                      style={{
                        padding: "8px",
                        borderBottom: "1px solid #f3f3f3",
                      }}
                    >
                      {typeof detail.avgLk === "number"
                        ? detail.avgLk.toLocaleString()
                        : detail.avgLk ?? "-"}
                    </td>
                    <td
                      style={{
                        padding: "8px",
                        borderBottom: "1px solid #f3f3f3",
                      }}
                    >
                      {typeof detail.avgCmmt === "number"
                        ? detail.avgCmmt.toLocaleString()
                        : detail.avgCmmt ?? "-"}
                    </td>
                    <td
                      style={{
                        padding: "8px",
                        borderBottom: "1px solid #f3f3f3",
                      }}
                    >
                      {typeof detail.vstCnt === "number"
                        ? detail.vstCnt.toLocaleString()
                        : detail.vstCnt ?? "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ padding: "8px" }}>
                    표시할 데이터 없음
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(modal, document.querySelector("#modals"))}</>;
}

export function PostRejectReasonModal({ modalRef, postId }) {
  const [show, setShow] = useState();
  const [postReturn, setPostReturn] = useState();
  const closeModal = () => {
    modalRef.current?.close();
    // onClose();
  };
  useEffect(() => {
    if (!show) return;
    let mounted = true;
    (async () => {
      try {
        const fetchResult = await fetchReturnReason(postId);
        if (!mounted) return;
        setPostReturn(fetchResult);
      } catch (error) {
        console.error("반려 사유 조회 중 오류 발생:", error);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [show, postId]);
  useImperativeHandle(modalRef, () => ({
    open() {
      setShow(true);
    },
    close() {
      setShow(false);
    },
  }));
  console.log("postReturn:", postReturn);
  const rejectReason = (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        transform: show ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 250ms ease, transform 250ms ease",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: show ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={closeModal}
    >
      <div
        className="modal-content"
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          maxWidth: "600px",
          width: "90%",
          position: "relative",
          zIndex: 1001,
          transform: show ? "translateY(0)" : "translateY(10px)",
          transition: "transform 250ms ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="close"
          style={{
            position: "absolute",
            top: "10px",
            right: "15px",
            cursor: "pointer",
            fontSize: "20px",
          }}
          onClick={closeModal}
        >
          &times;
        </span>
        <h3>반려 사유</h3>
        <div id="blog-detail-content">
          <p>반려사유 {postReturn}</p>
        </div>
      </div>
    </div>
  );
  return <>{createPortal(rejectReason, document.querySelector("#modals"))}</>;
}

/**
 * 블로그 주소 수동 인증
 */
export function BlogAddressCrtfctn({
  crtfctnModalRef,
  userInfo,
  adminId,
  onCrtfctnSuccess,
}) {
  // 모달 상태 관리
  const [show, setShow] = useState();

  // 블로그 주소 입력 값을 위한 상태
  const [blogAddress, setBlogAddress] = useState(userInfo?.blgAddrs || "");
  const blogAdressInputRef = useRef(null);

  // (before) 현재 블로그 주소
  const currentBlgAddrs = userInfo?.blgAddrs || "";

  // (before) 최근 인증일
  const befRcntBlgCrtfctnDt = userInfo?.rcntBlgCrtfctnDt || "";

  useImperativeHandle(crtfctnModalRef, () => ({
    open() {
      setBlogAddress(currentBlgAddrs);
      setShow(true);
      setTimeout(() => blogAdressInputRef.current?.focus(), 0);
    },
    close() {
      setShow(false);
    },
  }));

  const handleClose = () => {
    setShow(false);
  };

  // "확인" 버튼 클릭 시,
  const handleSave = async () => {
    const newBlogAddr = blogAddress.trim();

    // 유효성 검사 시작
    if (newBlogAddr === "") {
      if (!confirm("블로그 주소가 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    } else if (currentBlgAddrs === newBlogAddr) {
      alert("이전과 같은 값으로 변경할 수 없습니다.\n다시 입력해 주세요.");
      blogAdressInputRef.current?.focus();
      return;
    }

    if (!confirm("정말 블로그 수동 인증을 진행하시겠습니까?")) {
      return;
    }

    // 데이터 준비
    const requestData = {
      usrId: userInfo.usrId,
      isBlogAddressChange: true,
      blgAddrs: newBlogAddr,
      befAddrs: currentBlgAddrs,
      befBlgCrtfctnDt: befRcntBlgCrtfctnDt,
      adminId: adminId,
    };

    // fetch 호출
    try {
      const fetchResult = await fetchPutBlogAddressCertify(requestData);

      // 통신 성공 시,
      if (fetchResult) {
        alert(
          `블로그 주소 수동 인증이 완료되었습니다.\n처리 관리자: ${adminId}`
        );
        setShow(false);
        onCrtfctnSuccess(); // UserDetail의 재조회 트리거 호출
      }
    } catch (error) {
      alert("블로그 수동 인증 실패: " + error);
      console.error("Manual Certify Error: ", error);
    }
  };

  const modalStyle = {
    display: show ? "flex" : "none",
  };

  const crtfctn = (
    <div
      id="blog-address-modal"
      style={modalStyle}
      onClick={(event) => {
        if (event.target.id === "blog-address-modal") {
          handleClose();
        }
      }}
    >
      <div id="modal-content-area">
        <div id="modal-title-area">
          <span id="modal-title">블로그 인증 처리</span>
        </div>

        <div id="modal-user-id-area">
          블로거 아이디
          <div id="modal-user-id">{userInfo.logId}</div>
        </div>

        <div id="modal-blog-address-area">
          블로그 주소
          <input
            type="text"
            id="blogAddress"
            ref={blogAdressInputRef}
            placeholder="수동 인증할 블로그 주소 입력"
            onBlur={(event) => setBlogAddress(event.target.value)}
          />
        </div>

        <div id="modal-admin-id-area">
          <span id="modal-admin-id-title">처리할 관리자</span>
          <div id="modal-admin-id">{adminId}</div>
        </div>

        <div id="modal-btn-area">
          <button type="button" id="modal-close-btn" onClick={handleClose}>
            닫기
          </button>
          <button type="button" id="modal-save-btn" onClick={handleSave}>
            확인
          </button>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(crtfctn, document.querySelector("#modals"))}</>;
}
export function ChatRoomLeaveModal({ show, onCancel, onConfirm }) {
  if (!show) return null;

  const leaveConfirm = (
    <div className="modal" style={{ display: "block" }}>
      <div className="modal-content-leave">
        <div className="leave-check">
          <div className="m1">채팅방에서 나가시겠습니까?</div>
          <div className="m2">채팅방을 되돌릴 수 없습니다.</div>
          <div className="modal-btn-box">
            <div className="cancel-btn-c" onClick={onCancel}>
              취소
            </div>
            <div className="confirm-btn" onClick={onConfirm}>
              나가기
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(leaveConfirm, document.querySelector("#modals"))}</>;
}

export function CampaignRejectModal({
  rejectModalRef,
  cmpnId,
  adminId,
  onRejectSuccess,
}) {
  const [show, setShow] = useState(false);
  const [stage, setStage] = useState(1); // 1: 입력 단계, 2: 확인 단계
  const [rtrnRsn, setRtrnRsn] = useState("");
  const reasonInputRef = useRef(null);

  useImperativeHandle(rejectModalRef, () => ({
    open() {
      setRtrnRsn(""); // 모달 열릴 때마다 사유 초기화
      setStage(1); // 모달 열릴 때마다 1단계로 복귀
      setShow(true);
      setTimeout(() => reasonInputRef.current?.focus(), 0);
    },
    close() {
      setShow(false);
    },
  }));

  const handleClose = () => {
    setShow(false);
  };

  // 1단계: "다음" 버튼 클릭 핸들러 (유효성 검사 및 2단계 진입)
  const handleNext = () => {
    if (rtrnRsn.trim() === "") {
      alert("반려 사유는 빈 칸, 혹은 공백으로 제출할 수 없습니다.");
      return;
    }
    setStage(2);
  };

  // 2단계: "다시 작성" 버튼 클릭 핸들러
  const handleBack = () => {
    setStage(1);
    reasonInputRef.current?.focus();
  };

  // 2단계: "확인" 버튼 클릭 핸들러 (최종 fetch 실행)
  const handleSave = async () => {
    // 어차피 한 번 물어봤으니까 없앰
    // if (!confirm("아래와 같은 사유로 정말 반려하시겠습니까?")) {
    //   return;
    // }

    // 전송 데이터 준비
    const requestData = {
      cmpnId: cmpnId,
      adminId: adminId,
      rtrnRsn: rtrnRsn, // 입력된 반려 사유
    };

    try {
      // 캠페인 반려 fetch 호출
      await fetchRejectCampaign(requestData);

      alert(
        `캠페인 반려 처리가 성공적으로 완료되었습니다.\n처리한 관리자: ${adminId}`
      );
      handleClose();
      onRejectSuccess(); // AdminCampaignDetail에서 페이지 새로고침(location.reload) 실행
    } catch (error) {
      alert("캠페인 반려 처리 실패: " + error.message);
      console.error("Campaign Reject Error: ", error);
    }
  };

  const modalStyle = {
    display: show ? "flex" : "none",
  };

  const titleText =
    stage === 1
      ? "반려 사유를 작성해 주세요."
      : "아래와 같은 사유로 정말 반려하시겠습니까?";
  const isInputReadonly = stage === 2;
  const isStageOneVisible = stage === 1;
  const isStageTwoVisible = stage === 2;

  const campaignReject = (
    <div
      id="rejectModal"
      className="reject-modal-area"
      style={modalStyle}
      onClick={(event) => {
        // 모달 바깥 배경 클릭 시 닫기
        if (event.target.id === "rejectModal") {
          handleClose();
        }
      }}
    >
      <div className="reject-modalcontent-area">
        <div className="reject-modal-title-area">
          <span className="reject-modal-title">{titleText}</span>
        </div>

        <div className="reject-modal-input-area">
          <textarea
            type="text"
            className="reject-modal-input"
            ref={reasonInputRef}
            placeholder="반려 사유 입력"
            value={rtrnRsn}
            onChange={(e) => setRtrnRsn(e.target.value)}
            readOnly={isInputReadonly} // 2단계에서 읽기 전용
          ></textarea>
        </div>

        {/* 1단계 버튼 영역 */}
        {isStageOneVisible && (
          <div className="reject-modal modal-btn-area-one">
            <button
              type="button"
              className="reject-modal-close-btn"
              onClick={handleClose}
            >
              닫기
            </button>
            <button
              type="button"
              className="reject-modal-next-btn"
              onClick={handleNext}
            >
              다음
            </button>
          </div>
        )}

        {/* 2단계 버튼 영역 */}
        {isStageTwoVisible && (
          <div className="reject-modal modal-btn-area-two">
            <button
              type="button"
              className="reject-modal-back-btn"
              onClick={handleBack}
            >
              다시 작성
            </button>
            <button
              type="button"
              className="reject-modal-save-btn"
              onClick={handleSave}
            >
              확인
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return <>{createPortal(campaignReject, document.querySelector("#modals"))}</>;
}

export function SubmitCampaignPost({ show, onCancel, cmpnId, onSuccess }) {
  const [postTitle, setPostTitle] = useState("");
  const [postUrl, setPostUrl] = useState("");
  if (!show) return null;

  const handleSave = async () => {
    // 유효성 검사 시작
    if (postTitle === "") {
      if (!confirm("포스팅 제목이 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    }
    if (postUrl === "") {
      if (!confirm("포스팅 주소가 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    }

    // fetch 호출
    try {
      await fetchPostSubmit({ postUrl, postTitle, cmpnId });
      onSuccess?.();
    } catch (error) {
      alert("포스팅 제출 실패: " + error);
    } finally {
      onCancel();
    }
  };

  const SubmitPost = (
    <div className="submit-modal-form">
      <div className="submit-modal-area">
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
              onChange={(e) => setPostTitle(e.target.value)}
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
              onChange={(e) => setPostUrl(e.target.value)}
            />
          </div>
          <div className="submit-modal-actions flex-row">
            <div
              className="submit-modal-btn submit-modal-btn-close middle-center"
              onClick={onCancel}
            >
              닫기
            </div>
            <div
              className="submit-modal-btn submit-modal-btn-ok middle-center"
              onClick={handleSave}
            >
              제출
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  return <>{createPortal(SubmitPost, document.querySelector("#modals"))}</>;
}

export function ReSubmitCampaignPost({ show, onCancel, cmpnId, onSuccess }) {
  const [postTitle, setPostTitle] = useState("");
  const [postUrl, setPostUrl] = useState("");
  const [postSubmitChgCn, setPostSubmitChgCn] = useState("");
  const [files, setFiles] = useState([]);

  if (!show) return null;

  const handleSave = async () => {
    // 유효성 검사 시작
    if (postTitle === "") {
      if (!confirm("포스팅 제목이 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    }
    if (postUrl === "") {
      if (!confirm("포스팅 주소가 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    }
    if (postSubmitChgCn === "") {
      if (!confirm("포스팅 주소가 비어있습니다.\n이대로 진행하시겠습니까?")) {
        return;
      }
    }
    // fetch 호출
    try {
      await fetchRePostSubmit({
        postSubmitChgCn,
        postUrl,
        postTitle,
        cmpnId,
        files,
      });
      onSuccess?.();
    } catch (error) {
      alert("포스팅 제출 실패: " + error);
    } finally {
      onCancel();
    }
  };
  const reSubmitPost = (
    <div className="re-submit-modal-form" enctype="multipart/form-data">
      <div className="submit-modal-area">
        <div className="submit-modal">
          <div className="submit-modal-title height-center">포스팅 재 제출</div>
          <div className="submit-modal-field middle-center re-submit-area">
            <label className="submit-modal-label" htmlFor="re-post-cn">
              수정된 내용
            </label>
            <textarea
              className="submit-modal-input re-submit-cn"
              id="re-post-cn"
              name="postSubmitChgCn"
              onChange={(e) => setPostSubmitChgCn(e.target.value)}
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
              onChange={(e) => setPostTitle(e.target.value)}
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
              onChange={(e) => setPostUrl(e.target.value)}
            />
          </div>
          <div className="submit-modal-field middle-center">
            <label className="submit-modal-label" htmlFor="re-post-file">
              파일추가
            </label>
            <div className="submit-modal-file">
              <input
                type="file"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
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
            <div
              className="re-submit-modal-btn submit-modal-btn-close middle-center"
              onClick={onCancel}
            >
              닫기
            </div>
            <div
              className="submit-modal-btn re-submit-modal-btn-ok middle-center"
              onClick={handleSave}
            >
              제출
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  return <>{createPortal(reSubmitPost, document.querySelector("#modals"))}</>;
}

/**
 * 캠페인 채택자 탭 - 반려 사유, 재제출 이력 모달
 */
export function AdoptersPostDataModal({ modalRef }) {
  const [show, setShow] = useState(false);
  const [modalTitle, setModalTitle] = useState(""); // 모달 제목 상태
  const [contentList, setContentList] = useState(null); // 내용 리스트 상태
  const [loading, setLoading] = useState(false); // 로딩 상태
  const [type, setType] = useState(null); // 모달 타입 (RETURN / RESUBMIT)
  const [logId, setLogId] = useState(""); // 사용자 ID (모달 제목에 사용)

  useImperativeHandle(modalRef, () => ({
    open({ type, postId, blgUsrId, currentLogId }) {
      // 상태 설정
      setShow(true);
      setLoading(true);
      setType(type);
      setLogId(currentLogId);

      // 제목 설정
      const titleText =
        type === "RETURN"
          ? `${currentLogId}의 반려 사유`
          : `${currentLogId}의 재제출 내용`;
      setModalTitle(titleText);

      // 데이터 Fetch
      fetchData(type, postId);
    },

    close() {
      setShow(false);
      setModalTitle("");
      setContentList(null);
      setType(null);
      setLogId("");
    },
  }));

  const handleClose = () => {
    modalRef.current?.close();
  };

  // 반려 사유 / 재제출 이력 fetch
  const fetchData = async (type, postId) => {
    let fetchPromise; // 호출할 비동기 함수를 담을 변수

    try {
      if (type === "RETURN") {
        // RETURN ==> 반려 사유
        fetchPromise = fetchGetReturnReasonList(postId);
      } else if (type === "RESUBMIT") {
        // RESUBMIT ==> 재제출 이력
        fetchPromise = fetchGetReSubmitContentList(postId);
      } else {
        throw new Error("모달 타입을 식별할 수 없습니다.");
      }

      // 선택된 fetch 함수 실행
      const fetchResult = await fetchPromise;

      setContentList(fetchResult);
    } catch (e) {
      console.error("모달 데이터 로드 오류:", e);
      setContentList([]); // 오류 발생 시 빈 배열로 설정
    } finally {
      setLoading(false);
    }
  };

  const modalStyle = {
    display: show ? "flex" : "none",
  };

  const adopters = (
    <div
      id="adopters-modal"
      style={modalStyle}
      // 배경 눌러 모달 닫기
      onClick={(event) => {
        if (event.target.id === "adopters-modal") {
          handleClose();
        }
      }}
    >
      <div
        id="modal-container"
        // 모달 내용 클릭 시 닫히지 않도록
        onClick={(e) => e.stopPropagation()}
      >
        <div id="modal-title-area">
          <span id="modal-title">{modalTitle}</span>
        </div>

        <div id="modal-content-area-adopter">
          {loading ? (
            <div className={adminAdopters["modal-content-box"]}>
              데이터 불러오는 중...
            </div>
          ) : (
            <>
              {contentList && contentList.length > 0 ? (
                contentList.map((content, index) => {
                  const contentText =
                    type === "RETURN"
                      ? content.postRtrnRsn
                      : content.postSubmitChgCn;

                  return (
                    <div
                      key={index}
                      className={adminAdopters["modal-content-block"]}
                    >
                      <div className={adminAdopters["modal-content-box"]}>
                        {contentText || "내용 없음"}
                      </div>
                      <div className={adminAdopters["crt-dt"]}>
                        {content.crtDt}
                      </div>

                      {/* 첨부 파일 영역 */}
                      {content.fileList && content.fileList.length > 0 && (
                        <div className={adminAdopters["file-area"]}>
                          <div className={adminAdopters["file-text"]}>
                            첨부 파일
                          </div>
                          {content.fileList.map((file) => (
                            <a
                              key={file.flId}
                              className={adminAdopters["file-link"]}
                              onClick={() =>
                                handleFileDownload(content.postRtrnHistId, file)
                              }
                            >
                              &#128196; {file.flNm}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className={adminAdopters["modal-content-box"]}>
                  이력이 존재하지 않습니다.
                </div>
              )}
            </>
          )}
        </div>

        <div id="modal-button-area">
          <button type="button" id="modal-close-btn" onClick={handleClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(adopters, document.querySelector("#modals"))}</>;
}
