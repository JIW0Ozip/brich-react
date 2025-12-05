import CampaignBlock from "./CampaignBlock.jsx";
import { fetchGetMyCampaigns } from "../../http/campaign/campaignFetch.js";
import { useEffect, useRef, useState } from "react";
import Pagenator from "../common/Paginator.jsx";

export default function MyCamapignApp() {
  const [campaign, setCampaign] = useState();
  const keywordRef = useRef();

  function setCampaignList(campaignList) {
    setCampaign(campaignList);
  }

  const onClickSearchHandler = async () => {
    const campaign = await fetchGetMyCampaigns({
      usrId: "USR-20240413-000007",
      searchKeyword: keywordRef.current.value,
    });
    setCampaign(campaign);
  };

  return (
    <div className="campaign-wrapper">
      <div className="campaign-content-wrapper">
        <div className="campaign-title">내 캠페인</div>
        <div className="search-container">
          <div className="id-search">
            <input
              type="text"
              placeholder="검색어를 입력하세요."
              ref={keywordRef}
            />
            <img src="/img/Search.png" onClick={onClickSearchHandler} />
          </div>
          <div>
            <select name="filter" id="campaign-filter" className="button_50_30">
              <option value="">전체 보기</option>
              <option value="2001">검토중</option>
              <option value="2002">승인됨</option>
              <option value="2003">반려</option>
              <option value="2004">시작 대기</option>
              <option value="2005">모집중</option>
              <option value="2006">선정중</option>
              <option value="2007">진행중</option>
              <option value="2008">임시 저장</option>
              <option value="2009">종료</option>
            </select>
          </div>
        </div>
        <CampaignList campaign={campaign} setCampaignList={setCampaignList} />
      </div>
    </div>
  );
}

function CampaignList({ campaign, setCampaignList }) {
  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetMyCampaigns({
        usrId: "USR-20240413-000007",
      });
      setCampaignList(fetchResult);
    })();
  }, []);

  const onClickMovePageHandler = async (pageNo) => {
    const fetchResult = await fetchGetMyCampaigns({
      usrId: "USR-20240413-000007",
      pageNo,
    });
    setCampaignList(fetchResult);
  };

  // console.log(campaign);

  return (
    <>
      <div className="campaign-list-content">
        {campaign?.body.responseCampaignList.map((camp) => (
          <CampaignBlock
            key={camp.cmpnId}
            title={camp.cmpnTitle}
            cnfmDt={camp.cnfmDt}
            cmpnCdNm={camp.sttsCdNm}
          />
        ))}
      </div>

      <Pagenator
        havePrevPageGroup={campaign?.paginator.havePrevPageGroup}
        prevGroupStartPageNo={campaign?.paginator.prevGroupStartPageNo}
        groupStartPageNo={campaign?.paginator.groupStartPageNo}
        groupEndPageNo={campaign?.paginator.groupEndPageNo}
        pageNo={campaign?.paginator.pageNo}
        haveNextPageGroup={campaign?.paginator.haveNextPageGroup}
        nextGroupStartPageNo={campaign?.paginator.nextGroupStartPageNo}
        pageCount={campaign?.paginator.pageCount}
        onMove={onClickMovePageHandler}
      />
    </>
  );
}
