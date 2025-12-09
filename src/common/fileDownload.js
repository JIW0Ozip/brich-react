import { API_PORT } from "./commonVariables";

//파일 다운로드, 사용법 ReportView.jsx 참고
export const handleFileDownload = (targetId, fileItem) => {
  const url = `${API_PORT}/file/${targetId}/${fileItem.flGrpId}/${fileItem.flId}`;

  const a = document.createElement("a");
  a.href = url;
  a.download = fileItem.flNm || "파일";
  a.click();
};
