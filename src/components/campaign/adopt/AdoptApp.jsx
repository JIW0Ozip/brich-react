import { useContext, useEffect, useRef, useState } from "react";
import {
  fetchGetAdopts,
  fetchGetPostDenyHistories,
} from "../../../http/campaign/campaignFetch.js";
import StyledPaginator from "../../common/StyledPaginator.jsx";
import paginatorStyle from "../../common/Paginator.module.css";
import { ViewPost } from "../../../ui/Modal.jsx";
import AdoptList from "./AdoptList.jsx";
import CampaignTab from "../CampaignTab.jsx";
import { useLocation } from "react-router-dom";
import { UserContext } from "../../../contexts/UserContext.jsx";

export default function AdoptApp() {
  const [adoptList, setAdoptList] = useState();
  const [sortCol, setSortCol] = useState();
  const [order, setOrder] = useState();
  const [pageNo, setPageNo] = useState();
  const [isPostResponse, setIsPostResponse] = useState(false);

  const location = useLocation();
  const cmpnInfo = location.state.cmpnInfo;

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

  const modalRef = useRef();

  const [denyHist, setDenyHist] = useState();

  const onShowModalHandler = async ({
    cmpnPstAdptId,
    pstUrl,
    denyCount,
    pstSttsCd,
  }) => {
    modalRef.current.open({
      cmpnPstAdptId,
      pstUrl,
      denyCount,
      pstSttsCd,
    });
    try {
      const fetchResult = await fetchGetPostDenyHistories({ cmpnPstAdptId });
      setDenyHist(fetchResult);
    } catch (e) {
      if (e.message.startsWith("{")) {
        const errors = JSON.parse(e.message).error;
        console.log(errors.message);
      } else {
        console.log(e);
      }
    }
  };

  const onCloseModalHandler = () => {
    modalRef.current.close();
  };

  useEffect(() => {
    if (isPostResponse) {
      setIsPostResponse(false);
    }
  }, [isPostResponse]);

  useEffect(() => {
    (async () => {
      try {
        const fetchResult = await fetchGetAdopts({
          cmpnId: cmpnInfo.cmpnId,
          sortCol,
          order,
          pageNo,
        });
        setAdoptList(fetchResult);
      } catch (e) {
        if (e.message.startsWith("{")) {
          const errors = JSON.parse(e.message).error;
          console.log(errors.message);
        } else {
          console.log(e);
        }
      }
    })();
  }, [sortCol, order, pageNo, isPostResponse]);

  const { user } = useContext(UserContext);

  if (
    user === undefined ||
    (user !== undefined && !user?.roles.includes("ROLE_ADV"))
  ) {
    return <div>잘못된 접근입니다.</div>;
  }

  return (
    <>
      <div className="campaign-wrapper">
        {cmpnInfo.usrId === user.usrId && (
          <CampaignTab campaignInfo={cmpnInfo} />
        )}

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
                onShow={onShowModalHandler}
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
      <ViewPost
        modalRef={modalRef}
        title={adoptList?.body.campaignInfo.cmpnTitle}
        cnfmDt={adoptList?.body.campaignInfo.cnfmDt}
        cmpnCdNm={adoptList?.body.cmpnCdNm}
        onClose={onCloseModalHandler}
        denyHist={denyHist}
        onResponse={onPostResponse}
        cmpnId={adoptList?.body.campaignInfo.cmpnId}
        cmpnFlGrpId={cmpnInfo.attchGrpId}
        cmpnFlId={cmpnInfo.fileVoList}
      />
    </>
  );
}
