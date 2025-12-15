import { useContext, useEffect, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom"; // 👈 useParams 추가
import AdminCampaignRightBar from "./AdminCampaignRightBar.jsx";
import AdminCampaignTab from "./AdminCampaignTab.jsx";
import { CampaignContext } from "../../../contexts/CampaignContext.jsx";
import { UserContext } from "../../../contexts/UserContext.jsx";
import {
  fetchApproveCampaign,
  fetchGetAdminCampaignDetail,
} from "../../../http/admin/campaign/adminCampaignFetch.js";
import "@/styles/campaign/campaignmain.css";
import "@/styles/admin/admin_campaign_detail.css";
import { CampaignRejectModal } from "../../../ui/Modal.jsx";

// 캠페인 상세 내용 컴포넌트
function AdminCampaignDetailContent({
  detail,
  handleRejectClick,
  handleApproveClick,
}) {
  return (
    <>
      <div className="cmpn-content-area">
        <ul className="campaign-detail-table">
          <li>
            {detail?.fileVoList?.length > 0 && (
              <div className="cmpn-images">
                {detail?.fileVoList.map((file) => (
                  <div className="cmpn-image" key={file?.flId}>
                    <div className="path"></div>
                    <img
                      className="cmpnjij"
                      src={`/file/1234/${file?.flGrpId}/${file?.flId}`}
                      alt="캠페인 이미지"
                    />
                  </div>
                ))}
              </div>
            )}
          </li>
          <li>
            <label htmlFor="">설명</label>
            <pre>{detail?.cmpnCn}</pre>
          </li>
          <li>
            <label htmlFor="">제공</label>
            <pre>{detail?.offrCn}</pre>
          </li>
          <li>
            <label htmlFor="">미션</label>
            <pre>{detail?.pstMssn}</pre>
          </li>
          <li>
            <label htmlFor="">해시 태그</label>
            <pre>{detail?.hstg}</pre>
          </li>
          <li>
            <label htmlFor="">안내 사항</label>
            <pre>{detail?.ntfcn}</pre>
          </li>
          {detail?.addrs && (
            <>
              {/* <li>
                      <label htmlFor="">위치</label>
                      <div>{detail?.addrs}</div>
                    </li>
                    <li>
                      <label>지도</label>
                      <KakaoMap address={detail?.addrs} />
                    </li> */}
            </>
          )}
          <li>
            <label htmlFor="">등록자</label>
            <pre>{detail?.logId}</pre>
          </li>
          <li>
            <label htmlFor="">결제 정보</label>
            <div>
              <details>
                {detail?.cmpnPymntId != null ? (
                  <>
                    <summary></summary>
                    <div>결제 일시: {detail?.pymntCrtDt}</div>
                    <div>주문 번호: {detail?.orderId}</div>
                    <div>결제 일시: {detail?.pymntCrtDt}</div>
                    <div>인원당 가격: {detail?.cmpnPrsnnPrc}</div>
                    <div>인원 할인율: {detail?.prsnnDscnt}</div>
                    <div>기간당 가격: {detail?.cmpnDrtnPrc}</div>
                    <div>기간 할인율: {detail?.drtnDscnt}</div>
                    <div>총 결제 금액: {detail?.amnt}</div>
                  </>
                ) : (
                  <span>미결제</span>
                )}
              </details>
            </div>
          </li>
        </ul>
      </div>

      {/* 우측 바 */}
      <div className="cmpn-rightbar-area">
        <div className="right-bar">
          <AdminCampaignRightBar detail={detail} />
        </div>
      </div>

      {/* 버튼 영역 */}
      {detail?.sttsCd === "2001" && (
        <>
          <div className="btn-area">
            <button
              type="button"
              className="campaign-yn-btn-group reject-btn"
              data-action="reject"
              onClick={handleRejectClick}
            >
              반려
            </button>
            <button
              type="button"
              className="campaign-yn-btn-group approve-btn"
              data-action="approve"
              onClick={handleApproveClick}
            >
              승인
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default function AdminCampaignDetail() {
  console.log("AdminCampaignDetail 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    login();
  }

  // 관리자 usrId
  const CURRENT_ADMIN_ID = user?.usrId;

  // 캠페인 정보들
  const [detail, setDetail] = useState({});
  const { cmpnId } = useParams(); // URL 경로의 cmpnId
  const location = useLocation(); // 현재 경로
  const campaignInfo = useContext(CampaignContext);

  // 캠페인 반려 모달 참조용 ref
  const rejectModalRef = useRef(null);

  // 캠페인 목록 가져오는 fetch
  useEffect(() => {
    (async () => {
      const fetchResult = await fetchGetAdminCampaignDetail({ cmpnId });
      campaignInfo.init(fetchResult);
      setDetail(fetchResult);
      console.log("AdminCampaignDetail fetch result: ", fetchResult);
    })();
  }, [cmpnId]);

  // 현재 활성화된 탭 판단
  // 다른 탭의 URL이 `/admin/campaign-applicant/${cmpnId}` 등이라고 가정
  const isDetailTab = location.pathname.includes(
    `/admin/campaign-detail/${cmpnId}`
  );

  // 캠페인 승인
  const handleApproveClick = async () => {
    if (!confirm("해당 캠페인을 승인하시겠습니까?")) {
      return;
    } else {
      try {
        await fetchApproveCampaign(cmpnId, CURRENT_ADMIN_ID);
        alert(
          `캠페인 승인이 성공적으로 처리되었습니다.\n처리한 관리자: ${CURRENT_ADMIN_ID}`
        );
        window.location.reload();
      } catch (err) {
        const errorMessage = err.message;
        alert(`캠페인 반려 처리 실패: ${errorMessage}`);
      }
    }
  };

  // 캠페인 반려 모달 open
  const handleRejectClick = () => {
    // ref를 통해 모달의 open 함수 호출
    rejectModalRef.current?.open();
  };

  // 승인/반려 처리 성공 시 호출될 콜백 함수
  const handleProcessSuccess = () => {
    window.location.reload();
  };

  // 로딩 상태 처리
  if (!detail || !cmpnId) {
    return <div>캠페인 정보를 로드 중입니다...</div>;
  }

  return (
    <>
      <div className="main">
        <AdminCampaignTab />
        <div className="campaign-detail-wrapper">
          <div className="cmpn-top-area">
            <div className="cmpn-title flex-space-between">
              <div className="cmpn-title-content">
                {detail?.parentArea && `[ ${detail?.parentArea} ]`}
                {detail?.cmpnTitle}
                {(detail?.sttsCd === "2002" ||
                  detail?.sttsCd === "2005" ||
                  detail?.sttsCd === "2006" ||
                  detail?.sttsCd === "2007") && (
                  <span className="font-green">{detail?.sttsCdNm}</span>
                )}
                {(detail?.sttsCd === "2001" ||
                  detail?.sttsCd === "2004" ||
                  detail?.sttsCd === "2008") && (
                  <span className="font-brown">{detail?.sttsCdNm}</span>
                )}
                {detail?.sttsCd === "2003" && (
                  <span className="font-red">{detail?.sttsCdNm}</span>
                )}
                {detail?.sttsCd === "2009" && (
                  <span className="font-gray">{detail?.sttsCdNm}</span>
                )}
              </div>
            </div>
            <div className="cmpn-title-offrCn">{detail?.offrCn}</div>
            <div className="cmpn-title-person flex-space-between">
              <div>
                신청자 {detail?.adptCnt} / 모집 인원 {detail?.rcrtPrsnn}
              </div>
            </div>
          </div>
          <div className="cmpn-bottom-area">
            {/* Detail 탭의 내용과 우측 바, 버튼을 렌더링 */}
            <AdminCampaignDetailContent
              detail={detail}
              handleRejectClick={handleRejectClick}
              handleApproveClick={handleApproveClick}
            />
          </div>
        </div>
      </div>

      <CampaignRejectModal
        rejectModalRef={rejectModalRef}
        cmpnId={cmpnId}
        adminId={CURRENT_ADMIN_ID}
        onRejectSuccess={handleProcessSuccess}
      />
    </>
  );
}
