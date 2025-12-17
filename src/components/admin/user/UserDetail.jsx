import { useState, useEffect, useContext, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  fetchPenaltyProcess,
  fetchUpdateUser,
  fetchApproveUser,
  fetchRejectUser,
  fetchGetUserDetail,
} from "@/http/admin/user/adminUserFetch.js";
import "@/styles/admin/admin_detail.css";
import { UserContext } from "../../../contexts/UserContext.jsx";
import BloggerDetail from "./BloggerDetail.jsx";
import AdvertiserDetail from "./AdvertiserDetail.jsx";
import { BlogAddressCrtfctn } from "@/ui/Modal.jsx";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../../../store/redux/AreaReduxStore.jsx";
import { Area } from "../../../ui/Modal.jsx";

export default function UserDetail() {
  console.log("UserDetail 렌더링 완료");

  const { login, user } = useContext(UserContext);

  const token = localStorage.getItem("_token_");
  if (token && !user) {
    login();
  }

  // 관리자 usrId
  const CURRENT_ADMIN_ID = user?.usrId;
  // console.log("관리자: ", CURRENT_ADMIN_ID);

  const { usrId } = useParams();

  // 사용자 정보 (원본)
  const [userInfo, setUserInfo] = useState({});

  // 수정 상태 체크용
  const [isModify, setIsModify] = useState(false);

  // 수정 상태 때 사용할 로컬 상태
  const [localModifiedData, setLocalModifiedData] = useState();

  // 페이지 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 처리 로딩 상태
  const [isProcessing, setIsProcessing] = useState(false);

  // 블로그 인증 모달 참조
  const crtfctnModalRef = useRef(null);

  // 재조회 트리거 상태 (모달 성공 시 사용)
  const [shouldRefetch, setShouldRefetch] = useState(0);

  // 징계 옵션 상태
  const [selectedPenalty, setSelectedPenalty] = useState("");

  // 회원 정보 가져오는 fetch
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchResult = await fetchGetUserDetail(usrId);
        setUserInfo(fetchResult);
        // console.log("UserDetail fetch: ", fetchResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [usrId, isModify, shouldRefetch]);

  // 모달 열기 ==> BloggerDetail
  const openCrtfctnModal = () => {
    if (crtfctnModalRef.current) {
      crtfctnModalRef.current.open();
    }
  };

  // 블로그 주소 인증 성공 후 처리 (재조회 트리거)
  const handleCrtfctnSuccess = () => {
    setShouldRefetch((prev) => prev + 1);
  };

  // 가입 반려, 승인 fetch
  const openAlertHandler = async (type) => {
    const actionText = type === "APPROVE" ? "승인" : "반려";

    if (
      !confirm(`[${userInfo.nm}] 님의 가입을 ${actionText} 처리하시겠습니까?`)
    ) {
      return;
    }

    setIsProcessing(true);
    setError(undefined); // 에러 초기화

    try {
      let message = "";
      let redirectPath = undefined;

      if (type === "APPROVE") {
        await fetchApproveUser(usrId, CURRENT_ADMIN_ID);
        message = `가입 ${actionText} 처리가 완료되었습니다.`;
      } else if (type === "REJECT") {
        await fetchRejectUser(usrId, CURRENT_ADMIN_ID);
        message = `가입 ${actionText} 처리가 완료되었습니다.`;
        redirectPath = "/admin/user-list";
      }

      // 성공 후 처리
      alert(message);
      redirectPath ? (window.location.href = redirectPath) : location.reload();
    } catch (err) {
      // 실패 후 처리
      const errorMessage =
        err.message || `${actionText} 처리 중 알 수 없는 오류 발생.`;
      setError(errorMessage);
      alert(`처리 실패: ${errorMessage}`);
    } finally {
      // 처리 종료
      setIsProcessing(false);
    }
  };

  // 수정 상태일 경우,
  useEffect(() => {
    if (isModify && userInfo && Object.keys(userInfo).length > 0) {
      // 수정 전의 복사본 데이터 생성
      setLocalModifiedData(JSON.parse(JSON.stringify(userInfo)));
    }

    // 수정 모드를 취소했을 경우,
    if (!isModify && userInfo) {
      setLocalModifiedData(undefined); // 또는 빈 객체로 설정
    }
  }, [isModify, userInfo]); // 페이지 진입/상태 변경될 시에 실행

  // 수정 상태에서의 텍스트 필드 공통 핸들러 (focus를 잃을 경우 실행)
  // BloggerDetail, AdvertiserDetail로 props 전달 위함
  const handleInputBlur = (event) => {
    const { name, value } = event.target;
    setLocalModifiedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 수정 상태에서 "완료" 버튼 클릭 시,
  const handleComplete = () => {
    if (!confirm("수정된 내용을 저장하시겠습니까?")) {
      return;
    }

    setIsProcessing(true);

    // 1. 변경된 모든 데이터 수집
    const modifiedData = { ...localModifiedData };

    // 카테고리 객체 -> 배열 변환
    if (modifiedData.usrBlgCtg && Array.isArray(modifiedData.usrBlgCtg)) {
      modifiedData.usrBlgCtg = modifiedData.usrBlgCtg.map(
        (category) => category.cdId
      );
    }

    // 2. 수집한 데이터를 담을 formData
    const formData = new FormData();

    // 텍스트/배열 처리
    formData.append("adminId", CURRENT_ADMIN_ID);
    formData.append("usrId", modifiedData.usrId);
    formData.append("logId", modifiedData.logId || "");
    formData.append("eml", modifiedData.eml || "");
    formData.append("nm", modifiedData.nm || "");
    formData.append("autr", modifiedData.autr || "");
    formData.append("cmpny", modifiedData.cmpny || "");
    formData.append("flGrpId", modifiedData.flGrpId || "");
    formData.append("updtRsn", modifiedData.updtRsn || "[회원 정보 수정]");

    // 3. 리스트(List) 타입 필드 처리 - usrBlgCtg (List<String>)
    modifiedData.usrBlgCtg?.forEach((cdId) => {
      // 서버에서 List<String>으로 받으려면 동일한 이름으로 반복 append
      formData.append("usrBlgCtg", cdId);
    });

    // 지역?
    // 지역 추가 (현재 Redux에 있는 지역들)
    // checkedCity.forEach((city) => {
    //   formData.append("area", city.id);
    // });

    // 파일 처리
    // 새 파일 처리
    if (modifiedData.newFiles && modifiedData.newFiles.length > 0) {
      modifiedData.newFiles.forEach((file) => {
        // 서버의 List<MultipartFile> newFiles 변수명과 일치하도록
        formData.append("newFiles", file);
      });
    }

    // 삭제될 파일 처리
    if (modifiedData.filesToDelete && modifiedData.filesToDelete.length > 0) {
      modifiedData.filesToDelete.forEach((flId) => {
        // 서버의 List<String> deleteFileIds와 일치하도록
        formData.append("deleteFileIds", flId);
      });
    }

    handleRunSaveFetch(formData);
  };

  // 회원 정보 수정 fetch 호출
  const handleRunSaveFetch = async (formData) => {
    try {
      const fetchResult = await fetchUpdateUser(formData);
      alert(
        `회원 정보 수정이 정상적으로 완료되었습니다.\n수정 관리자 ID: ${CURRENT_ADMIN_ID}`
      );
      // console.log("UserDetail - handleRunSaveFetch: ", fetchResult);
      setUserInfo(fetchResult);
      setIsModify(false);
      // console.log("수정 fetch 끝난 뒤 userInfo 값: ", userInfo.autr);
    } catch (err) {
      console.log("회원 정보 수정 실패: ", err);
      alert(`수정 실패: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 징계 옵션 라디오 버튼 변경 핸들러
  const handlePenaltyChange = (event) => {
    setSelectedPenalty(event.target.value);
  };

  // 징계 "처리" 버튼 클릭 핸들러
  const handlePenaltySubmit = async () => {
    // console.log(selectedPenalty);
    if (!selectedPenalty) {
      alert("징계 처리 유형을 선택해 주세요.");
      return;
    }

    let penaltyKeyword = "";
    if (selectedPenalty === "warning") {
      penaltyKeyword = "경고";

      if (userInfo.pnltCnt >= 2) {
        if (
          !confirm(
            `해당 회원의 징계 누적 횟수는 ${userInfo.pnltCnt}회로, 경고 시 영구 정지 처리됩니다.\n계속 진행하시겠습니까?`
          )
        ) {
          return;
        }
      } else {
        if (
          !confirm(
            "해당 사용자에게 경고를 1회 누적시킵니다.\n경고는 처리 일자 기준 1달간 유지됩니다.\n계속 진행하시겠습니까?"
          )
        ) {
          return;
        }
      }
    } else if (selectedPenalty === "ban") {
      penaltyKeyword = "정지";

      if (!confirm("영구 정지는 되돌릴 수 없습니다.\n계속 진행하시겠습니까?")) {
        return;
      }
    }

    // 전송 데이터 세팅
    const requestData = {
      adminId: CURRENT_ADMIN_ID,
      usrId: usrId,
      penaltyOption: selectedPenalty,
      penaltyKeyword: penaltyKeyword,
    };

    setIsProcessing(true);

    // fetch
    try {
      await fetchPenaltyProcess(requestData);
      alert(
        `해당 사용자를 ${penaltyKeyword} 처리하였습니다.\n처리 관리자: ${CURRENT_ADMIN_ID}`
      );
      if (
        penaltyKeyword === "정지" ||
        (userInfo.pnltCnt >= 2 && selectedPenalty === "warning")
      ) {
        location.href = "/admin/user-list";
      }
    } catch (err) {
      const errorMessage =
        err.message || `${penaltyKeyword} 처리 중 알 수 없는 오류 발생`;
      alert(`징계 처리 실패: ${errorMessage}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 지역?
  const areaRef = useRef();
  const checkedCity = useSelector((store) => store.area);
  const [common, setCommon] = useState(null);
  const dispatcher = useDispatch();
  const [isInitialized, setIsInitialized] = useState(false);

  const onAreaResetClick = () => {
    areaRef.current.open();
  };

  useEffect(() => {
    let isMounted = true;

    (async () => {
      //  초기화
      dispatcher({ type: actionTypes.AREA_CLEAN });

      // 대기
      await new Promise((resolve) => setTimeout(resolve, 50));

      if (!isMounted) return;

      // 전체 지역 정보 들어가야 함 TODO
      setCommon(null);

      // 기존 지역 설정
      if (userInfo.areaList && userInfo.areaList.length > 0) {
        // 한 번에 최대 3개까지만 추가
        const areasToAdd = userInfo.areaList.slice(0, 3);

        areasToAdd.forEach((area) => {
          dispatcher({
            type: actionTypes.AREA_ADD,
            payload: { id: area.cdId, name: area.cdNm },
          });
        });
      }

      setIsInitialized(true);
    })();

    return () => {
      isMounted = false;
      // 초기화
      dispatcher({ type: actionTypes.AREA_CLEAN });
    };
  }, []); // 빈 배열 - dispatcher 제거

  // 로딩 중일 경우
  if (loading) {
    return <div className="loading-msg">회원 정보를 불러오는 중입니다...</div>;
  }

  // 에러일 경우
  if (error) {
    return (
      <div className="error-msg" style={{ color: "red" }}>
        데이터 로딩 실패: {error}
      </div>
    );
  }

  // 로딩은 끝났으나, 데이터가 존재하지 않는 경우
  if (!userInfo?.usrId || !userInfo?.autr) {
    return (
      <div className="error-msg">
        <p>회원 상세 정보를 불러오지 못했거나 데이터가 유효하지 않습니다.</p>
      </div>
    );
  }

  return (
    <>
      <div className="wrapper">
        <div className="admin-title">회원 상세</div>
        <div className="detail-container">
          <div className="detail-info">
            <div className="detail-row">
              <div className="detail-key">아이디</div>

              <div className="detail-value">
                {!isModify ? (
                  userInfo.logId
                ) : (
                  <input
                    type="text"
                    name="logId"
                    className="modify-value"
                    defaultValue={userInfo.logId}
                    onBlur={handleInputBlur}
                  />
                )}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-key">이메일</div>
              <div className="detail-value">
                {!isModify ? (
                  userInfo.eml
                ) : (
                  <input
                    type="text"
                    name="eml"
                    className="modify-value"
                    defaultValue={userInfo.eml}
                    onBlur={handleInputBlur}
                  />
                )}
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-key">이름</div>
              <div className="detail-value">
                {!isModify ? (
                  userInfo.nm
                ) : (
                  <input
                    type="text"
                    name="nm"
                    className="modify-value"
                    defaultValue={userInfo.nm}
                    onBlur={handleInputBlur}
                  />
                )}
              </div>
            </div>

            {/* 블로거/광고주 전용 정보 들어갈 곳 */}
            {/* 블로거 전용 정보 */}
            {(userInfo.autr === "ROLE-20251203-000002" ||
              userInfo.autr === "ROLE-20251203-000003") && (
              <BloggerDetail
                userInfo={isModify ? localModifiedData : userInfo}
                // 수정 데이터를 담기 위한 setter 전달
                setModifiedData={setLocalModifiedData}
                isModify={isModify}
                handleInputBlur={handleInputBlur}
                openCrtfctnModal={openCrtfctnModal}
                onAreaResetClick={onAreaResetClick}
              />
            )}
            {/* 광고주 전용 정보 */}
            {userInfo.autr === "ROLE-20251203-000004" &&
              userInfo.accntBlckStts !== "R" && (
                <AdvertiserDetail
                  userInfo={isModify ? localModifiedData : userInfo}
                  // 수정 데이터를 담기 위한 setter 전달
                  setModifiedData={setLocalModifiedData}
                  isModify={isModify}
                  handleInputBlur={handleInputBlur}
                />
              )}

            <div className="detail-row section-separator-top">
              <div className="detail-key">최근 로그인</div>
              <div className="detail-value">{userInfo.rcntLgnScsDt}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">징계 횟수</div>
              <div className="detail-value">{userInfo.pnltCnt}</div>
            </div>

            <div className="detail-row">
              <div className="detail-key">가입 일시</div>
              <div className="detail-value">{userInfo.crtDt}</div>
            </div>
          </div>

          <div className="btn-group">
            {/* 그 상태 코드가 N일 경우에만 출력 */}
            {!isModify ? (
              userInfo.accntBlckStts === "N" && (
                <>
                  <div className="penalty-options">
                    <label htmlFor="warning">경고</label>
                    <input
                      type="radio"
                      id="warning"
                      name="penalty-option"
                      className="option_item"
                      value="warning"
                      checked={selectedPenalty === "warning"}
                      onChange={handlePenaltyChange}
                    />

                    <label htmlFor="ban">정지</label>
                    <input
                      type="radio"
                      id="ban"
                      name="penalty-option"
                      className="option_item"
                      value="ban"
                      checked={selectedPenalty === "ban"}
                      onChange={handlePenaltyChange}
                    />

                    <button
                      className="penalty-btn control-btn"
                      onClick={handlePenaltySubmit}
                      disabled={isProcessing}
                    >
                      {isProcessing ? "징계 처리 중..." : "처리"}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="control-btn modify-btn"
                    onClick={() => {
                      setIsModify(true);
                    }}
                  >
                    수정
                  </button>
                </>
              )
            ) : (
              <>
                <button
                  type="button"
                  className="control-btn cancel-btn"
                  onClick={() => {
                    setIsModify(false);
                  }}
                >
                  취소
                </button>

                <button
                  type="button"
                  className="control-btn save-btn"
                  onClick={handleComplete}
                >
                  완료
                </button>
              </>
            )}

            {/* 광고주이고, 그 상태 코드가 P인 경우에만 출력 */}
            {userInfo.accntBlckStts === "P" && (
              <>
                <button
                  className="regist-yn-group-btn control-btn reject-btn"
                  data-action="reject"
                  onClick={() => openAlertHandler("REJECT")}
                  disabled={isProcessing || loading}
                >
                  {isProcessing ? "반려 처리 중..." : "가입 반려"}
                </button>
                <button
                  className="regist-yn-group-btn control-btn approve-btn"
                  data-action="approve"
                  onClick={() => openAlertHandler("APPROVE")}
                  disabled={isProcessing || loading}
                >
                  {isProcessing ? "승인 처리 중..." : "가입 승인"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <BlogAddressCrtfctn
        crtfctnModalRef={crtfctnModalRef}
        userInfo={userInfo}
        adminId={CURRENT_ADMIN_ID}
        onCrtfctnSuccess={handleCrtfctnSuccess} // 성공 콜백 함수
      />

      <Area
        areaRef={areaRef}
        // common?.doAndCityList
        cityList={userInfo.usrAr}
        onClose={() => {
          areaRef.current.close();
        }}
      />
    </>
  );
}
