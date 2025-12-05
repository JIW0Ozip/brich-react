import { Area } from "../../ui/Modal.jsx";

export default function CampaignWrite({ categoryList, personPrice }) {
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
            />

            <div className="campaign-sub-title require-after">카테고리</div>
            <div>
              {/* <c:forEach items="${common.categoryList}" var="category" begin="1">
              <input type="radio" name="ctgCd" value="${category.cdId}" />$
              {category.cdNm}
            </c:forEach> */}
            </div>

            <div className="area">
              <div>
                <span className="campaign-sub-title">지역</span>
                <button type="button">선택</button>
                <div>최대 3개</div>
              </div>
              <div className="area-list"></div>
              <div className="hidden-area-list"></div>
            </div>

            <div className="address">
              <span className="campaign-sub-title">주소</span>
              <input type="radio" name="address-check" id="address-check" />
              <label htmlFor="address-check">입력</label>
              <input
                type="radio"
                name="address-check"
                id="address-uncheck"
                checked
              />
              <label htmlFor="address-uncheck">입력 안함</label>
              <br />
              <input
                type="text"
                placeholder="도로명 주소"
                name="roadAddress"
                className="text-input"
                readOnly
                disabled="disabled"
              />
              <input
                type="text"
                placeholder="상세 주소"
                name="detailAddress"
                className="text-input"
                disabled="disabled"
              />
            </div>

            <div>
              <span className="campaign-sub-title">이미지</span>
              <input type="file" name="file" />
            </div>

            <div className="require-after">
              <span className="campaign-sub-title">모집 인원</span>
              <input
                type="number"
                name="rcrtPrsnn"
                className="require-input"
                data-person-price={personPrice}
              />
              <span>
                예상 인원 가격 : <span className="rcrtPrsnn-price">0</span>원
              </span>
            </div>

            <div className="campaign-sub-title require-after">설명</div>
            <textarea
              className="text-input write-input require-input "
              name="cmpnCn"
            ></textarea>
            <div className="require-after">
              <span className="campaign-sub-title">제공</span>
              <span>금액</span>
              <input type="number" name="offrPrc" className="require-input" />
              <span>원</span>
            </div>
            <textarea
              className="text-input write-input require-input"
              name="offrCn"
            ></textarea>
            <div className="campaign-sub-title require-after">미션</div>
            <textarea
              className="text-input write-input require-input"
              name="pstMssn"
            ></textarea>
            <div className="campaign-sub-title require-after">해시태그</div>
            <textarea
              className="text-input write-input require-input"
              name="hstg"
            ></textarea>
            <div className="campaign-sub-title require-after">안내사항</div>
            <textarea
              className="text-input write-input require-input"
              name="ntfcn"
            ></textarea>

            <div className="create-button-list grid-item">
              <button type="button" className="temporary-button">
                임시저장
              </button>
              <button type="button" className="cancel-button">
                취소
              </button>
              <button type="button" className="submit-button auto-active">
                신청
              </button>
            </div>
          </div>
        </div>
      </div>
      <Area cdId="test" cdNm="test" />
    </>
  );
}
