import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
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
import { fetchGeneratedCode, fetchVerifyBlog } from "../http/blog/blogFetch";
import { UserContext } from "../contexts/UserContext";

import { fetchPutBlogAddressCertify } from "../http/admin/user/adminUserFetch";
import "@/styles/admin/admin_blog_crtfctn_modal.css";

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
    const update = await fetchPutPostApprove({
      cmpnPstAdptId: require.cmpnPstAdptId,
    });

    if (update) {
      onClose();
      onResponse();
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
    } else {
      alert("반려 사유와 포스팅 제출일을 작성해주세요.");
    }
  };

  const modalStyle = {
    display: "flex",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(10px)",
    transition: "opacity 250ms ease, transform 250ms ease",
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: show ? "auto" : "none",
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
        />
        <div>포스팅 보기</div>
        <div>
          포스팅 URL :
          <a className="post-url" href={require.pstUrl} target="_blank">
            {require.pstUrl}
          </a>
        </div>
        <div className="button-list"></div>
        {require.denyCount < 3 && require.pstSttsCd !== "6004" && (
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
          <span>반려기록 보기</span>
          <img src="/img/arrow-bottom.png" />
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
  const { user } = useContext(UserContext);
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
    pointerEvents: show ? "auto" : "none",
  };

  const [generating, setGenerating] = useState(false);

  const generateBtnHandler = async () => {
    if (generating) return;
    setGenerating(true);

    try {
      const response = await fetchGeneratedCode();
      console.log(response);
      const code = response?.code;
      const codeContainer = document.getElementById("verification-code");
      if (codeContainer) codeContainer.textContent = `인증 코드: ${code}`;

      // 버튼을 비활성화 (JSX에 disabled 바인딩이 없으면 직접 DOM 조작)
      const btn = document.getElementById("generate-code");
      if (btn) btn.disabled = true;
    } catch (err) {
      console.error(err);
      // 실패 시 재활성화
      setGenerating(false);
    }
  };

  const verifyHandler = async () => {
    const usrId = user?.usrId;
    const blogUrlInput = document.getElementById("blog-url");
    const blogUrl = blogUrlInput ? blogUrlInput.value : "";
    console.log(usrId, blogUrl);
    const result = await fetchVerifyBlog(usrId, blogUrl);
    console.log(result);
  };

  const modal = (
    <div id="verify-modal" className="verify-modal" style={modalStyle}>
      <div
        className="verify-modal-content"
        style={{
          transform: show ? "translateY(0)" : "translateY(8px)",
          transition: "transform 250ms ease",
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
        >
          인증 코드 생성
        </button>
        <div
          id="verification-code"
          style={{ margin: "10px 0", fontSize: "1.3em" }}
        ></div>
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
      </div>
    </div>
  );
  return <>{createPortal(modal, document.querySelector("#modals"))}</>;
}
export function BlogAddressCrtfctn({
  crtfctnModalRef,
  userInfo,
  adminId,
  onCrtfctnSuccess,
}) {
  console.log("-- BlogAddressCrtfctn 렌더링 완료");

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
      await fetchRePostSubmit({ postSubmitChgCn, postUrl, postTitle, cmpnId });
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
                // onChange={(e) => setFiles(Array.from(e.target.files || []))}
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
