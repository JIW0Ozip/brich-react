import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import { useImperativeHandle, useState, useRef, useEffect } from "react";
import {
  fetchPostPostDeny,
  fetchPutPostApprove,
} from "../http/campaign/campaignFetch";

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
      denyRef.current.reason.value !== ""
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
            <button type="button" className="modal-close" onClick={onClose}>
              닫기
            </button>
            <button
              type="button"
              className={autoActive ? "modal-submit" : ""}
              onClick={onPostDenyHandler}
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
