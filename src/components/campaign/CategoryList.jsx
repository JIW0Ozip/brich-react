import React, { useMemo } from "react";

const CategoryList = ({
  categories,
  parentIds,
  onMove,
  onOpenDiv,
  onOpenMerge,
}) => {
  const parentsMap = useMemo(
    () =>
      categories
        .filter((c) => c.level === 1)
        .reduce((acc, cur) => {
          acc[cur.cdId] = cur;
          return acc;
        }, {}),
    [categories]
  );

  const childrenMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      if (c.prntCdId) {
        if (!map[c.prntCdId]) map[c.prntCdId] = [];
        map[c.prntCdId].push(c);
      }
    });
    return map;
  }, [categories]);

  return (
    <div className="category-append-area">
      {parentIds.map((parentId, index) => {
        const parent = parentsMap[parentId];
        if (!parent) return null;

        const children = childrenMap[parent.cdId] || [];

        return (
          <div className="category-item" key={parent.cdId}>
            <div className="category-up-down">
              <div className="up-btn" onClick={() => onMove(parent.cdId, "UP")}>
                ▲
              </div>
              <div
                className="down-btn"
                onClick={() => onMove(parent.cdId, "DOWN")}
              >
                ▼
              </div>
            </div>

            <div className="category-info">
              <input
                type="hidden"
                data-parent-cd-id={parent.cdId}
                value={parent.cdId}
              />
              <span className="category-parent">{parent.cdNm}</span>

              {children.map((child) => (
                <span key={child.cdId} className="category-child">
                  {" "}
                  | {child.cdNm}
                </span>
              ))}

              {parent.useYn === "Y" && parent.srt !== 999 && (
                <div className="category-btn-group">
                  <button
                    type="button"
                    className="div-btn pointer-cursor"
                    onClick={() => onOpenDiv(parent.cdId)}
                  >
                    분할
                  </button>
                  <button
                    type="button"
                    className="merge-btn pointer-cursor"
                    onClick={() => onOpenMerge(parent.cdId)}
                  >
                    병합
                  </button>
                </div>
              )}

              <div className="category-srt">
                <span>순위: {index + 1}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryList;
