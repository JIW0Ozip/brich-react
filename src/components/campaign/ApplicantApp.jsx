import { useEffect, useState } from "react";
import ApplicantList from "./ApplicantList.jsx";
import { fetchGetApplicants } from "../../http/campaign/campaignFetch.js";
import Paginator from "../common/Paginator.jsx";

export default function ApplicantApp() {
  const [applicant, setApplicant] = useState();
  const [sortCol, setSortCol] = useState();
  const [order, setOrder] = useState();
  const [pageNo, setPageNo] = useState();

  const onClickSortHandler = ({ col, ord }) => {
    setSortCol(col);
    setOrder(ord);
  };

  const onClickMovePageHandler = (pageNo) => {
    console.log(pageNo);
    setPageNo(pageNo);
  };

  useEffect(() => {
    const getFetch = async () => {
      const fetchResult = await fetchGetApplicants({
        cmpnId: "CMPN-20251109-000212",
        sortCol,
        order,
        pageNo,
      });
      setApplicant(fetchResult);
    };
    getFetch();
  }, [sortCol, order, pageNo]);

  return (
    <div className="campaign-wrapper">
      <div className="campaign-list-wrapper">
        <ApplicantList.header
          rcrtEndDt={applicant?.body.campaignInfo.rcrtEndDt}
          adptCnt={applicant?.body.adoptCount}
          rcrtPrsnn={applicant?.body.campaignInfo.rcrtPrsnn}
          onSort={onClickSortHandler}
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
          />
        ))}
      </div>
      <Paginator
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
  );
}
