import "../../styles/blog/dashboard.css";

export default function DashboardApp() {
  return (
    <div class="dashboard-container">
      <div class="title">Dashboard</div>

      <div class="grid">
        <div class="dashboard-section campaign-section">
          <div class="dashboard-title">마감임박 캠페인</div>
          <div class="dashboard-detail">
            곧 마감되는 캠페인이에요! 서둘러 신청하세요.
          </div>
          <table class="expire-table table">
            <tbody id="expire-table-body">
              <div items="${list.list}" var="recommend" varStatus="status">
                <tr class="expire-row" data-index="${status.index}">
                  <td>
                    <a
                      href="/campaigndetail/${recommend.cmpnId}"
                      class="btn-view"
                    ></a>
                  </td>
                  <td class="expire">마감일 전</td>
                  <td class="right-align">원</td>
                </tr>
              </div>
              <tr>
                <td colspan="6" class="no-data">
                  표시할 캠페인 없음
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="dashboard-section campaign-section">
          <div class="dashboard-title">추천 캠페인</div>
          <div class="dashboard-detail">채택 확률이 높은 캠패인입니다!</div>
          <table class="recommend-table table">
            <tbody id="recommend-table-body">
              <c:choose>
                <c:when test="${not empty recommended}">
                  <c:forEach items="${recommended}" var="c" varStatus="status">
                    <tr class="recommend-row" data-index="${status.index}">
                      <td>
                        <a
                          href="/campaigndetail/${c.cmpnId}"
                          class="btn-view"
                        ></a>
                      </td>
                      <td class="right-align">원</td>
                    </tr>
                  </c:forEach>
                </c:when>
                <c:otherwise>
                  <tr>
                    <td colspan="6" class="no-data">
                      표시할 캠페인 없음
                    </td>
                  </tr>
                </c:otherwise>
              </c:choose>
            </tbody>
          </table>

          <jsp:include page="/WEB-INF/views/layout/paginator-simple.jsp">
            <jsp:param name="havePrevPageGroup" value="true" />
            <jsp:param name="pageNo" value="1" />
            <jsp:param name="haveNextPageGroup" value="true" />
          </jsp:include>
        </div>
        <div class="dashboard-section golden-keyword-section">
          <div class="section-header">
            <div class="dashboard-title">핵심 황금 키워드</div>
          </div>
          <div class="dashboard-detail">
            추천 키워드 중 경쟁률이 낮고, 상위 노출 가능성이 높음
          </div>
          <canvas id="bubbleChart"></canvas>
        </div>
        <div class="dashboard-section blog-index-section">
          <div class="section-header">
            <div class="dashboard-title">내 블로그 지수</div>

            <button
              id="blog-index-detail"
              data-user-id="${sessionScope.__LOGIN_USER__.usrId}"
              class="dashboard-detail-btn"
            >
              자세히 보기
            </button>
          </div>
          <div class="dashboard-detail">
            ※블로그 지수는 포스트 등록 후 5일 후 집계됩니다.
          </div>
          <div id="blog-index-modal" class="modal">
            <div class="modal-content">
              <span class="close">&times;</span>
              <h3>블로그 상세 통계 </h3>

              <div class="table-container">
                <table id="blog-detail-table" border="1">
                  <thead></thead>
                  <tbody></tbody>
                </table>
              </div>
            </div>
          </div>
          <div>
            {/* 현재 블로그 지수: <span class="blog-index">${currentIndex}</span> */}
          </div>
          <canvas id="blogIndexChart"></canvas>
        </div>
        <div class="dashboard-title">
          <div class="section-header">신청한 캠페인</div>
          <div class="dashboard-detail">내가 신청한 캠페인 목록</div>

          <div class="applied-list" data-page-size="4" data-max-pages="4">
            <div class="flex-column js-applied-items">
              <c:choose>
                <c:when test="${not empty campaignList}">
                  <c:forEach items="${campaignList}" var="campaignList">
                    <a href="/campaigndetail/${campaignList.cmpnId}">
                      <div class="flex-row submit-area">
                        <c:if test="${not empty campaignList.fileVoList[0].flPth}">
                          <img
                            class="cmpn-image cmpn-image1"
                            src=" /file/1234/${campaignList.flGrpId}/${campaignList.fileVoList[0].flId}"
                          />
                        </c:if>
                        <c:if test="${empty campaignList.fileVoList[0].flPth}">
                          <img
                            class="cmpn-image cmpn-image1"
                            src=" /img/logo.png"
                          />
                        </c:if>{" "}
                        <div class="flex-column submit-title-area">
                          <div class="submit-lo">
                            {/* ${campaignList.parentArea} */}
                          </div>
                          <div class="submit-title">
                            {/* ${campaignList.cmpnTitle} */}
                          </div>
                        </div>
                        <div class="submit-stts">채택 전</div>
                      </div>
                    </a>
                  </c:forEach>
                </c:when>
                <c:otherwise>
                  <div class="no-data">표시할 캠페인 없음</div>
                </c:otherwise>
              </c:choose>
            </div>

            <div class="applied-page-nav">
              <button type="button" class="applied-prev" aria-label="이전">
                ‹
              </button>
              <span class="applied-page-indicator">
                <b class="applied-page-now">1</b> /{" "}
                <span class="applied-page-total">1</span>
              </span>
              <button type="button" class="applied-next" aria-label="다음">
                ›
              </button>
            </div>
          </div>
        </div>
        <div class="dashboard-section daily-visitor-section">
          <div class="section-header">
            <div class="dashboard-title">나의 블로그 방문자 수</div>
          </div>

          <div id="total-visitor">
            총 방문자 수{" "}
            <span>
              <fmt:formatNumber value="${totalVisitor}" pattern="#,###" />
            </span>
          </div>
          <div id="total-visitor-modal" class="modal">
            <div class="modal-content">
              <span class="close">&times;</span>
              <h3>블로그 상세 통계 </h3>

              <div class="table-container"></div>
            </div>
          </div>
          <span class="sub-info">▲ 2.1% 지난 주 대비</span>
          <canvas id="dailyVisitorChart"></canvas>
        </div>
        // 블로그 지수 const labels = [
        {/* <c:forEach items="${index}" var="row" varStatus="st">
					"${row.statDt}"<c:if test="${!st.last}">,</c:if>
				</c:forEach> */}
        ];
      </div>
    </div>
  );
}
