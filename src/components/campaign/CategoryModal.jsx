// src/components/admin/category/CategoryModal.jsx
import React from "react";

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

  return (
    <div
      id="categoryModal"
      className="modal"
      onClick={(e) => {
        if (e.target.id === "categoryModal") {
          onClose();
        }
      }}
    >
      <div id="modalContentWrapper" onClick={(e) => e.stopPropagation()}>
        <div id="titleArea">
          <h3 id="title">{renderTitle()}</h3>
        </div>

        {/* ADD */}
        {type === "ADD" && (
          <div id="addCategoryArea">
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
          <div id="divCategoryArea">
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
          <div id="mergeCategoryArea">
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

        <div id="buttonArea" className="modal">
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
