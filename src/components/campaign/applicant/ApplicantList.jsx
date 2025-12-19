import { useEffect, useRef, useState } from "react";

export default function ApplicantList({ children }) {
  return <div>{children}</div>;
}

ApplicantList.header = function ApplicantHeader({
  rcrtEndDt,
  adptCnt,
  rcrtPrsnn,
  onSort,
  onSearch,
}) {
  const keywordRef = useRef();

  const [sort, setSort] = useState({
    PNLT_CNT: "asc",
    AVRG_VSTR_CNT: "desc",
    BLG_NGHBR_CNT: "desc",
    SCRP_CNT: "desc",
    TTL_VSTR_CNT: "desc",
    ADPT_YN: "desc",
  });

  const [changeKey, setChangeKey] = useState();

  const onOrderChangeHandler = (col) => {
    setChangeKey(col);
    setSort((prev) => ({
      [col]: prev[col] === "asc" ? "desc" : "asc",
    }));
  };

  const onSearchEnter = (event) => {
    if (event.key === "Enter") {
      onSearch(keywordRef);
    }
  };

  useEffect(() => {
    onSort({ col: changeKey, ord: sort[changeKey] });
  }, [sort]);

  return (
    <>
      <div className="campaign-title">
        <div>캠페인 신청자</div>
        <span className="enddate">~{rcrtEndDt}</span>
      </div>

      <div className="id-search">
        <input
          type="text"
          placeholder="ID를 입력하세요."
          ref={keywordRef}
          onKeyDown={onSearchEnter}
        />
        <img src="/img/Search.png" onClick={onSearch.bind(this, keywordRef)} />
      </div>

      <div className="list-header grid-list-header list-applicant">
        <div onClick={onOrderChangeHandler.bind(this, "PNLT_CNT")}>
          신뢰도
          <img className={sort["PNLT_CNT"]} src="/img/arrow-bottom.png" />
        </div>
        <div>블로거</div>
        <div onClick={onOrderChangeHandler.bind(this, "AVRG_VSTR_CNT")}>
          평균 방문자 수
          <img className={sort["AVRG_VSTR_CNT"]} src="/img/arrow-bottom.png" />
        </div>
        <div onClick={onOrderChangeHandler.bind(this, "BLG_NGHBR_CNT")}>
          이웃 수
          <img className={sort["BLG_NGHBR_CNT"]} src="/img/arrow-bottom.png" />
        </div>
        <div onClick={onOrderChangeHandler.bind(this, "SCRP_CNT")}>
          스크랩 수
          <img className={sort["SCRP_CNT"]} src="/img/arrow-bottom.png" />
        </div>
        <div onClick={onOrderChangeHandler.bind(this, "TTL_VSTR_CNT")}>
          전체 방문자 수
          <img className={sort["TTL_VSTR_CNT"]} src="/img/arrow-bottom.png" />
        </div>
        <div onClick={onOrderChangeHandler.bind(this, "ADPT_YN")}>
          채택 <span className="adopt-count">{adptCnt}</span>
          {" / "}
          <span className="total-adopt-count">{rcrtPrsnn}</span>{" "}
          <img className={sort["ADPT_YN"]} src="/img/arrow-bottom.png" />
        </div>
      </div>
    </>
  );
};

ApplicantList.item = function ApplicantItem({
  pnltCnt,
  cmpnPstAdptId,
  logId,
  usrId,
  blgAddrs,
  avrgVstrCnt,
  blgNghbrCnt,
  scrpCnt,
  ttlVstrCnt,
  sttsCd,
  adptYn,
  onAdopt,
  adptCnt,
  rcrtPrsnn,
  cmpnId,
}) {
  const onClickAdopt = () => {
    if (adptYn === "N" && adptCnt === rcrtPrsnn) {
      alert("채택 인원이 모두 선택하셨습니다.");
    } else {
      const params = {
        cmpnPstAdptId: `${cmpnPstAdptId}`,
        adptYn: `${adptYn}`,
        cmpnId: `${cmpnId}`,
      };
      onAdopt(params);
    }
  };

  const onBlogDetailClick = () => {
    const url = `/blog-info?usrId=${usrId}&logId=${logId}`;
    const name = `유저 정보`;
    const option = `width=1250, height=500, left=300, top=300, resizable=no`;

    window.open(url, name, option);
  };

  return (
    <>
      <div className="grid-list-header list-applicant applicant">
        <div>
          {pnltCnt === 0 && <img src="/img/pnt_0.png" />}
          {pnltCnt === 1 && <img src="/img/pnt_1.png" />}
          {pnltCnt === 2 && <img src="/img/pnt_2.png" />}
        </div>
        <div className="user">
          <div className="logId" data-cmpn-apply-id={cmpnPstAdptId}>
            {logId}
            <button
              type="button"
              name="blog-detail-info"
              onClick={onBlogDetailClick}
            >
              !
            </button>
          </div>
          <div>
            <a href={blgAddrs} target="_blank">
              {blgAddrs}
            </a>
          </div>
        </div>
        <div>{avrgVstrCnt}</div>
        <div>{blgNghbrCnt}</div>
        <div>{scrpCnt}</div>
        <div>{ttlVstrCnt}</div>
        {sttsCd === "2006" && (
          <button
            type="button"
            name="adopt"
            className={
              adptYn === "Y" ? "button_50_30 adopted" : "button_50_30 unadopted"
            }
            onClick={onClickAdopt}
          >
            채택
          </button>
        )}
        {sttsCd !== "2006" && (
          <button type="button" name="adopt" class="button_50_30 disabled">
            채택
          </button>
        )}
      </div>
    </>
  );
};
