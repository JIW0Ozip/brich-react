import { useContext, useEffect, useRef } from "react";
import "./ManageApp.Module.css";
import { UserContext } from "../../contexts/UserContext";
import "../../styles/blog/manage.css";
import LoginApp from "../user/LoginApp";
import { AccessDenied } from "../error/ErrorPage";
import { VerifyModal } from "../../ui/Modal";

export default function ManageApp() {
  const { login, user } = useContext(UserContext);
  const verifyModalRef = useRef(null);
  console.log(user);
  useEffect(() => {
    const token = localStorage.getItem("_token_");
    if (token && !user) {
      login();
    }
  }, [user, login]);
  return (
    <>
      {user ? (
        user?.blgAddrs ? (
          <Manage />
        ) : (
          <Verify modalRef={verifyModalRef} />
        )
      ) : (
        <AccessDenied />
      )}
      <VerifyModal modalRef={verifyModalRef} />
    </>
  );
}

export function Manage() {
  return (
    <>
      <div className="manage-container">
        <div className="header-title">포스팅 관리</div>
        <div className="table-container">
          <table className="table table-bordered table-hover dt-responsive">
            <thead>
              <tr>
                <th>제출일</th>
                <th>제목</th>
                <th>캠페인 제목</th>
                <th>상태</th>
                <th>반려사유</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                {/* <td class="center">${post.pstSbmtDt}</td> */}
                <td>
                  <a href="${post.pstUrl}" target="_blank">
                    {/* ${post.pstTitle} */}
                  </a>
                </td>
                {/* <td>${post.cmpnTitle}</td> */}
                <td className="center">
                  <span className="status status-pending">제출 전</span>

                  <span className="status status-review">검토중</span>

                  <span className="status status-rejected">반려</span>

                  <span className="status status-approved">승인</span>

                  <span className="status status-unknown">-</span>
                </td>

                <td className="center">
                  <button
                    className="btn-reason"
                    data-id="${post.cmpnPstAdptId}"
                  >
                    반려 내용 보기
                  </button>
                </td>
              </tr>

              <tr>
                <td colSpan="5" className="no-data">
                  표시할 캠페인 없음
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div id="reason-modal" className="modal">
          <div className="modal-content">
            <h3>
              반려사유<span className="close right-align">&times;</span>
            </h3>
            <div id="reason-detail"></div>
          </div>
        </div>
      </div>
    </>
  );
}

function Verify({ modalRef }) {
  return (
    <div className="verification-container">
      <div className="title">블로그 인증</div>
      <div className="verification-content">블로그 등록이 필요합니다.</div>
      <div className="verification-content">블로그 등록을 진행해주세요.</div>
      <button id="verify-btn" onClick={() => modalRef?.current?.open()}>
        등록하기
      </button>
      {/* VerifyModal is rendered by ManageApp with the same modalRef */}
    </div>
  );
}
