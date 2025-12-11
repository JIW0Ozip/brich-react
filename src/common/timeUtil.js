export const formatTimeAgo = (isoDateTime) => {
  if (!isoDateTime) return "";

  const now = new Date();
  const dateTime = new Date(isoDateTime);

  // 밀리초를 초로 변환
  const seconds = Math.floor((now - dateTime) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  // 1분 미만
  if (seconds < 60) {
    return "방금 전";
  }

  // 1시간 미만
  if (minutes < 60) {
    return `${minutes}분 전`;
  }

  // 24시간 미만
  if (hours < 24) {
    return `${hours}시간 전`;
  }

  // 7일 미만
  if (days < 7) {
    return `${days}일 전`;
  }

  // 7일 이상
  const thisYear = now.getFullYear();
  const targetYear = dateTime.getFullYear();

  // 같은 해
  if (thisYear === targetYear) {
    const month = String(dateTime.getMonth() + 1).padStart(2, "0");
    const day = String(dateTime.getDate()).padStart(2, "0");
    return `${month}월 ${day}일`;
  }

  // 다른 해
  const year = dateTime.getFullYear();
  const month = String(dateTime.getMonth() + 1).padStart(2, "0");
  const day = String(dateTime.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
};
