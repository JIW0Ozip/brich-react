import { useContext, useEffect, useState } from "react";
import HelpTab from "./HelpTab";
import { useNavigate } from "react-router-dom";
import { fetchGetInqrList } from "../../http/inqr/inqrFetch";
import styles from "../common/Paginator.module.css";
import StyledPaginator from "../common/StyledPaginator";
import { UserContext } from "../../contexts/UserContext";

export default function InqrList() {
  const [inqrList, setInqrList] = useState(null);
  const [activeTab, setActiveTab] = useState("list");
  // usercontext에서 가져오는 usrId
  const { user } = useContext(UserContext);
  console.log("usrID : ", user?.usrId);
  const usrId = user?.usrId;
  const navigate = useNavigate();

  useEffect(() => {
    if (!usrId) return;
    (async () => {
      const fetchResult = await fetchGetInqrList({
        usrId: usrId,
      });
      setInqrList(fetchResult);
      console.log("전체 응답:", fetchResult);
      console.log("리스트:", fetchResult.body.inqrList);
      console.log("검색 조건:", fetchResult.body.inqrSearch);
    })();
  }, [usrId]);

  const onClickMovePageHandler = async (pageNo) => {
    const fetchResult = await fetchGetInqrList({
      usrId: usrId,
      pageNo,
    });
    console.log(fetchResult);
    setInqrList(fetchResult);
  };

  const onClickDetailHandler = (inqrId) => {
    navigate("/help/detail", { state: { inqrId } });
  };

  //로딩 전 오류 현상 방지 위해
  if (!inqrList) {
    return <div>로딩 중...</div>;
  }

  const inqrItems = inqrList.body?.inqrList || [];
  const searchVO = inqrList.body?.inqrSearch || {};

  return (
    <>
      <HelpTab activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="list-head inqr">
        <div className="f1 inqr">접수일</div>
        <div className="f2 inqr">문의 제목</div>
        <div className="f3 inqr">답변 여부</div>
        <div className="f4 inqr">문의 내용 보기</div>
      </div>
      {inqrItems.length === 0 ? (
        <div className="list-item white">
          <div style={{ textAlign: "center", padding: "20px", width: "100%" }}>
            문의 내역이 없습니다.
          </div>
        </div>
      ) : (
        inqrItems.map((inqr) => (
          <div key={inqr.inqrId} className="list-item white inqr">
            <div className="f1 inqr">{inqr.crtDt}</div>
            <div className="f2 inqr">{inqr.inqrTitle}</div>
            <div className="f3 inqr">
              {inqr.ansrUsrId ? (
                <div className="complete">완료</div>
              ) : (
                <div className="not-complete">미완료</div>
              )}
            </div>
            <div
              className="f4 inqr detail"
              onClick={() => onClickDetailHandler(inqr.inqrId)}
            >
              <span>내용 보기</span>
            </div>
          </div>
        ))
      )}
      <div className={styles.paginatorWrapper}>
        <StyledPaginator
          havePrevPageGroup={searchVO.havePrevPageGroup}
          prevGroupStartPageNo={searchVO.prevGroupStartPageNo}
          groupStartPageNo={searchVO.groupStartPageNo}
          groupEndPageNo={searchVO.groupEndPageNo}
          pageNo={searchVO.pageNo}
          haveNextPageGroup={searchVO.haveNextPageGroup}
          nextGroupStartPageNo={searchVO.nextGroupStartPageNo}
          pageCount={searchVO.pageCount}
          onMove={onClickMovePageHandler}
        />
      </div>
    </>
  );
}
