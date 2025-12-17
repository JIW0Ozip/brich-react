import { useContext, useEffect, useState } from "react";
import ApplicantList from "./ApplicantList.jsx";
import {
  fetchGetApplicants,
  fetchPutAdopt,
} from "../../../http/campaign/campaignFetch.js";
import StyledPaginator from "../../common/StyledPaginator.jsx";
import paginatorStyle from "../../common/Paginator.module.css";
import CampaignTab from "../CampaignTab.jsx";
import { useLocation } from "react-router-dom";
import { UserContext } from "../../../contexts/UserContext.jsx";

export default function ApplicantApp() {
  const [applicant, setApplicant] = useState();
  const [sortCol, setSortCol] = useState();
  const [order, setOrder] = useState();
  const [pageNo, setPageNo] = useState();
  const [keyword, setKeyword] = useState();
  const [isChangeAdopt, setIsChangeAdopt] = useState(false);

  const location = useLocation();
  const cmpnInfo = location.state.cmpnInfo;

  useEffect(() => {
    if (isChangeAdopt === true) {
      setIsChangeAdopt(false);
    }
  }, [isChangeAdopt]);

  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetApplicants({
        cmpnId: cmpnInfo.cmpnId,
        sortCol,
        order,
        pageNo,
        keyword,
      });
      setApplicant(fetchResult);
    })();
  }, [sortCol, order, pageNo, keyword, isChangeAdopt]);

  const { user } = useContext(UserContext);

  if (
    user === undefined ||
    (user !== undefined && !user?.roles.includes("ROLE_ADV"))
  ) {
    return <div>잘못된 접근입니다.</div>;
  }

  const onClickSortHandler = ({ col, ord }) => {
    setSortCol(col);
    setOrder(ord);
  };

  const onClickMovePageHandler = (pageNo) => {
    setPageNo(pageNo);
  };

  const onClickSearchHandler = (keyword) => {
    setKeyword(keyword.current.value);
    setPageNo(0);
  };

  const onClickAdoptHandler = async (params) => {
    params["usrId"] = user.usrId;
    try {
      const fetchResult = await fetchPutAdopt(params);
      if (fetchResult) {
        setIsChangeAdopt(true);
      }
    } catch (e) {
      if (e.message.startsWith("{")) {
        const errors = JSON.parse(e.message).error;
        console.log(errors.message);
      } else {
        console.log(e);
      }
    }
  };

  return (
    <div className="campaign-wrapper">
      {cmpnInfo.usrId === user.usrId && <CampaignTab campaignInfo={cmpnInfo} />}
      <div className="campaign-list-wrapper">
        <ApplicantList>
          <ApplicantList.header
            rcrtEndDt={applicant?.body.campaignInfo.rcrtEndDt}
            adptCnt={applicant?.body.adoptCount}
            rcrtPrsnn={applicant?.body.campaignInfo.rcrtPrsnn}
            onSort={onClickSortHandler}
            onSearch={onClickSearchHandler}
          />
          {applicant?.body.applicantList.map((blogger) => (
            <ApplicantList.item
              key={blogger.cmpnPstAdptId}
              pnltCnt={blogger.userInfo.pnltCnt}
              cmpnPstAdptId={blogger.cmpnPstAdptId}
              logId={blogger.userInfo.logId}
              usrId={blogger.userInfo.usrId}
              blgAddrs={blogger.userInfo.blgAddrs}
              avrgVstrCnt={blogger.userInfo.avrgVstrCnt}
              blgNghbrCnt={blogger.userInfo.blgNghbrCnt}
              scrpCnt={blogger.userInfo.scrpCnt}
              ttlVstrCnt={blogger.userInfo.ttlVstrCnt}
              sttsCd={applicant?.body.campaignInfo.sttsCd}
              adptYn={blogger.adptYn}
              onAdopt={onClickAdoptHandler}
              adptCnt={applicant?.body.adoptCount}
              rcrtPrsnn={applicant?.body.campaignInfo.rcrtPrsnn}
              cmpnId={applicant?.body.campaignInfo.cmpnId}
            />
          ))}
        </ApplicantList>
      </div>

      <div className={paginatorStyle.paginatorWrapper}>
        <StyledPaginator
          havePrevPageGroup={applicant?.paginator.havePrevPageGroup}
          prevGroupStartPageNo={applicant?.paginator.prevGroupStartPageNo}
          groupStartPageNo={applicant?.paginator.groupStartPageNo}
          groupEndPageNo={applicant?.paginator.groupEndPageNo}
          pageNo={applicant?.paginator.pageNo}
          haveNextPageGroup={applicant?.paginator.haveNextPageGroup}
          nextGroupStartPageNo={applicant?.paginator.nextGroupStartPageNo}
          pageCount={applicant?.paginator.pageCount}
          onMove={onClickMovePageHandler}
        />
      </div>
    </div>
  );
}
