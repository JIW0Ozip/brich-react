import { useRef, useState } from "react";

export default function AdvertiserDetail({ userInfo }) {
  // 서버에 이미 존재하는 파일 리스트 상태 (props에서 초기화)
  const [existFiles, setExistFiles] = useState(userInfo.fileGroupVO.file || []);

  // 새로 추가된 파일 객체(File Object) 리스트 상태
  const [newFiles, setNewFiles] = useState([]);

  // 파일 Input 엘리먼트를 참조하기 위한 Ref
  const fileInputRef = useRef(null);

  // 삭제할 파일 ID들을 저장할 상태 추가
  const [filesToDelete, setFilesToDelete] = useState([]);

  // 텍스트 필드 onChange 핸들러 (UserDetail의 setModifedData 호출)
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    // 부모의 localModifiedData를 직접 업데이트하도록 요청
    setModifiedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <div className="detail-row">
        <div className="detail-key">상호명</div>
        <div className="detail-value">{userInfo.cmpny}</div>
      </div>
      <div className="detail-row file-upload-row">
        <div className="detail-key">사업자 등록증</div>
        <div className="detail-value">
          {/* 수정 페이지 부분 (여기 복붙, 지금 잘라둠) */}

          {/* <%-- 상세 정보 페이지 --%> */}
          {/* 반복 시작 */}

          {userInfo.fileGroupVO.file.length > 0 ? (
            <div className="current-file-area">
              {userInfo.fileGroupVO.file.map(({ flGrpId, flId, flNm }) => (
                <div
                  key={flId}
                  data-fl-grp-id={flGrpId}
                  data-fl-id={flId}
                  title="클릭하여 해당 파일 다운로드"
                  className="file-download-link"
                  // onClick={download.bind(
                  //   this,
                  //   flNm,
                  //   `http://localhost:8080/file/${userInfo.usrId}/${userInfo.flGrpId}/${flId}`
                  // )}
                >
                  &#128196;{flNm}
                </div>
              ))}
            </div>
          ) : (
            <span>-</span>
          )}

          {/* 반복 끝 */}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">가입 승인</div>
        <div className="detail-value">{userInfo.registAcpt}</div>
      </div>

      <div className="detail-row">
        <div className="detail-key">진행 중인 캠페인 수</div>
        <div className="detail-value">{userInfo.cmpnProgressCnt}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">진행 중인 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo.cmpnProgressList.length > 0 ? (
            userInfo.cmpnProgressList.map((campaign) => (
              <Link
                key={campaign.cmpnId}
                to={`/admin/campaign-detail/${campaign.cmpnId}`}
              >
                [{campaign.cmpnTitle}] &nbsp;
              </Link>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">완료한 캠페인 수</div>
        <div className="detail-value">{userInfo.cmpnCompletedCnt}</div>
      </div>

      <div className="detail-row last-row campaign-list-row">
        <div className="detail-key">완료한 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo.cmpnCompletedList.length > 0 ? (
            userInfo.cmpnCompletedList.map((campaign) => (
              <Link
                key={campaign.cmpnId}
                to={`/admin/campaign-detail/${campaign.cmpnId}`}
              >
                [{campaign.cmpnTitle}] &nbsp;
              </Link>
            ))
          ) : (
            <span>-</span>
          )}
        </div>
      </div>
    </>
  );
}
