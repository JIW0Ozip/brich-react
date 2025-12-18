import { API_PORT } from "../../common/commonVariables.js";

async function request(path, options = {}) {
  const token = localStorage.getItem("_token_");
  const url = path.startsWith("http") ? path : `${API_PORT}${path}`;

  // ✅ 이 경로들은 "무조건 JSON"이 와야 정상인 API라고 가정
  const shouldBeJson =
    path.startsWith("/api/") || path.startsWith("/orders/") || path.startsWith("/confirm");

  const headers = {
    Accept: "application/json", // ✅ JSON 응답 유도
    ...(options.headers || {}),
    ...(token ? { Authorization: token } : {}),
  };

  const hasBody = options.body !== undefined && options.body !== null;
  if (hasBody && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

  const res = await fetch(url, {
    ...options,
    headers,
    // ✅ 세션/쿠키 쓰는 구조면 안전하게 기본 include 권장
    credentials: options.credentials ?? "include",
  });

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  // ✅ 여기서 JSON이 아니면 텍스트로 읽기
  const payload = isJson
    ? await res.json().catch(() => null)
    : await res.text().catch(() => "");

  // ✅ 상태코드가 실패면 에러
  if (!res.ok) {
    const msg =
      (payload && typeof payload === "object" && JSON.stringify(payload)) ||
      payload ||
      `요청 실패 (${res.status})`;
    throw new Error(msg);
  }

  // ✅ "API인데 JSON이 아니라면" (로그인 HTML / 에러 HTML) => 강제로 에러 처리
//   if (shouldBeJson && !isJson) {
//     const snippet = typeof payload === "string" ? payload.slice(0, 200) : String(payload);
//     throw new Error(`API 응답이 JSON이 아닙니다(HTML/Redirect 가능). 응답 일부: ${snippet}`);
//   }

  // ✅ 기존 너의 body 래핑 호환
  if (payload && typeof payload === "object" && "body" in payload) return payload.body;
  return payload ?? true;
}

export const fetchSubscribePayPage = async () => {
  return await request(`/api/v1/pay/subscribeInfo`, { method: "POST" });
};

export async function fetchBlgrPayInfo(cdId) {
  if (!cdId) throw new Error("cdId가 없습니다.");
  return await request(`/api/pay/blgr/${cdId}`, { method: "GET" });
}

export async function fetchAdvPayInfo(cmpnId) {
  if (!cmpnId) throw new Error("cmpnId가 없습니다.");
  return await request(`/api/pay/adv/${cmpnId}`, { method: "GET" });
}

export async function fetchPrepay({ orderId, orderName, price, cdId = null, cmpnId = null }) {
  if (!orderId) throw new Error("orderId가 없습니다.");
  if (!orderName) throw new Error("orderName이 없습니다.");
  if (price === undefined || price === null || Number(price) <= 0)
    throw new Error("price가 올바르지 않습니다.");

  return await request(`/api/pay/orders/prepay`, {
    method: "POST",
    body: JSON.stringify({
      orderId,
      orderName,
      price: String(price),
      cdId,
      cmpnId,
    }),
  });
}

export async function fetchConfirmPayment({ paymentKey, orderId, amount }) {
  if (!paymentKey) throw new Error("paymentKey가 없습니다.");
  if (!orderId) throw new Error("orderId가 없습니다.");
  if (amount === undefined || amount === null || Number(amount) <= 0)
    throw new Error("amount가 올바르지 않습니다.");

  return await request(`/confirm`, {
    method: "POST",
    body: JSON.stringify({
      paymentKey,
      orderId,
      amount: String(amount),
    }),
  });
}

export async function fetchSubscribePayAdd() {
  const token = localStorage.getItem("_token_");

  const res = await fetch(`${API_PORT}/api/v1/pay/subscribe/add`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: token } : {}),
      "Content-Type": "application/json",
    },
    // 쿠키 기반이면 아래 주석 해제
    // credentials: "include",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`subscribe/add failed: ${res.status} ${text}`);
  }

  // AjaxResponse { body: ... } 라고 가정
  const data = await res.json();
  return data.body; // commonCodeVoList (int) 반환
}

export async function fetchCampaignPayInfoSave({
  rcrtStrtDt,
  prgrssDrtn,
  rcrtEndDt,
  pstEndDt,
  cmpnId,
}) {
  const token = localStorage.getItem("_token_");

  const res = await fetch(`${API_PORT}/api/v1/pay/adv/pay/InfoSave`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `${token}` } : {}), 
    },
    credentials: "include", // 세션/쿠키도 같이 쓰는 구조면 유지
    body: JSON.stringify({
      rcrtStrtDt,
      prgrssDrtn,
      rcrtEndDt,
      pstEndDt,
      cmpnId,
    }),
  });

  // 실패면 에러 뱉기
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`pay/InfoSave failed: ${res.status} ${text}`);
  }

  // AjaxResponse { body: ... } 라고 가정
  const data = await res.json();
  return data.body;
}

