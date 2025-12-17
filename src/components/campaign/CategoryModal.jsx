import React from "react";
import "@/styles/campaign/campaign_category_modal.css";

const CategoryModal = ({
  open,
  type, // "ADD" | "DIV" | "MERGE"
  targetCategory,
  newCategoryName,
  onChangeNewCategoryName,
  selectOptions,
  selectedOptionId,
  onChangeSelectedOptionId,
  onClose,
  onConfirm,
}) => {
  if (!open) return null;

  const renderTitle = () => {
    switch (type) {
      case "ADD":
        return "카테고리 추가";
      case "DIV":
        return "카테고리 분할";
      case "MERGE":
        return "카테고리 병합";
      default:
        return "모달";
    }
  };

  const titleClass =
    type === "ADD"
      ? "title-add"
      : type === "DIV"
      ? "title-split"
      : type === "MERGE"
      ? "title-merge"
      : "";

  return (
    <div
      id="categoryModal"
      className="category-modal-overlay"
      onClick={(e) => {
        if (e.target.id === "categoryModal") onClose();
      }}
    >
      <div
        id="modalContentWrapper"
        className="category-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div id="titleArea" className="category-modal-header">
          <h3 id="modalTitle" className={`category-modal-title ${titleClass}`}>
            {renderTitle()}
          </h3>
        </div>

        {/* ADD */}
        {type === "ADD" && (
          <div id="addCategoryArea" className="category-modal-body">
            <span>카테고리 </span>
            <input
              type="text"
              id="newCategoryName"
              required
              placeholder="추가할 카테고리 이름 입력"
              value={newCategoryName}
              onChange={(e) => onChangeNewCategoryName(e.target.value)}
            />
            <span>을(를) 추가하시겠습니까?</span>
          </div>
        )}

        {/* DIV */}
        {type === "DIV" && targetCategory && (
          <div id="divCategoryArea" className="category-modal-body">
            <span className="targetCategoryName">{targetCategory.cdNm}</span>
            <span>에서 </span>
            <select
              name="divActiveCategoryList"
              value={selectedOptionId}
              onChange={(e) => onChangeSelectedOptionId(e.target.value)}
            >
              <option value="" disabled>
                하위 카테고리 선택
              </option>
              {selectOptions.length > 0 ? (
                selectOptions.map((c) => (
                  <option key={c.cdId} value={c.cdId} name="categoryOption">
                    {c.cdNm}
                  </option>
                ))
              ) : (
                <option value="" disabled>
                  사용 가능 카테고리 없음
                </option>
              )}
            </select>
            <span>을(를) 분할하여 노출시키시겠습니까?</span>
          </div>
        )}

        {/* MERGE */}
        {type === "MERGE" && targetCategory && (
          <div id="mergeCategoryArea" className="category-modal-body">
            <span className="targetCategoryName">{targetCategory.cdNm}</span>
            <span>을(를) </span>
            <select
              name="mergeActiveCategoryList"
              value={selectedOptionId}
              onChange={(e) => onChangeSelectedOptionId(e.target.value)}
            >
              <option value="" disabled>
                상위 카테고리 선택
              </option>
              {selectOptions.length > 0 ? (
                selectOptions.map((c) => (
                  <option key={c.cdId} value={c.cdId} name="categoryOption">
                    {c.cdNm}
                  </option>
                ))
              ) : (
                <option value="" disabled>
                  사용 가능 카테고리 없음
                </option>
              )}
            </select>
            <span> 하위로 병합하시겠습니까?</span>
          </div>
        )}

        <div id="buttonArea" className="category-modal-footer">
          <button type="button" className="modal-close-btn" onClick={onClose}>
            닫기
          </button>
          <button type="button" className="modal-save-btn" onClick={onConfirm}>
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
