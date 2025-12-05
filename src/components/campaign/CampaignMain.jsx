import { useEffect, useRef, useState } from "react";
import { fetchGetCampaignMain } from "../../http/campaign/campaignFetch";
import "../../styles/campaign/campaignmain.css";
import CampaignList from "./CampaignList.jsx";

export default function CampaignMain() {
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
    console.log(category);
  }, [category, sortBy, searchKeyword]);

  //  pageNo가 바뀔 때마다 해당 페이지 데이터 가져오기
  useEffect(() => {
    const fetchPage = async () => {
      if (!hasMore) return;
      setIsLoading(true);
      try {
        const result = await fetchGetCampaignMain({
          category,
          sortBy,
          searchKeyword,
          pageNo,
          listSize: 16,
        });

        const newList = result.responseCampaignList ?? [];

        if (pageNo === 0) {
          setCampaignList(newList);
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
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !isLoading && hasMore) {
          setPageNo((prev) => prev + 1);
        }
      },
      { threshold: 1 } // 거의 완전히 보일 때
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  // 캠페인 list fetch
  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetCampaignMain({
        category,
        sortBy,
        searchKeyword,
      });
      setCategoryList(fetchResult.categoryList);
      setCampaignList(fetchResult.responseCampaignList);
      console.log("fetch 진행됨");
    })();
  }, [category, sortBy, searchKeyword]);

  // 검색 Keyword 변경
  const onChangeSearchKeyword = (event) => {
    setSearchKeyword(event.target.value);
    console.log(event.target.value);
  };
  // 정렬방식 변경
  const onChangeSortBy = (event) => {
    setSortBy(event.target.value);
  };

  return (
    <>
      <div class="main flex-column side-padding">
        <div class="px36blue campaign-title-area height-center">캠페인</div>
        <form class="search-section">
          <div class="category-area flex-row text-align">
            {categoryList.map((item) => (
              <label className="category-radio ">
                <input
                  type="radio"
                  name="category"
                  value={item.cdNm}
                  checked={category === item.cdId}
                  onChange={() => setcategory(item.cdNm)}
                />
                <span className="text-align height-center campaign-hover-blue">
                  <div></div>
                  <div>{item.cdNm}</div>
                  <div
                    className={`category-selected-box category-selected-box-${
                      item.cdNm
                    } ${category === item.cdNm ? "" : "visibility-hidden"}`}
                    data-category-menu={item.cdNm}
                  ></div>
                </span>
              </label>
            ))}
          </div>

          <div class="search-area flex-row">
            <input
              class="search-input"
              type="text"
              name="searchKeyword"
              placeholder="Search"
              onChange={onChangeSearchKeyword}
            />
            <select
              class="sortBy"
              name="sortBy"
              value={sortBy}
              onChange={onChangeSortBy}
            >
              <option value="latest">최신순</option>
              <option value="deadline">마감임박순</option>
              <option value="popular">인기순</option>
            </select>
          </div>
        </form>
        {/* <!-- 캠페인 리스트 --> */}
        <CampaignList
          campaignList={campaignList}
          pageNo={pageNo}
          setPageNo={setPageNo}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          hasMore={hasMore}
          setHasMore={setHasMore}
        ></CampaignList>
        {/* <!-- 캠페인 리스트 --> */}

        {/* 스크롤 감지용 sentinel */}
        {hasMore && <div ref={loadMoreRef} style={{ height: 1 }} />}
      </div>
    </>
  );
}
