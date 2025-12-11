import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import {
  useImperativeHandle,
  useState,
  useRef,
  useEffect,
  Fragment,
} from "react";
import {
  fetchGetDistrict,
  fetchPostPostDeny,
  fetchPutPostApprove,
} from "../http/campaign/campaignFetch";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../store/redux/AreaReduxStore";
import { handleFileDownload } from "../common/fileDownload";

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
