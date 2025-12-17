import { useEffect, useRef, useState } from "react";
import AdminCampaignList from "./AdminCampaignList";
import { fetchGetCampaignList } from "../../../http/admin/campaign/adminCampaignFetch";

export default function AdminCampaignMain() {
  console.log("AdminCampaignMain 렌더링 완료");

  // 카테고리, 캠페인 List
  const [categoryList, setCategoryList] = useState([]);
  const [campaignList, setCampaignList] = useState([]);

  //검색 state
  const [category, setcategory] = useState("전체");
  const [sortBy, setSortBy] = useState("latest");
  const [searchKeyword, setSearchKeyword] = useState();

  // 무한스크롤
  const [pageNo, setPageNo] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMoreRef = useRef(null);

  //  category/sort/search 바뀌면 리스트, 페이지 초기화
  useEffect(() => {
    setCampaignList([]);
    setPageNo(0);
    setHasMore(true);
  }, [category, sortBy, searchKeyword]);

  //  pageNo가 바뀔 때마다 해당 페이지 데이터 가져오기
  useEffect(() => {
    const fetchPage = async () => {
      if (!hasMore) return;
      setIsLoading(true);
      try {
        const fetchResult = await fetchGetCampaignList({
          category,
          sortBy,
          searchKeyword,
          pageNo,
          listSize: 8,
        });

        const newList = fetchResult.responseAdminCampaignList ?? [];

        if (pageNo === 0) {
          // 최초 1회 카테고리, 리스트 넣어주기
          setCategoryList(fetchResult.categoryList);
          setCampaignList(newList);

          // (추가)
          const allCategory = fetchResult.categoryList.find(
            (item) => item.cdNm === "전체"
          );
          if (allCategory) {
            setcategory(allCategory.cdNm);
          }
        } else {
          setCampaignList((prev) => [...prev, ...newList]);
        }

        if (newList.length === 0) {
          setHasMore(false);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPage();
  }, [category, sortBy, searchKeyword, pageNo, hasMore]);

  //  무한 스크롤: sentinel div가 보이면 pageNo++
  useEffect(() => {
    if (!hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      (elements) => {
        const element = elements[0];
        if (element.isIntersecting && !isLoading && hasMore) {
          setPageNo((prev) => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  // 검색 Keyword 변경
  const onChangeSearchKeyword = (event) => {
    setSearchKeyword(event.target.value);
    // console.log(event.target.value);
  };
  // 정렬방식 변경
  const onChangeSortBy = (event) => {
    setSortBy(event.target.value);
  };
  const onSubmit = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  return (
    <>
      <div className="main flex-column side-padding">
        <div className="px36blue campaign-title-area height-center">캠페인</div>
        <form className="search-section">
          <div className="category-area flex-row text-align">
            {categoryList.map((item) => {
              const displayCdNm = item.cdNm === "카테고리" ? "전체" : item.cdNm;
              return (
                <label key={item.cdId} className="category-radio ">
                  <input
                    type="radio"
                    name="category"
                    value={displayCdNm}
                    // {item.cdNm === "카테고리" ? "전체" : item.cdNm}
                    checked={category === displayCdNm}
                    onChange={() => setcategory(displayCdNm)}
                  />
                  <span className="text-align height-center campaign-hover-blue">
                    <div></div>
                    <div>{displayCdNm}</div>
                    {/* {item.cdNm === "카테고리" ? "전체" : item.cdNm} */}
                    <div
                      className={`category-selected-box category-selected-box-${displayCdNm} ${
                        category === displayCdNm ? "" : "visibility-hidden"
                      }`}
                      data-category-menu={displayCdNm}
                    ></div>
                  </span>
                </label>
              );
            })}
          </div>

          <div className="search-area flex-row">
            <input
              className="search-input"
              type="text"
              name="searchKeyword"
              placeholder="Search"
              onChange={onChangeSearchKeyword}
              onSubmit={onSubmit}
            />
            <select
              className="sortBy"
              name="sortBy"
              value={sortBy}
              onChange={onChangeSortBy}
            >
              <option value="latest">최신순</option>
              <option value="under-review">검토중</option>
              <option value="cnfm">승인</option>
              <option value="rtrn">반려</option>
              <option value="start-waiting">시작 대기</option>
              <option value="recruiting">모집 중</option>
              <option value="choice">선정 중</option>
              <option value="start">진행 중</option>
              <option value="end">종료</option>
            </select>
          </div>
        </form>
        {/* <!-- 캠페인 리스트 --> */}
        <AdminCampaignList campaignList={campaignList}></AdminCampaignList>
        {/* <!-- 캠페인 리스트 --> */}

        {/* 스크롤 감지용 sentinel */}
        {hasMore && <div ref={loadMoreRef} style={{ height: 1 }} />}
      </div>
    </>
  );
}
