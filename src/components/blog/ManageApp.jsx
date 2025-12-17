import { useContext, useEffect, useRef, useState } from "react";
import "./ManageApp.Module.css";
import { UserContext } from "../../contexts/UserContext";
import "../../styles/blog/manage.css";
import LoginApp from "../user/LoginApp";
import { AccessDenied } from "../error/ErrorPage";
import { PostRejectReasonModal, VerifyModal } from "../../ui/Modal";
import { fetchBlogInfo, fetchBlogManagePosts } from "../../http/blog/blogFetch";
import { Link } from "react-router-dom";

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
  const { user } = useContext(UserContext);
  const [postList, setPostList] = useState([]);
  const [blogInfo, setBlogInfo] = useState(null);
  const modalRef = useRef(null);
  useEffect(() => {
    const campaignPost = async () => {
      const postList = await fetchBlogManagePosts(user.usrId);
      console.log("postList:", postList);
      setPostList(postList);
    };
    campaignPost();
  }, []);

  useEffect(() => {
    const blogInfo = async () => {
      const info = await fetchBlogInfo(user.usrId);
      console.log("blogInfo:", info);
      setBlogInfo(info);
    };
    blogInfo();
  }, [user.usrId]);

  return (
    <>
      <div className="manage-container">
        <div className="header-title">포스팅 관리</div>
        <div className="blog-info-container">
          <div className="info-box">
            <Link className="blog-link" to={blogInfo?.blgAddrs}>
              {blogInfo?.nm}님의 블로그
            </Link>
          </div>
          {blogInfo?.ttlVstrCnt ? (
            <div className="info-box">
              <div>총 방문자 수</div>{" "}
              <div className="info-data">{blogInfo?.ttlVstrCnt}</div>
            </div>
          ) : (
            <div className="info-box">
              {" "}
              <div>총 방문자 수 </div> <div>비공개</div>
            </div>
          )}
          {blogInfo?.blgNghbrCnt ? (
            <div className="info-box">
              <div>서로이웃 수</div>{" "}
              <div className="info-data">{blogInfo?.blgNghbrCnt}</div>
            </div>
          ) : (
            <div className="info-box">
              서로이웃 수 <div className="info-data">비공개 </div>{" "}
            </div>
          )}
          {blogInfo?.scrapCnt ? (
            <div className="info-box">
              스크랩 수 <div className="info-data">{blogInfo?.scrapCnt}회</div>
            </div>
          ) : (
            <div className="info-box">
              <div>스크랩 수</div>
              <div className="info-data">비공개</div>
            </div>
          )}
        </div>

        <div className="manage-table-container">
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
              {postList?.length > 0 ? (
                postList.map((post) => (
                  <tr key={post.cmpnPstAdptId}>
                    <td>{post.pstSbmtDt}</td>
                    <td>
                      <Link to={post.pstUrl} target="_blank">
                        {post.pstTitle}
                      </Link>
                    </td>
                    <td>{post.cmpnTitle}</td>
                    <td className="center">
                      {post.pstSttsCd === "6001" && (
                        <span className="status status-pending">제출 전</span>
                      )}
                      {post.pstSttsCd === "6002" && (
                        <span className="status status-review">검토중</span>
                      )}
                      {post.pstSttsCd === "6003" && (
                        <span className="status status-rejected">반려</span>
                      )}
                      {post.pstSttsCd === "6004" && (
                        <span className="status status-approved">승인</span>
                      )}
                      {post.pstSttsCd === null && (
                        <span className="status status-unknown">-</span>
                      )}
                    </td>

                    <td className="center">
                      {post.hasReturn && (
                        <button
                          className="btn-reason"
                          onClick={() => modalRef.current.open(post.postId)}
                        >
                          반려 내용 보기
                        </button>
                      )}
                    </td>

                    <PostRejectReasonModal
                      modalRef={modalRef}
                      postId={post.cmpnPstAdptId}
                    />
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">
                    표시할 캠페인 없음
                  </td>
                </tr>
              )}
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
