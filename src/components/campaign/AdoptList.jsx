import { useEffect, useRef, useState } from "react";
import { ViewPost } from "../../ui/Modal.jsx";
import { fetchGetPostDenyHistories } from "../../http/campaign/campaignFetch.js";

export default function AdoptList({ children }) {
  return <div>{children}</div>;
}

AdoptList.header = function AdoptHeader({ cmpnEndDt, onSort }) {
  const [order, setOrder] = useState("desc");

  const onClickSttsOrderHandler = () => {
    setOrder(order === "desc" ? "asc" : "desc");
  };

  useEffect(() => {
    onSort({ col: "PST_STTS_CD", ord: order });
  }, [order]);

  return (
    <>
      <div className="campaign-title">
        <div>채택 블로거</div>
        <span className="enddate">~{cmpnEndDt}</span>
      </div>

      <div className="list-container">
        <div className="list-header grid-list-header list-adopt">
          <div>블로거</div>
          <div>포스팅</div>
          <div onClick={onClickSttsOrderHandler}>
            상태
            <img className={order} src="/img/arrow-bottom.png" />
          </div>
          <div>마감일</div>
          <div>1:1 채팅</div>
          <div>신고</div>
        </div>
      </div>
    </>
  );
};

AdoptList.item = function AdoptItem({
  cmpnPstAdptId,
  usrId,
  logId,
  blgAddrs,
  pstSttsCd,
  postCdNm,
  pstDdln,
  chtRmId,
  pstUrl,
  title,
  cnfmDt,
  cmpnCdNm,
  denyCount,
  onResponse,
  cmpnId,
}) {
  const modalRef = useRef();

  const [denyHist, setDenyHist] = useState();

  const onShowModalHandler = async () => {
    modalRef.current.open();
    const fetchResult = await fetchGetPostDenyHistories({ cmpnPstAdptId });
    setDenyHist(fetchResult);
  };

  const onCloseModalHandler = () => {
    modalRef.current.close();
  };

  return (
    <>
      <div className="grid-list-header list-adopt applicant">
        <div className="user">
          <div
            className="logId"
            data-cmpn-apply-id={cmpnPstAdptId}
            data-user-id={usrId}
          >
            {logId}
          </div>
          <div>
            <a href={blgAddrs} target="_blank">
              {blgAddrs}
            </a>
          </div>
        </div>
        <button
          className={
            pstUrl ? "button_50_30 abled view-post" : "button_50_30 disabled"
          }
          onClick={pstUrl && onShowModalHandler}
        >
          보기
        </button>
        {pstSttsCd === "6001" && (
          <button
            type="button"
            name="postState"
            className="button_50_30 submit-before"
          >
            {postCdNm}
          </button>
        )}
        {pstSttsCd === "6002" && (
          <button
            type="button"
            name="postState"
            className="button_50_30 submit-check"
          >
            {postCdNm}
          </button>
        )}
        {pstSttsCd === "6003" && (
          <button
            type="button"
            name="postState"
            className="button_50_30 submit-deny"
          >
            {postCdNm}
          </button>
        )}
        {pstSttsCd === "6004" && (
          <button
            type="button"
            name="postState"
            className="button_50_30 submit-approve"
          >
            {postCdNm}
          </button>
        )}
        <div>{pstDdln}</div>
        <div>
          <a
            className="button_50_30 abled button_a_50_30 go-chat"
            href={`adv/chat/room/${chtRmId}`}
            target="_blank"
          >
            채팅
          </a>
        </div>
        <div>
          <a
            className="button_50_30 button-report button_a_50_30"
            href={`/report/write?targetUsrId=${usrId}`}
            target="_blank"
          >
            신고
          </a>
        </div>
      </div>
      <ViewPost
        modalRef={modalRef}
        title={title}
        cnfmDt={cnfmDt}
        cmpnCdNm={cmpnCdNm}
        pstUrl={pstUrl}
        denyCount={denyCount}
        onClose={onCloseModalHandler}
        denyHist={denyHist}
        pstSttsCd={pstSttsCd}
        cmpnPstAdptId={cmpnPstAdptId}
        onResponse={onResponse}
        cmpnId={cmpnId}
      />
    </>
  );
};
