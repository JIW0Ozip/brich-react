// AccountInfo.jsx
import { useContext, useEffect, useState, useRef } from "react";
import { UserContext } from "../../contexts/UserContext";
import {
  fetchGetAccountInfo,
  fetchUpdateAccountInfo,
} from "../../http/user/userFetch";
import { Area } from "../../ui/Modal.jsx";
import { useDispatch, useSelector } from "react-redux";
import { actionTypes } from "../../store/redux/AreaReduxStore";
import CategoryCheckbox from "../user/CategoryCheckbox";

export default function AccountInfo() {
  const { user } = useContext(UserContext);
  const [userInfo, setUserInfo] = useState(null);
  const [common, setCommon] = useState(null);
  const [showCategoryReset, setShowCategoryReset] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const areaRef = useRef();
  const checkedCity = useSelector((store) => store.area);
  const dispatcher = useDispatch();

  useEffect(() => {
    let isMounted = true;

    (async () => {
      //  초기화
      dispatcher({ type: actionTypes.AREA_CLEAN });

      // 대기
      await new Promise((resolve) => setTimeout(resolve, 50));

      if (!isMounted) return;

      const data = await fetchGetAccountInfo();
      setUserInfo(data.userInfo);
      setCommon(data.common);

      // 기존 카테고리 설정
      if (data.userInfo.categoryList) {
        setSelectedCategories(
          data.userInfo.categoryList.map((cat) => cat.cdId)
        );
      }

      // 기존 지역 설정
      if (data.userInfo.areaList && data.userInfo.areaList.length > 0) {
        // 한 번에 최대 3개까지만 추가
        const areasToAdd = data.userInfo.areaList.slice(0, 3);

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

  const handleCategoryChange = (categories) => {
    setSelectedCategories(categories);
  };

  const onCategoryResetClick = () => {
    setShowCategoryReset(!showCategoryReset);
  };

  const onAreaResetClick = () => {
    areaRef.current.open();
  };

  const onModifyConfirm = async () => {
    const formData = new FormData();

    // 카테고리 추가
    selectedCategories.forEach((categoryId) => {
      formData.append("cdIdList", categoryId);
    });

    // 지역 추가 (현재 Redux에 있는 지역들)
    checkedCity.forEach((city) => {
      formData.append("area", city.id);
    });

    try {
      const result = await fetchUpdateAccountInfo(formData);

      if (result) {
        alert("수정이 완료되었습니다.");
        // 여러 번 초기화
        for (let i = 0; i < 5; i++) {
          dispatcher({ type: actionTypes.AREA_CLEAN });
        }
        window.location.reload();
      }
    } catch (err) {
      console.error("수정 오류:", err);
      alert("수정에 실패했습니다.");
    }
  };

  if (!userInfo || !isInitialized) return <div></div>;

  return (
    <>
      <div className="account-info-wrapper">
        <div className="account-info-container">
          <div className="account-info-item">
            <div className="item-title space">이름</div>
            <input
              className="item-content"
              value={userInfo.userVO?.nm || ""}
              disabled
            />
          </div>

          <div className="account-info-item">
            <div className="item-title space">아이디</div>
            <input
              className="item-content"
              value={userInfo.userVO?.logId || ""}
              disabled
            />
          </div>

          <div className="account-info-item">
            <div className="item-title space">이메일</div>
            <input
              className="item-content"
              value={userInfo.userVO?.eml || ""}
              disabled
            />
          </div>

          {user?.autr === "ROLE-20251203-000004" && (
            <div className="account-info-item">
              <div className="item-title space p">상호명</div>
              <input
                className="item-content"
                value={userInfo.userVO?.cmpny || ""}
                disabled
              />
            </div>
          )}

          {user?.autr !== "ROLE-20251203-000004" && (
            <>
              <div className="account-select-item">
                <div className="category-box">
                  <div className="item-title space">카테고리</div>
                  <div className="select-list">
                    {userInfo.categoryList?.map((category) => (
                      <div key={category.cdId} className="select-list-item">
                        {category.cdNm}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="category-reset" onClick={onCategoryResetClick}>
                  카테고리 재설정
                </div>
              </div>

              <div
                className="category-checkbox-wrapper"
                style={{ display: showCategoryReset ? "block" : "none" }}
              >
                <CategoryCheckbox
                  onCategoryChange={handleCategoryChange}
                  initialCategories={selectedCategories}
                />
              </div>

              <div className="account-select-item">
                <div className="area-box">
                  <div className="item-title space p">지역</div>
                  <div className="select-list area-preview-list">
                    {checkedCity?.map((area) => (
                      <div key={area.id} className="select-list-item">
                        {area.name}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="area-reset" onClick={onAreaResetClick}>
                  지역 재설정
                </div>
              </div>

              <div className="modify-confirm" onClick={onModifyConfirm}>
                확인
              </div>
            </>
          )}
        </div>
      </div>

      {user?.autr !== "ROLE-20251203-000004" && (
        <Area
          areaRef={areaRef}
          cityList={common?.doAndCityList}
          onClose={() => {
            areaRef.current.close();
          }}
        />
      )}
    </>
  );
}
