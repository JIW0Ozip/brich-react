import { useEffect, useState, useRef } from "react";
import { fetchGetCategoriesAndAreas } from "../../http/user/userFetch";

export default function CategoryCheckbox({ onCategoryChange }) {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // onCategoryChange를 ref에 저장
  const onCategoryChangeRef = useRef(onCategoryChange);

  // onCategoryChange가 변경되면 ref 업데이트
  useEffect(() => {
    onCategoryChangeRef.current = onCategoryChange;
  }, [onCategoryChange]);

  useEffect(() => {
    (async () => {
      const res = await fetchGetCategoriesAndAreas();
      console.log(res.categoryList);
      setCategoryList(res.categoryList);
    })();
  }, []);

  const handleCheckboxChange = (categoryId) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  // selectedCategories가 변경될 때마다 부모 컴포넌트로 전달
  useEffect(() => {
    if (onCategoryChangeRef.current) {
      onCategoryChangeRef.current(selectedCategories);
    }
  }, [selectedCategories]);

  return (
    <div className="input-flex">
      <label className="optional-label">카테고리</label>
      <div>
        {categoryList.slice(1).map((item) => (
          <>
            <input
              key={item.cdId}
              name="cdIdList"
              type="checkbox"
              value={item.cdId}
              checked={selectedCategories.includes(item.cdId)}
              onChange={() => handleCheckboxChange(item.cdId)}
            />
            {item.cdNm}
          </>
        ))}
      </div>
    </div>
  );
}
