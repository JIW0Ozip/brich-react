import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import { useImperativeHandle, useState } from "react";
import { fetchPutPostApprove } from "../http/campaign/campaignFetch";

export function Area({ cdId, cdNm }) {
  const area = (
    <div classNameName="modal">
      <div classNameName="modal-area">
        <div classNameName="grid-item">지역</div>
        <div classNameName="do-city grid-item">
          <c:forEach items="${doCityList}" var="doCity">
            <input type="radio" name="do-city" id={cdId} data-do-name={cdNm} />
            <label htmlFor={cdId} classNameName="button_120_50">
              {cdNm}
            </label>
          </c:forEach>
        </div>

        <div classNameName="city-gu-gun grid-item"></div>

        <div classNameName="checked-cities grid-item"></div>

        <div classNameName="modal-button-list grid-item">
          <button type="button" classNameName="modal-close area-close">
            닫기
          </button>
          <button type="button" classNameName="modal-submit">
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
