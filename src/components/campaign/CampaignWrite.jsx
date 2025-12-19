import { Fragment, useContext, useEffect, useRef, useState } from "react";
import { Area } from "../../ui/Modal.jsx";
import {
  fetchGetCreatePage,
  fetchGetModify,
  fetChPostCampaignModify,
  fetchPostCampaignTemporary,
  fetchPostCampaignWrite,
} from "../../http/campaign/campaignFetch.js";
import { useDispatch, useSelector } from "react-redux";
import ReduxProvider, {
  actionTypes,
} from "../../store/redux/AreaReduxStore.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext.jsx";

export default function CampaignWrite() {
  const inputRef = useRef({
    cmpnTitle: null,
    category: null,
    area: null,
    rdAdrs: null,
    dtlAdrs: null,
    image: null,
    rcrtPrsnn: null,
    cmpnCn: null,
    offrPrc: null,
    offrCn: null,
    pstMssn: null,
    hstg: null,
    ntfcn: null,
  });
  const areaRef = useRef();

  const [common, setCommon] = useState();
  const [isAddress, setIsAddress] = useState(false);
  const [estimate, setEstimate] = useState(0);
  const [autoActive, setAutoActive] = useState(false);

  const checkedCity = useSelector((store) => store.area);
  const dispatcher = useDispatch();

  const navi = useNavigate();
  const location = useLocation();
  const isModify = location.state?.isModify;

  let formData = new FormData();

  useEffect(() => {
    if (isModify) {
      (async () => {
        const cmpnId = location.state?.cmpnId;
        let fetchResult = null;
        try {
          fetchResult = await fetchGetModify(cmpnId);
          setCommon(fetchResult.common);
          console.log(fetchResult);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors.message);
          } else {
            console.log(e);
          }
        }
        inputRef.current.cmpnTitle.value = fetchResult.campaign.cmpnTitle;
        // inputRef.current.category = fetchResult.campaign.ctgCd;
        inputRef.current.rdAdrs.value = fetchResult.campaign.rdAdrs;
        inputRef.current.dtlAdrs.value = fetchResult.campaign.dtlAdrs;
        inputRef.current.rcrtPrsnn.value = fetchResult.campaign.rcrtPrsnn;
        inputRef.current.cmpnCn.value = fetchResult.campaign.cmpnCn;
        inputRef.current.offrPrc.value = fetchResult.campaign.offrPrc;
        inputRef.current.offrCn.value = fetchResult.campaign.offrCn;
        inputRef.current.pstMssn.value = fetchResult.campaign.pstMssn;
        inputRef.current.hstg.value = fetchResult.campaign.hstg;
        inputRef.current.ntfcn.value = fetchResult.campaign.ntfcn;

        if (fetchResult.campaign.rdAdrs || fetchResult.campaign.dtlAdrs) {
          setIsAddress(true);
        }
      })();
    } else {
      (async () => {
        try {
          const com = await fetchGetCreatePage();
          setCommon(com);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors.message);
          } else {
            console.log(e);
          }
        }
      })();
    }
  }, []);

  useEffect(() => {
    setEstimate(inputRef.current.rcrtPrsnn.value * common?.personPrice);
  }, [common]);

  const setFormData = () => {
    formData.append(
      "cmpnTitle",
      inputRef.current.cmpnTitle.value !== ""
        ? inputRef.current.cmpnTitle.value
        : "임시저장"
    );
    formData.append(
      "ctgCd",
      inputRef.current.category !== null ? inputRef.current.category : "3000"
    );
    checkedCity.map((city) => {
      formData.append("area", city.id);
    });
    formData.append("rdAdrs", inputRef.current.rdAdrs.value);
    formData.append("dtlAdrs", inputRef.current.dtlAdrs.value);
    if (inputRef.current.file.files.length === 1) {
      formData.append("file", inputRef.current.file.files[0]);
    }
    formData.append(
      "rcrtPrsnn",
      inputRef.current.rcrtPrsnn.value !== ""
        ? inputRef.current.rcrtPrsnn.value
        : 0
    );
    formData.append(
      "cmpnCn",
      inputRef.current.cmpnCn.value !== ""
        ? inputRef.current.cmpnCn.value
        : "임시저장"
    );
    formData.append(
      "offrPrc",
      inputRef.current.offrPrc.value !== "" ? inputRef.current.offrPrc.value : 0
    );
    formData.append(
      "offrCn",
      inputRef.current.offrCn.value !== ""
        ? inputRef.current.offrCn.value
        : "임시저장"
    );
    formData.append(
      "pstMssn",
      inputRef.current.pstMssn.value !== ""
        ? inputRef.current.pstMssn.value
        : "임시저장"
    );
    formData.append(
      "hstg",
      inputRef.current.hstg.value !== ""
        ? inputRef.current.hstg.value
        : "임시저장"
    );
    formData.append(
      "ntfcn",
      inputRef.current.ntfcn.value !== ""
        ? inputRef.current.ntfcn.value
        : "임시저장"
    );
  };

  const onSubmitClickHandler = async () => {
    if (autoActive) {
      setFormData();
      let fetchResult = null;

      if (isModify) {
        const state = location.state;
        formData.append("prevCmpnId", state.cmpnId);
        formData.append("sttsCd", state.cmpnCdId);
        try {
          fetchResult = await fetChPostCampaignModify(formData);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors.message);
          } else {
            console.log(e);
          }
        }
      } else {
        try {
          fetchResult = await fetchPostCampaignWrite(formData);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors.message);
          } else {
            console.log(e);
          }
        }
      }

      if (fetchResult) {
        dispatcher({ type: actionTypes.AREA_CLEAN });
        navi("/campaign/list");
      } else {
        alert("생성에 실패했습니다. 다시 시도해주세요.");
        for (let key of formData.keys()) {
          formData.delete(key);
        }
      }
    } else {
      alert("필수 입력을 모두 작성해주세요!");
      console.log(inputRef);
    }
  };

  const onTemporaryClickHandler = async () => {
    setFormData();
    const state = location.state;
    if (state) {
      formData.append("prevCmpnId", state.cmpnId);
      formData.append("sttsCd", state.cmpnCdId);
    }

    try {
      const fetchResult = await fetchPostCampaignTemporary(formData);

      if (fetchResult) {
        navi("/campaign/list");
      } else {
        alert("생성에 실패했습니다. 다시 시도해주세요.");
        for (let key of formData.keys()) {
          formData.delete(key);
        }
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

  const onRcrtPrsnnChange = () => {
    if (inputRef.current.rcrtPrsnn.value > 50) {
      inputRef.current.rcrtPrsnn.value = 50;
    } else if (inputRef.current.rcrtPrsnn.value < 0) {
      inputRef.current.rcrtPrsnn.value = 0;
    }
    setEstimate(inputRef.current.rcrtPrsnn.value * common.personPrice);
    onRequireInputChangeHandler();
  };

  const onRequireInputChangeHandler = () => {
    if (
      inputRef.current.cmpnTitle.value.trim() !== "" &&
      inputRef.current.category !== null &&
      inputRef.current.rcrtPrsnn.value !== "" &&
      inputRef.current.cmpnCn.value !== "" &&
      inputRef.current.offrPrc.value !== "" &&
      inputRef.current.offrCn.value !== "" &&
      inputRef.current.pstMssn.value !== "" &&
      inputRef.current.hstg.value !== "" &&
      inputRef.current.ntfcn.value !== ""
    ) {
      setAutoActive(true);
    } else {
      setAutoActive(false);
    }
  };

  const { user } = useContext(UserContext);

  if (user !== undefined && !user?.roles.includes("ROLE_ADV")) {
    return <div>잘못된 접근입니다.</div>;
  }

  return (
    <>
      <div className="campaign-wrapper">
        <div className="campaign-content-wrapper">
          <div className="campaign-title">캠페인 만들기</div>
          <div className="write-content">
            <div className="campaign-sub-title require-after">캠페인 제목</div>
            <input
              type="text"
              className="text-input require-input"
              name="cmpnTitle"
              ref={(element) => (inputRef.current.cmpnTitle = element)}
              onChange={onRequireInputChangeHandler}
            />

            <div className="campaign-sub-title require-after">카테고리</div>
            <div>
              {common?.categoryList.slice(1).map((cate) => (
                <Fragment key={cate.cdId}>
                  <input
                    type="radio"
                    name="ctgCd"
                    id={cate.cdId}
                    onChange={(event) => {
                      inputRef.current.category = event.currentTarget.id;
                      onRequireInputChangeHandler();
                    }}
                  />
                  {cate.cdNm}
                </Fragment>
              ))}
            </div>

            <div className="area">
              <div>
                <span className="campaign-sub-title">지역</span>
                <button
                  type="button"
                  onClick={() => {
                    areaRef.current.open();
                  }}
                >
                  선택
                </button>
                <div>최대 3개</div>
              </div>
              <div className="area-list">
                {checkedCity?.map((city) => (
                  <div className="check-city" key={`checked-${city.id}`}>
                    <div>{city.name}</div>
                    <div
                      onClick={() => {
                        dispatcher({
                          type: actionTypes.AREA_DELETE,
                          payload: city,
                        });
                      }}
                    >
                      x
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="address">
              <span className="campaign-sub-title">주소</span>
              <input
                type="radio"
                name="address-check"
                id="address-check"
                onChange={() => {
                  setIsAddress(true);
                }}
                checked={isAddress}
              />
              <label htmlFor="address-check">입력</label>
              <input
                type="radio"
                name="address-check"
                id="address-uncheck"
                onChange={() => {
                  setIsAddress(false);
                  inputRef.current.rdAdrs.value = "";
                  inputRef.current.dtlAdrs.value = "";
                }}
                checked={!isAddress}
              />
              <label htmlFor="address-uncheck">입력 안함</label>
              <br />
              <input
                type="text"
                placeholder="도로명 주소"
                name="roadAddress"
                className="text-input"
                readOnly
                disabled={isAddress ? "" : "disabled"}
                ref={(element) => (inputRef.current.rdAdrs = element)}
                onClick={(event) => {
                  window.daumPostAddrCode(event);
                }}
              />
              <input
                type="text"
                placeholder="상세 주소"
                name="detailAddress"
                className="text-input"
                disabled={isAddress ? "" : "disabled"}
                ref={(element) => (inputRef.current.dtlAdrs = element)}
              />
            </div>

            <div>
              <span className="campaign-sub-title">이미지</span>
              <input
                type="file"
                name="file"
                ref={(element) => (inputRef.current.file = element)}
              />
            </div>

            <div className="require-after">
              <span className="campaign-sub-title">모집 인원</span>
              <input
                type="number"
                name="rcrtPrsnn"
                className="require-input"
                ref={(element) => (inputRef.current.rcrtPrsnn = element)}
                onChange={onRcrtPrsnnChange}
              />
              <span>
                예상 인원 가격 : <span>{estimate}</span>원
              </span>
            </div>

            <div className="campaign-sub-title require-after">설명</div>
            <textarea
              className="text-input write-input require-input "
              name="cmpnCn"
              ref={(element) => (inputRef.current.cmpnCn = element)}
              onChange={onRequireInputChangeHandler}
            ></textarea>
            <div className="require-after">
              <span className="campaign-sub-title">제공</span>
              <span>금액</span>
              <input
                type="number"
                name="offrPrc"
                className="require-input"
                ref={(element) => (inputRef.current.offrPrc = element)}
                onChange={onRequireInputChangeHandler}
              />
              <span>원</span>
            </div>
            <textarea
              className="text-input write-input require-input"
              name="offrCn"
              ref={(element) => (inputRef.current.offrCn = element)}
            ></textarea>
            <div className="campaign-sub-title require-after">미션</div>
            <textarea
              className="text-input write-input require-input"
              name="pstMssn"
              ref={(element) => (inputRef.current.pstMssn = element)}
              onChange={onRequireInputChangeHandler}
            ></textarea>
            <div className="campaign-sub-title require-after">해시태그</div>
            <textarea
              className="text-input write-input require-input"
              name="hstg"
              ref={(element) => (inputRef.current.hstg = element)}
              onChange={onRequireInputChangeHandler}
            ></textarea>
            <div className="campaign-sub-title require-after">안내사항</div>
            <textarea
              className="text-input write-input require-input"
              name="ntfcn"
              ref={(element) => (inputRef.current.ntfcn = element)}
              onChange={onRequireInputChangeHandler}
            ></textarea>

            <div className="create-button-list grid-item">
              <button
                type="button"
                className="temporary-button"
                onClick={onTemporaryClickHandler}
              >
                임시저장
              </button>
              <button
                type="button"
                className="cancel-button"
                onClick={() => {
                  navi("/campaign/list");
                }}
              >
                취소
              </button>
              <button
                type="button"
                className={autoActive ? "submit-button" : "disabled"}
                onClick={onSubmitClickHandler}
              >
                신청
              </button>
            </div>
          </div>
        </div>
      </div>

      <Area
        areaRef={areaRef}
        cityList={common?.doAndCityList}
        onClose={() => {
          areaRef.current.close();
        }}
      />
    </>
  );
}
