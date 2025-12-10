import { Fragment, useEffect, useRef, useState } from "react";
import { Area } from "../../ui/Modal.jsx";
import { fetchGetCreatePage } from "../../http/campaign/campaignFetch.js";
import { useDispatch, useSelector } from "react-redux";
import ReduxProvider, {
  actionTypes,
} from "../../store/redux/AreaReduxStore.jsx";

export default function CampaignWrite() {
  const inputRef = useRef({
    cmpnTitle: null,
    category: null,
    area: null,
    roadAddr: null,
    detailAddr: null,
    image: null,
    rcrtPrsnn: 0,
    cmpnCn: null,
    offrPrc: 0,
    offrCn: null,
    pstMssn: null,
    hstg: null,
    ntfcn: null,
  });
  const areaRef = useRef();

  const [common, setCommon] = useState();
  const [isAddress, setIsAddress] = useState(false);
  const [estimate, setEstimate] = useState(0);

  const checkedCity = useSelector((store) => store.area);
  const dispatcher = useDispatch();

  useEffect(() => {
    (async () => {
      const com = await fetchGetCreatePage();
      setCommon(com);
    })();
  }, []);

  const onSubmitClickHandler = () => {
    console.log(inputRef.current);
  };

  const onRcrtPrsnnChange = () => {
    if (inputRef.current.rcrtPrsnn.value > 50) {
      inputRef.current.rcrtPrsnn.value = 50;
    } else if (inputRef.current.rcrtPrsnn.value < 0) {
      inputRef.current.rcrtPrsnn.value = 0;
    }
    setEstimate(inputRef.current.rcrtPrsnn.value * common.personPrice);
  };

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
              />
              <label htmlFor="address-check">입력</label>
              <input
                type="radio"
                name="address-check"
                id="address-uncheck"
                onChange={() => {
                  setIsAddress(false);
                  inputRef.current.roadAddr.value = "";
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
                ref={(element) => (inputRef.current.roadAddr = element)}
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
                ref={(element) => (inputRef.current.detailAddr = element)}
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
            ></textarea>
            <div className="require-after">
              <span className="campaign-sub-title">제공</span>
              <span>금액</span>
              <input
                type="number"
                name="offrPrc"
                className="require-input"
                ref={(element) => (inputRef.current.offrPrc = element)}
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
            ></textarea>
            <div className="campaign-sub-title require-after">해시태그</div>
            <textarea
              className="text-input write-input require-input"
              name="hstg"
              ref={(element) => (inputRef.current.hstg = element)}
            ></textarea>
            <div className="campaign-sub-title require-after">안내사항</div>
            <textarea
              className="text-input write-input require-input"
              name="ntfcn"
              ref={(element) => (inputRef.current.ntfcn = element)}
            ></textarea>

            <div className="create-button-list grid-item">
              <button type="button" className="temporary-button">
                임시저장
              </button>
              <button type="button" className="cancel-button">
                취소
              </button>
              <button
                type="button"
                className="submit-button auto-active"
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
