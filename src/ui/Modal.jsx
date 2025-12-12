import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import { useContext,useRef, useImperativeHandle, useState } from "react";
import { fetchPutPostApprove } from "../http/campaign/campaignFetch";
import { fetchGeneratedCode, fetchVerifyBlog } from "../http/blog/blogFetch";
import { UserContext } from "../contexts/UserContext";

import { fetchPutBlogAddressCertify } from "../http/admin/user/adminUserFetch";
import "@/styles/admin/admin_blog_crtfctn_modal.css";

export function Area({ cdId, cdNm }) {
  const area = (
    <div className="modal">
      <div className="modal-area">
        <div className="grid-item">지역</div>
        <div className="do-city grid-item">
          <c:forEach items="${doCityList}" var="doCity">
            <input type="radio" name="do-city" id={cdId} data-do-name={cdNm} />
            <label htmlFor={cdId} className="button_120_50">
              {cdNm}
            </label>
          </c:forEach>
        </div>

        <div className="city-gu-gun grid-item"></div>

        <div className="checked-cities grid-item"></div>

        <div className="modal-button-list grid-item">
          <button type="button" className="modal-close area-close">
            닫기
          </button>
          <button type="button" className="modal-submit">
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
  pstUrl,
  denyCount,
  onClose,
  denyHist,
  pstSttsCd,
  cmpnPstAdptId,
  onResponse,
}) {
  const [show, setShow] = useState();
  const [showDeny, setDenyShow] = useState(false);
  const [showContainer, setShowContainer] = useState(false);

  useImperativeHandle(modalRef, () => ({
    open() {
      setShow(true);
    },
    close() {
      setShow(false);
    },
  }));

  const onShowDenyHistoryHandler = () => {
    setDenyShow(showDeny === false ? true : false);
  };

  const onShowContainerHandler = () => {
    setShowContainer(showContainer === false ? true : false);
  };

  const onPostApproveHandler = async () => {
    const update = await fetchPutPostApprove({ cmpnPstAdptId: cmpnPstAdptId });

    if (update) {
      onClose();
      onResponse();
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
      <div
        className="modal-post"
        style={{
          transform: show ? "translateY(0)" : "translateY(8px)",
          transition: "transform 250ms ease",
        }}
      >
        <CampaignBlock title={title} cnfmDt={cnfmDt} cmpnCdNm={cmpnCdNm} />
        <div>포스팅 보기</div>
        <div>
          포스팅 URL :
          <a className="post-url" href={pstUrl} target="_blank">
            {pstUrl}
          </a>
        </div>
        <div className="button-list"></div>
        {denyCount < 3 && pstSttsCd !== "6004" && (
          <div className="button-list">
            <button
              type="button"
              className="button_120_50 post-approve"
              onClick={onPostApproveHandler}
            >
              승인
            </button>
            <button
              type="button"
              className="button_120_50 post-deny"
              onClick={onShowContainerHandler}
            >
              반려
            </button>
          </div>
        )}
        <div className="deny-history-show" onClick={onShowDenyHistoryHandler}>
          <span>반려기록 보기</span>
          <img src="/img/arrow-bottom.png" />
        </div>
        <div className="deny-history" style={denyHistStyle}>
          <div>{`반려: ${denyCount} 회`}</div>
          <div>반려는 3회까지 가능합니다.</div>

          {denyHist?.map((hist, index) => (
            <div className="deny" key={index}>
              {`반려 ${index + 1} 회`}
              <div
                className="deny-reason"
                key={`deny-${index + 1}`}
              >{`반려 사유 : ${hist.postRetnRsn}`}</div>
              {hist.postSubmitChgCn && (
                <div
                  key={`deny-reason-${index + 1}`}
                >{`재제출 : ${hist.postSubmitChgCn}`}</div>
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
          ></textarea>
          <div className="add-file-flex">
            <input id="add-file" type="file" name="file" multiple />
            <div id="file-list"></div>
          </div>
          <div className="pst-ddln">
            <span>포스팅 제출일</span>
            <input type="date" name="pstDdln" />
          </div>
          <div className="modal-button-list">
            <button type="button" className="modal-close" onClick={onClose}>
              닫기
            </button>
            <button
              type="button"
              className="modal-submit deny-submit auto-active"
            >
              제출
            </button>
          </div>
        </div>
        <button
          type="button"
          className="modal-close close-mark"
          onClick={onClose}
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
            <div className="cancel-btn" onClick={onCancel}>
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