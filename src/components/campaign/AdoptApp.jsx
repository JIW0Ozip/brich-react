import { useEffect, useState } from "react";
import AdoptList from "./AdoptList.jsx";
import { fetchGetAdopts } from "../../http/campaign/campaignFetch.js";
import StyledPaginator from "../common/StyledPaginator.jsx";
import paginatorStyle from "../common/Paginator.module.css";

export default function AdoptApp() {
  const [adoptList, setAdoptList] = useState();
  const [sortCol, setSortCol] = useState();
  const [order, setOrder] = useState();
  const [pageNo, setPageNo] = useState();
  const [isPostResponse, setIsPostResponse] = useState(false);

  const onClickSortHandler = ({ col, ord }) => {
    setSortCol(col);
    setOrder(ord);
  };

  const onClickMovePageHandler = (pageNo) => {
    setPageNo(pageNo);
  };

  const onPostResponse = () => {
    setIsPostResponse(true);
  };

  useEffect(() => {
    if (isPostResponse) {
      setIsPostResponse(false);
    }
  }, [isPostResponse]);

  useEffect(() => {
    const getFetch = async () => {
      const fetchResult = await fetchGetAdopts({
        cmpnId: "CMPN-20251109-000213",
        sortCol,
        order,
        pageNo,
      });
      setAdoptList(fetchResult);
    };
    getFetch();
  }, [sortCol, order, pageNo, isPostResponse]);

  return (
    <div className="campaign-wrapper">
      <div className="campaign-list-wrapper">
        <AdoptList>
          <AdoptList.header
            cmpnEndDt={adoptList?.body.campaignInfo.cmpnEndDt}
            onSort={onClickSortHandler}
          />
          {adoptList?.body.adoptList.map((adopt) => (
            <AdoptList.item
              key={adopt.cmpnPstAdptId}
              cmpnPstAdptId={adopt.cmpnPstAdptId}
              usrId={adopt.userInfo.usrId}
              logId={adopt.userInfo.logId}
              blgAddrs={adopt.userInfo.blgAddrs}
              pstSttsCd={adopt.pstSttsCd}
              postCdNm={adopt.postCdNm}
              pstDdln={adopt.pstDdln}
              chtRmId={adopt.chtRmId}
              pstUrl={adopt.pstUrl}
              denyCount={adopt.denyCount}
              title={adoptList?.body.campaignInfo.cmpnTitle}
              cnfmDt={adoptList?.body.campaignInfo.cnfmDt}
              cmpnCdNm={adoptList?.body.cmpnCdNm}
              onResponse={onPostResponse}
              cmpnId={adoptList?.body.campaignInfo.cmpnId}
            />
          ))}
        </AdoptList>

        <div className={paginatorStyle.paginatorWrapper}>
          <StyledPaginator
            havePrevPageGroup={adoptList?.paginator.havePrevPageGroup}
            prevGroupStartPageNo={adoptList?.paginator.prevGroupStartPageNo}
            groupStartPageNo={adoptList?.paginator.groupStartPageNo}
            groupEndPageNo={adoptList?.paginator.groupEndPageNo}
            pageNo={adoptList?.paginator.pageNo}
            haveNextPageGroup={adoptList?.paginator.haveNextPageGroup}
            nextGroupStartPageNo={adoptList?.paginator.nextGroupStartPageNo}
            pageCount={adoptList?.paginator.pageCount}
            onMove={onClickMovePageHandler}
          />
        </div>
      </div>
    </div>
  );
}
