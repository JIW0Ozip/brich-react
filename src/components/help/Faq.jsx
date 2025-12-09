// Faq.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FaqCategory from "./FaqCategory.jsx";
import HelpTab from "./HelpTab";
import { fetchGetFaq } from "../../http/faq/faqFetch";

export default function Faq() {
  const [faqData, setFaqData] = useState(null);
  const [filteredFaqList, setFilteredFaqList] = useState([]);
  const [openFaqId, setOpenFaqId] = useState(null);
  const [searchParams] = useSearchParams();
  const categoryCode = searchParams.get("category") || "";

  useEffect(() => {
    fetchGetFaq()
      .then((res) => {
        console.log("API 응답:", res);
        setFaqData(res);

        // URL 쿼리스트링에 따라 필터링
        if (categoryCode === "") {
          setFilteredFaqList(res.faqList || []);
        } else {
          const filtered = (res.faqList || []).filter(
            (faq) => faq.ctgCd === categoryCode
          );
          setFilteredFaqList(filtered);
        }
      })
      .catch((err) => {
        console.error("FAQ 조회 오류", err);
      });
  }, [categoryCode]);

  const handleFaqClick = (faqId) => {
    console.log("클릭됨!");
    // 한 번에 하나만 열리게
    setOpenFaqId(openFaqId === faqId ? null : faqId);
  };

  if (!faqData) {
    return <div>로딩 중...</div>;
  }

  return (
    <>
      <HelpTab />
      <FaqCategory
        codeList={faqData.codeList || []}
        currentCategory={categoryCode}
      />
      <div className="faq-content-wrapper">
        {filteredFaqList.length > 0 ? (
          filteredFaqList.map((faq) => {
            const isActive = openFaqId === faq.faqId;

            return (
              <div
                key={faq.faqId}
                className={`faq-item ${isActive ? "active" : ""}`}
              >
                <div
                  className="faq-title"
                  onClick={() => handleFaqClick(faq.faqId)}
                >
                  <span>{faq.faqTitle}</span>
                  <span className="faq-arrow">{isActive ? "▲" : "▼"}</span>
                </div>
                <div
                  className="faq-cn"
                  style={{
                    display: isActive ? "block" : "none",
                  }}
                >
                  {faq.faqCn}
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>
            해당 카테고리에 FAQ가 없습니다.
          </div>
        )}
      </div>
    </>
  );
}
