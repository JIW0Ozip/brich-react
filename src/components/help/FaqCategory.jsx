// FaqCategory.jsx
import { useNavigate } from "react-router-dom";

export default function FaqCategory({ codeList, currentCategory }) {
  const navigate = useNavigate();

  const handleCategoryClick = (cdId) => {
    // URL 쿼리스트링 변경 (페이지 리로드)
    if (cdId === "") {
      navigate("/help/faq");
    } else {
      navigate(`/help/faq?category=${cdId}`);
    }
  };

  return (
    <div className="faq-category">
      <div
        className={`category-item-c ${
          currentCategory === "" ? "current-url" : ""
        }`}
        onClick={() => handleCategoryClick("")}
      >
        전체
      </div>
      {codeList?.map((code) => (
        <div
          key={code.cdId}
          className={`category-item-c ${
            currentCategory === code.cdId ? "current-url" : ""
          }`}
          onClick={() => handleCategoryClick(code.cdId)}
        >
          {code.cdNm}
        </div>
      ))}
    </div>
  );
}
