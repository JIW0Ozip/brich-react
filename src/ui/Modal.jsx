import { createPortal } from "react-dom";
import CampaignBlock from "../components/campaign/CampaignBlock";
import checkModalStyle from "./CheckModal.module.css";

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

export function ViewPost({ title, cnfmDt, cmpnCdNm }) {
  const post = (
    <div class="modal">
      <div class="modal-post">
        <CampaignBlock title={title} cnfmDt={cnfmDt} cmpnCdNm={cmpnCdNm} />

        <div>포스팅 보기</div>
        <div class="post-url">포스팅 URL : </div>
        <div class="button-list"></div>

        <div class="deny-history-show">
          <span>반려기록 보기</span>
          <img src="/img/arrow-bottom.png" />
        </div>
        <div class="deny-history"></div>

        <div class="deny-container">
          <textarea
            name="reason"
            id="reason"
            class="text-input require-input require-empty"
            placeholder="반려 사유를 입력하세요."
          ></textarea>
          <div class="add-file-flex">
            <input id="add-file" type="file" name="file" multiple />
            <div id="file-list"></div>
          </div>
          <div class="pst-ddln">
            <span>포스팅 제출일</span>
            <input type="date" name="pstDdln" />
          </div>
          <div class="modal-button-list">
            <button type="button" class="modal-close">
              닫기
            </button>
            <button type="button" class="modal-submit deny-submit auto-active">
              제출
            </button>
          </div>
        </div>
        <button type="button" class="modal-close close-mark">
          X
        </button>
      </div>
    </div>
  );

  return <>{createPortal(post, document.querySelector("#modals"))}</>;
}

// 임시
export function CheckModal({ title, content }) {
  const checkModal = (
    <div className={checkModalStyle["check-modal-overlay"]}>
      <div className={checkModalStyle["check-modal-area"]}>
        {/* 메인 텍스트 */}
        <div className={checkModalStyle["check-modal-title-area"]}>
          <span className={checkModalStyle["check-modal-title"]}>{title}</span>
        </div>
        {/* 서브 텍스트 */}
        <div className={checkModalStyle["check-modal-content-area"]}>
          <span className={checkModalStyle["check-modal-content"]}>
            {content}
          </span>
        </div>
        <div className={checkModalStyle["check-modal-button-area"]}>
          <button
            type="button"
            className={`${checkModalStyle["check-modal-button"]} ${checkModalStyle["check-modal-cancel-button"]}`}
          >
            취소
          </button>
          <button
            type="button"
            className={`${checkModalStyle["check-modal-button"]} ${checkModalStyle["check-modal-done-button"]}`}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );

  return <>{createPortal(checkModal, document.querySelector("#modals"))}</>;
}
