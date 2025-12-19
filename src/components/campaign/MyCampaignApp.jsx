import CampaignBlock from "./CampaignBlock.jsx";
import {
  fetchGetCampaignDenyHistory,
  fetchGetMyCampaigns,
} from "../../http/campaign/campaignFetch.js";
import { useContext, useEffect, useRef, useState } from "react";
import StyledPaginator from "../common/StyledPaginator.jsx";
import paginatorStyle from "../common/Paginator.module.css";
import { Link, useLocation } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext.jsx";
import CampaignTab from "./CampaignTab.jsx";

export default function MyCamapignApp({ isDeny = false }) {
  const keywordRef = useRef();

  const [campaign, setCampaign] = useState(undefined);
  const [keyword, setKeyword] = useState("");
  const [filter, setFilter] = useState();
  const [pageNo, setPageNo] = useState(0);

  const location = useLocation();
  let cmpnInfo = undefined;
  let cmpnId = undefined;
  if (isDeny) {
    cmpnInfo = location.state.cmpnInfo;
    cmpnId = cmpnInfo.cmpnId;
  }

  const onClickSearchHandler = () => {
    setKeyword(keywordRef.current.value);
    setPageNo(0);
  };

  const onClickFilterHandler = (event) => {
    setFilter(event.target.value);
    setPageNo(0);
  };

  const onClickMovePageHandler = (pageNo) => {
    setPageNo(pageNo);
  };

  const onSearchEnter = (event) => {
    if (event.key === "Enter") {
      setKeyword(keywordRef.current.value);
      setPageNo(0);
    }
  };

  const { user } = useContext(UserContext);

  useEffect(() => {
    if (isDeny === true) {
      (async () => {
        try {
          const fetchResult = await fetchGetCampaignDenyHistory(cmpnId);
          setCampaign(fetchResult);
          console.log(fetchResult);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors);
          } else {
            console.log(e);
          }
        }
      })();
    } else {
      (async () => {
        try {
          const fetchResult = await fetchGetMyCampaigns({
            usrId: user?.usrId,
            pageNo,
            searchKeyword: keyword,
            filter,
          });
          setCampaign(fetchResult);
        } catch (e) {
          if (e.message.startsWith("{")) {
            const errors = JSON.parse(e.message).error;
            console.log(errors.message);
          } else {
            console.log(e);
          }
        }
      })();
    }
  }, [pageNo, keyword, filter, user, isDeny]);

  if (
    user === undefined ||
    (user !== undefined && !user?.roles.includes("ROLE_ADV"))
  ) {
    return <div>잘못된 접근입니다.</div>;
  }

  return (
    <div className="campaign-wrapper">
      {cmpnInfo !== undefined && cmpnInfo.usrId === user?.usrId && (
        <CampaignTab campaignInfo={cmpnInfo} />
      )}
      <div className="campaign-content-wrapper">
        {isDeny && <div className="campaign-title">반려 기록</div>}
        {!isDeny && (
          <>
            <div className="campaign-title">내 캠페인</div>
            <div className="search-container">
              <div className="id-search">
                <input
                  type="text"
                  placeholder="검색어를 입력하세요."
                  ref={keywordRef}
                  onKeyDown={onSearchEnter}
                />
                <img src="/img/Search.png" onClick={onClickSearchHandler} />
              </div>
              <div>
                <select
                  name="filter"
                  id="campaign-filter"
                  className="button_50_30"
                  onChange={onClickFilterHandler}
                >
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
          </>
        )}

        <CampaignList campaign={campaign} onMove={onClickMovePageHandler} />

        {!isDeny && (
          <Link id="create-campaign" to="/campaign/write">
            <div>+</div>
          </Link>
        )}
      </div>
    </div>
  );
}

function CampaignList({ campaign, onMove }) {
  return (
    <>
      <div className="campaign-list-content">
        {campaign?.body.responseCampaignList.map((camp) => (
          <CampaignBlock
            key={camp.cmpnId}
            title={camp.cmpnTitle}
            cnfmDt={camp.cnfmDt}
            rcrtEndDt={camp.rcrtEndDt}
            rcrtStrtDt={camp.rcrtStrtDt}
            cmpnEndDt={camp.cmpnEndDt}
            cmpnCdNm={camp.sttsCdNm}
            cmpnCdId={camp.sttsCd}
            cmpnId={camp.cmpnId}
            cmpnFlGrpId={camp.attchGrpId}
            cmpnFlId={camp.fileVoList}
          />
        ))}
      </div>

      {campaign?.paginator !== null && (
        <div className={paginatorStyle.paginatorWrapper}>
          <StyledPaginator
            havePrevPageGroup={campaign?.paginator.havePrevPageGroup}
            prevGroupStartPageNo={campaign?.paginator.prevGroupStartPageNo}
            groupStartPageNo={campaign?.paginator.groupStartPageNo}
            groupEndPageNo={campaign?.paginator.groupEndPageNo}
            pageNo={campaign?.paginator.pageNo}
            haveNextPageGroup={campaign?.paginator.haveNextPageGroup}
            nextGroupStartPageNo={campaign?.paginator.nextGroupStartPageNo}
            pageCount={campaign?.paginator.pageCount}
            onMove={onMove}
          />
        </div>
      )}
    </>
  );
}
