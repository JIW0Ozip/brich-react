export default function AdminCampaignRightBar({ detail }) {
  console.log("- AdminCampaignRightBar 렌더링 완료");

  return (
    <>
      <div className="right-bar-top">
        <div className="right-bor-top-wrapper">
          <ul className="right-bar-detail-table">
            {detail?.rcrtStrtDt && (
              <li>
                <label for="">캠페인 신청기간</label>
                <div>
                  {detail.rcrtStrtDt} ~ {detail.rcrtEndDt}
                </div>
              </li>
            )}
            <li>
              <label for="">선정자 발표일</label>
              <div>{detail.cmpnPrsnnSelectDay}</div>
            </li>
            {detail?.cmpnEndDt && (
              <li>
                <label for="">캠페인 종료일</label>
                <div>{detail.cmpnEndDt}</div>
              </li>
            )}
            {detail?.rcrtPrsnn && (
              <>
                <li>
                  <label for="">신청자</label>
                  <div>{detail.adptCnt}명</div>
                </li>
                <li>
                  <label for="">모집 인원</label>
                  <div> {detail.rcrtPrsnn}명</div>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}
