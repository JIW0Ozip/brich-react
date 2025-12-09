// src/components/admin/category/AdminCategoryManage.jsx
import React, { useEffect, useState, useCallback } from "react";
import CategoryList from "./CategoryList.jsx";
import CategoryModal from "./CategoryModal.jsx";

function arraysEqual(a, b) {
  if (!a || !b) return false;
  if (a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

const AdminCategoryManage = ({ adminId }) => {
  const [categories, setCategories] = useState([]);
  const [parentIds, setParentIds] = useState([]);
  const [originalParentIds, setOriginalParentIds] = useState([]);
  const [isOrderChanged, setIsOrderChanged] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [targetCategory, setTargetCategory] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [selectOptions, setSelectOptions] = useState([]);
  const [selectedOptionId, setSelectedOptionId] = useState("");

  useEffect(() => {
    fetch("/admin/category-manage/list")
      .then((res) => {
        if (!res.ok) throw new Error("카테고리 목록 조회 실패");
        return res.json();
      })
      .then((data) => {
        setCategories(data || []);

        const parents = (data || [])
          .filter((c) => c.level === 1)
          .sort((a, b) => (a.srt ?? 9999) - (b.srt ?? 9999));

        const ids = parents.map((p) => p.cdId);
        setParentIds(ids);
        setOriginalParentIds(ids);
      })
      .catch((err) => {
        console.error(err);
        alert("카테고리 목록을 불러오는 중 오류가 발생했습니다.");
      });
  }, []);

  const getParentById = useCallback(
    (cdId) => categories.find((c) => c.cdId === cdId && c.level === 1),
    [categories]
  );

  const getChildrenOfParent = useCallback(
    (cdId) => categories.filter((c) => c.prntCdId === cdId),
    [categories]
  );

  const recalcOrderChanged = useCallback(
    (newIds) => {
      const changed = !arraysEqual(newIds, originalParentIds);
      setIsOrderChanged(changed);
    },
    [originalParentIds]
  );

  const handleMove = (cdId, direction) => {
    setParentIds((prev) => {
      const idx = prev.indexOf(cdId);
      if (idx === -1) return prev;

      const isUp = direction === "UP";
      const newIndex = isUp ? idx - 1 : idx + 1;

      if (newIndex < 0 || newIndex >= prev.length) {
        alert("더 이상 순서를 변경할 수 없습니다.");
        return prev;
      }

      const newArr = [...prev];
      const tmp = newArr[idx];
      newArr[idx] = newArr[newIndex];
      newArr[newIndex] = tmp;

      recalcOrderChanged(newArr);
      return newArr;
    });
  };

  const handleRevert = () => {
    if (!isOrderChanged) return;
    if (!window.confirm("카테고리를 기존 순서대로 되돌립니다.")) return;

    setParentIds(originalParentIds);
    setIsOrderChanged(false);
    alert("되돌리기 완료");
  };

  const handleSaveOrder = async () => {
    if (!isOrderChanged) {
      alert("변경사항이 없습니다.");
      return;
    }

    if (!window.confirm("카테고리 노출 순서를 변경하시겠습니까?")) {
      return;
    }

    try {
      const body = {
        adminId,
        orderedCdIdList: parentIds,
      };

      const res = await fetch("/admin/category-manage/change-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP status ${res.status}: ${text}`);
      }

      alert("카테고리 노출 순서 변경 사항을 저장하였습니다.");
      setIsOrderChanged(false);
      setOriginalParentIds(parentIds);
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert("error\n" + e.message + "\n콘솔에서 정보 확인 필요");
    }
  };

  const resetModalState = () => {
    setModalType(null);
    setTargetCategory(null);
    setNewCategoryName("");
    setSelectOptions([]);
    setSelectedOptionId("");
  };

  const closeModal = () => {
    setModalOpen(false);
    resetModalState();
  };

  const loadCategoryList = async (type, currentCdId) => {
    const url =
      type === "DIV"
        ? `/admin/category-manage/modal-list/children?parentCdId=${currentCdId}`
        : `/admin/category-manage/modal-list/parent?excludeCdId=${currentCdId}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("카테고리 목록 조회 실패");
      const list = await res.json();
      setSelectOptions(list || []);
    } catch (e) {
      console.error(e);
      setSelectOptions([]);
    }
  };

  const openAddModal = () => {
    resetModalState();
    setModalType("ADD");
    setModalOpen(true);
  };

  const openDivOrMergeModal = async (type, cdId) => {
    const parent = getParentById(cdId);
    if (!parent) {
      alert("카테고리 정보를 읽어올 수 없음.");
      return;
    }

    const visualIndex = parentIds.indexOf(cdId);
    const visualSrt = visualIndex >= 0 ? visualIndex + 1 : parent.srt;

    setTargetCategory({
      cdId: parent.cdId,
      cdNm: parent.cdNm,
      srt: visualSrt,
    });

    setModalType(type);
    setModalOpen(true);
    setSelectOptions([]);
    setSelectedOptionId("");

    await loadCategoryList(type, parent.cdId);
  };

  const handleAddCategory = async () => {
    const name = newCategoryName.trim();
    if (!name) {
      alert("추가할 카테고리 이름을 입력해 주세요.");
      return;
    }

    try {
      const body = { adminId, cdNm: name };

      await fetch("/admin/category-manage/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      alert(`${name} 카테고리 추가를 완료하였습니다.`);
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert("카테고리 추가 중 오류가 발생했습니다.");
    }
  };

  const handleDivCategory = async () => {
    if (!selectedOptionId) {
      alert("분할할 카테고리를 선택해 주세요.");
      return;
    }
    if (!targetCategory) return;

    const selected = selectOptions.find((o) => o.cdId === selectedOptionId);
    const selectedName = selected ? selected.cdNm : "";

    try {
      const body = { adminId, cdId: selectedOptionId };

      await fetch("/admin/category-manage/div", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      alert(
        `${targetCategory.cdNm}에서 ${selectedName} 분할을 완료하였습니다.`
      );
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert("카테고리 분할 중 오류가 발생했습니다.");
    }
  };

  const handleMergeCategory = async () => {
    if (!selectedOptionId) {
      alert("병합할 카테고리를 선택해 주세요.");
      return;
    }
    if (!targetCategory) return;

    const selected = selectOptions.find((o) => o.cdId === selectedOptionId);
    const selectedName = selected ? selected.cdNm : "";

    try {
      const body = {
        adminId,
        prntCdId: selectedOptionId,
        srt: targetCategory.srt,
        cdId: targetCategory.cdId,
      };

      await fetch("/admin/category-manage/merge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      alert(
        `${targetCategory.cdNm}을(를) ${selectedName}에 병합을 완료하였습니다.`
      );
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert("카테고리 병합 중 오류가 발생했습니다.");
    }
  };

  const handleModalConfirm = () => {
    switch (modalType) {
      case "ADD":
        return handleAddCategory();
      case "DIV":
        return handleDivCategory();
      case "MERGE":
        return handleMergeCategory();
      default:
        alert("모달/기능 타입 식별 불가");
    }
  };

  return (
    <div className="wrapper">
      <div className="title">카테고리 관리</div>

      <div className="container">
        <input type="hidden" id="adminId" value={adminId} />

        <div className="category-add">
          <button
            type="button"
            className="add-btn pointer-cursor"
            onClick={openAddModal}
          >
            + 카테고리 추가
          </button>
        </div>

        <CategoryList
          categories={categories}
          parentIds={parentIds}
          onMove={handleMove}
          onOpenDiv={(cdId) => openDivOrMergeModal("DIV", cdId)}
          onOpenMerge={(cdId) => openDivOrMergeModal("MERGE", cdId)}
        />

        <div className="btn-group">
          {isOrderChanged && (
            <>
              <button
                type="button"
                className="revert-btn"
                onClick={handleRevert}
              >
                되돌리기
              </button>
              <button
                type="button"
                className="save-btn active"
                onClick={handleSaveOrder}
              >
                순서 저장
              </button>
            </>
          )}
        </div>
      </div>

      <CategoryModal
        open={modalOpen}
        type={modalType}
        targetCategory={targetCategory}
        newCategoryName={newCategoryName}
        onChangeNewCategoryName={setNewCategoryName}
        selectOptions={selectOptions}
        selectedOptionId={selectedOptionId}
        onChangeSelectedOptionId={setSelectedOptionId}
        onClose={closeModal}
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default CategoryManage;
