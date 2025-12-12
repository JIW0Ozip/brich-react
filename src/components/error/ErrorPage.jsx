export function AccessDenied() {
  return (
    <div className="access-denied-container">
      <h2>접근 거부</h2>
      <p>이 페이지에 접근할 권한이 없습니다. 로그인 후 다시 시도해주세요.</p>
    </div>
  );
}
export function NotFound() {
  return (
    <div className="not-found-container">
      <h2>404 - 페이지를 찾을 수 없습니다</h2>
      <p>요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
    </div>
  );
}

export function ErrorPage({ message }) {
  return (
    <div className="error-page-container">
      <h2>오류 발생</h2>
      <p>
        {message || "알 수 없는 오류가 발생했습니다. 나중에 다시 시도해주세요."}
      </p>
    </div>
  );
}
