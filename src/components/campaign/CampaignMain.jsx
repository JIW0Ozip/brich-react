import { useContext, useEffect, useRef, useState } from "react";
import { fetchGetCampaignMain } from "../../http/campaign/campaignFetch";
import "../../styles/campaign/campaignmain.css";
import CampaignList from "./CampaignList.jsx";
import { UserContext } from "../../contexts/UserContext.jsx";

export default function CampaignMain() {
  //로그인 토큰
  const { user } = useContext(UserContext);

  console.log("TopNavigation user:", user);
  const roles = user?.roles || [];
  console.log("User roles:", roles);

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
  }, [category, sortBy, searchKeyword, user]);

  //  pageNo가 바뀔 때마다 해당 페이지 데이터 가져오기
  useEffect(() => {
    const fetchPage = async () => {
      if (!hasMore) return;
      setIsLoading(true);
      try {
        const fetchResult = await fetchGetCampaignMain({
          category,
          sortBy,
          searchKeyword,
          pageNo,
          listSize: 8,
          loginId: user?.usrId,
        });

        const newList = fetchResult.responseCampaignList ?? [];

        if (pageNo === 0) {
          // 최초1회 카테고리, 리스트 넣어주기
          setCategoryList(fetchResult.categoryList);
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
  }, [category, sortBy, searchKeyword, pageNo, hasMore, user]);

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
    console.log(event.target.value);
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
          user={user}
        ></CampaignList>
        {/* <!-- 캠페인 리스트 --> */}

        {/* 스크롤 감지용 sentinel */}
        {hasMore && <div ref={loadMoreRef} style={{ height: 1 }} />}
      </div>
    </>
  );
}
