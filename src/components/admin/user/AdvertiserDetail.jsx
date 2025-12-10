import { useEffect, useRef } from "react";
// import { API_PORT } from "../../../common/commonVariables";
import { handleFileDownload } from "../../../common/fileDownload";
import { Link } from "react-router-dom";

export default function AdvertiserDetail({
  userInfo,
  setModifiedData,
  isModify,
  handleInputBlur,
}) {
  console.log("-AdvertiserDetail 렌더링 완료");

  // 파일 Input 엘리먼트 참조
  const fileInputRef = useRef(null);

  // 렌더링 시, UserDetail의 userInfo.newFiles를 직접 사용
  const currentExistFiles = userInfo?.fileGroupVO?.file || []; // 현재 첨부된 파일
  const currentNewFiles = userInfo?.newFiles || []; // 새로 첨부된 파일

  // 수정 상태일 경우,
  useEffect(() => {
    if (isModify && userInfo?.usrId) {
      // UserDetail의 localModifiedData에 파일 초기 상태 할당
      setModifiedData((prev) => ({
        ...prev,
        // null 방지
        newFiles: prev.newFiles || [],
        filesToDelete: prev.filesToDelete || [],
      }));
    }
  }, [isModify, userInfo?.usrId, setModifiedData]);

  // 새 파일 추가 핸들러
  const handleNewFileChange = (event) => {
    const files = Array.from(event.target.files);

    console.log("handleNewFileChange: ", files);

    if (files.length === 0) {
      // 파일 선택 취소 시,
      if (fileInputRef.current) {
        // input 초기화
        fileInputRef.current.value = "";
      }
      return;
    }

    // UserDetail의 localModifiedData.newFiles 업데이트
    setModifiedData((prev) => {
      const existingFiles = prev.newFiles || [];
      const updatedNewFiles = [...existingFiles, ...files];

      return {
        ...prev,
        newFiles: updatedNewFiles,
      };
    });

    // 파일 input 초기화 (같은 파일 다시 선택 가능하게)
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // 기존 파일 삭제 핸들러
  const handleExistingFileDelete = (flId) => {
    setModifiedData((prev) => {
      // 화면에 보여지는 리스트(fileGroupVO.file)에서 제거
      const updatedExistFiles = (prev.fileGroupVO?.file || []).filter(
        (file) => file.flId !== flId
      );

      return {
        ...prev,
        // fileGroupVO의 파일 리스트 업데이트
        fileGroupVO: {
          ...prev.fileGroupVO,
          file: updatedExistFiles,
        },
        // 삭제할 파일 목록에 flId 추가
        filesToDelete: [...(prev.filesToDelete || []), flId],
      };
    });
  };

  // 새로 첨부한 파일 삭제 핸들러 (indexToRemove: 삭제시킬 파일의 번호(index))
  const handleNewFileRemove = (indexToRemove) => {
    setModifiedData((prev) => {
      const currentNewFiles = prev.newFiles || [];

      // index를 기준으로 해당 파일 객체만 제외하고 새 배열 생성
      const updatedNewFiles = currentNewFiles.filter(
        (_, index) => index !== indexToRemove
      );

      return {
        ...prev,
        newFiles: updatedNewFiles,
      };
    });
  };

  return (
    <>
      <div className="detail-row">
        <div className="detail-key">상호명</div>
        <div className="detail-value">
          {!isModify ? (
            userInfo.cmpny
          ) : (
            <input
              type="text"
              name="cmpny"
              className="modify-value"
              defaultValue={userInfo?.cmpny}
              onBlur={handleInputBlur}
            />
          )}
        </div>
      </div>
      <div className="detail-row file-upload-row">
        <div className="detail-key">사업자 등록증</div>
        <div className="detail-value">
          {!isModify ? (
            <>
              {userInfo.fileGroupVO.file.length > 0 ? (
                <div className="current-file-area">
                  {userInfo.fileGroupVO.file.map((files) => (
                    <a
                      key={files.flId}
                      data-fl-grp-id={files.flGrpId}
                      data-fl-id={files.flId}
                      title="클릭하여 해당 파일 다운로드"
                      className="file-download-link"
                      onClick={() => handleFileDownload(files.flGrpId, files)}
                    >
                      &#128196;{files.flNm}
                    </a>
                  ))}
                </div>
              ) : (
                <span>-</span>
              )}
            </>
          ) : (
            // <%-- 파일 선택 영역 --%>
            <div id="existFileList" className="file-list-container">
              {/* <%-- 기존 파일 목록 --%> */}
              <div className="exist-file-list">
                {currentExistFiles.map((file) => (
                  <span className="file-item exist-file-item">
                    {file.flNm}
                    {/* <%-- 기존 파일 삭제 버튼 --%> */}
                    <button
                      type="button"
                      className="file-remove-btn btn-remove"
                      data-file-id={file.flId}
                      onClick={() => {
                        handleExistingFileDelete(file.flId);
                      }}
                    >
                      X
                    </button>
                  </span>
                ))}
              </div>
              {/* <%-- 새로 첨부되는 파일 목록 --%> */}
              <div id="newAddedFileList" className="new-file-input-list">
                {currentNewFiles.map((file, index) => (
                  <span
                    key={file.name + "_" + index}
                    className="file-item new-file-item"
                  >
                    {file.name}
                    {/* <%-- 새로 첨부된 파일 삭제 버튼 --%> */}
                    <button
                      type="button"
                      className="file-remove-btn btn-remove"
                      // 삭제시킬 파일의 index 전달
                      onClick={() => handleNewFileRemove(index)}
                    >
                      X
                    </button>
                  </span>
                ))}
              </div>
              {/* <%-- 새 파일 첨부 버튼 --%> */}
              <input
                type="file"
                multiple
                classNmae="hidden-file-input"
                ref={fileInputRef}
                onChange={handleNewFileChange}
                style={{ display: "none" }}
              />
              <button
                type="button"
                id="addNewFileBtn"
                className="add-new-file-btn btn-action"
                onClick={() => fileInputRef.current.click()}
              >
                첨부 파일 +
              </button>
            </div>
          )}

          {/* 반복 끝 */}
        </div>
      </div>

      <div className="detail-row">
        <div className="detail-key">가입 승인</div>
        <div className="detail-value">{userInfo?.registAcpt}</div>
      </div>

      <div className="detail-row">
        <div className="detail-key">진행 중인 캠페인 수</div>
        <div className="detail-value">{userInfo?.cmpnProgressCnt}</div>
      </div>

      <div className="detail-row campaign-list-row">
        <div className="detail-key">진행 중인 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo?.cmpnProgressList?.length > 0 ? (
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
        <div className="detail-value">{userInfo?.cmpnCompletedCnt}</div>
      </div>

      <div className="detail-row last-row campaign-list-row">
        <div className="detail-key">완료한 캠페인</div>
        <div className="detail-value">
          {/* 반복 필요 */}
          {userInfo?.cmpnCompletedList?.length > 0 ? (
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
