import { useNavigate } from "react-router-dom";
import { API_PORT } from "../../common/commonVariables";

export default function CampaignBlock({
  title,
  cnfmDt,
  rcrtEndDt,
  rcrtStrtDt,
  cmpnEndDt,
  cmpnCdNm,
  cmpnCdId,
  cmpnId,
  cmpnFlGrpId,
  cmpnFlId,
}) {
  const navi = useNavigate();
  console.log(cmpnFlGrpId);
  console.log(cmpnFlId);

  const onClickMoveDetail = async () => {
    if (cmpnCdNm === "임시저장") {
      const params = { cmpnId: cmpnId, cmpnCdId: cmpnCdId };
      navi(`/campaign/modify`, { state: params, ismodify: true });
    } else {
      navi(`/campaign/main/detail`, { state: { cmpnId: cmpnId } });
    }
  };

  return (
    <>
      <div className="campaign-block" onClick={onClickMoveDetail}>
        {!cmpnFlGrpId && <img src="/img/logo.png" />}
        {cmpnFlGrpId && (
          <img
            src={`${API_PORT}/file/${cmpnId}/${cmpnFlGrpId}/${cmpnFlId[0]?.flId}`}
          />
        )}

        <div className="flex-grow-1">
          <div>{title}</div>
          {cmpnCdNm === "승인" && (
            <div className="enddate">결제 마감일 : {cnfmDt}</div>
          )}
          {cmpnCdNm === "모집중" && (
            <div className="enddate">모집 마감일 : {rcrtEndDt}</div>
          )}
          {["선정중", "시작대기"].includes(cmpnCdNm) && (
            <div className="enddate">캠페인 시작일 : {rcrtStrtDt}</div>
          )}
          {["진행중", "종료"].includes(cmpnCdNm) && (
            <div className="enddate">캠페인 종료일 : {cmpnEndDt}</div>
          )}
        </div>
        {["승인", "모집중", "선정중", "진행중"].includes(cmpnCdNm) && (
          <div className="font-green">{cmpnCdNm}</div>
        )}
        {["시작대기", "검토중", "임시저장"].includes(cmpnCdNm) && (
          <div className="font-brown">{cmpnCdNm}</div>
        )}
        {cmpnCdNm === "반려" && <div className="font-red">{cmpnCdNm}</div>}
        {cmpnCdNm === "종료" && <div>{cmpnCdNm}</div>}
      </div>
    </>
  );
}
