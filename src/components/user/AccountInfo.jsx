export default function AccountInfo() {
  return (
    <div class="account-info-wrapper">
      <div class="account-info-container">
        <div class="account-info-item">
          <div class="item-title space">이름</div>
          <input class="item-content" value="${userInfo.userVO.nm}" disabled />
        </div>
        <div class="account-info-item">
          <div class="item-title space">아이디</div>
          <input
            class="item-content"
            value="${userInfo.userVO.logId}"
            disabled
          />
        </div>
        <div class="account-info-item">
          <div class="item-title space">이메일</div>
          <input
            class="item-content"
            value="${userInfo.userVO.eml }"
            disabled
          />
        </div>
        <c:if test="${sessionScope.__LOGIN_USER__.autr eq 1004 }">
          <div class="account-info-item">
            <div class="item-title space p">상호명</div>
            <input
              class="item-content"
              value="${userInfo.userVO.cmpny}"
              disabled
            />
          </div>
        </c:if>
        <c:if test="${sessionScope.__LOGIN_USER__.autr ne 1004 }">
          <div class="account-select-item">
            <div class="category-box">
              <div class="item-title space">카테고리</div>

              <div class="select-list">
                <c:forEach items="${userInfo.categoryList}" var="category">
                  {/* <div class="select-list-item">${category.cdNm}</div> */}
                </c:forEach>
              </div>
            </div>
            <div
              class="category-reset"
              data-user-categories="<c:forEach items='${userInfo.categoryList}' var='cat' varStatus='status'>${cat.cdId}<c:if test='${!status.last}'>,</c:if></c:forEach>"
            >
              카테고리 재설정
            </div>
          </div>

          <div class="category-checkbox-wrapper" style="display: none;">
            <div class="category-checkbox-list">
              <c:forEach items="${common.categoryList}" var="item" begin="1">
                <div class="category-checkbox-item">
                  <input
                    type="checkbox"
                    name="category-check"
                    id="cat-${item.cdId}"
                    data-category-code="${item.cdId}"
                    value="${item.cdId}"
                  />
                  {/* <label for="cat-${item.cdId}">${item.cdNm}</label> */}
                </div>
              </c:forEach>
            </div>
          </div>
        </c:if>
        <c:if test="${sessionScope.__LOGIN_USER__.autr ne 1004 }">
          <div class="account-select-item">
            <div class="area-box">
              <div class="item-title space p">지역</div>
              <div class="select-list area-preview-list">
                <c:forEach items="${userInfo.areaList}" var="area">
                  {/* <div class="select-list-item">${area.cdNm}</div> */}
                </c:forEach>
              </div>
            </div>
            <div class="area-reset">지역 재설정</div>
          </div>
        </c:if>
        <c:if test="${sessionScope.__LOGIN_USER__.autr ne 1004}">
          <div class="modify-confirm">확인</div>
        </c:if>
      </div>
    </div>
  );
}
