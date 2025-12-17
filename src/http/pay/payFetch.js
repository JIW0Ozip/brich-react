import { API_PORT } from "../../common/commonVariables.js";

async function request(path, options = {}) {
  const token = localStorage.getItem("_token_");
  const url = path.startsWith("http") ? path : `${API_PORT}${path}`;

  const headers = {
    ...(options.headers || {}),
    ...(token ? { Authorization: token } : {}),
  };

  const hasBody = options.body !== undefined && options.body !== null;
  if (hasBody && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await res.json().catch(() => null) : await res.text().catch(() => "");

  if (!res.ok) {
    const msg =
      (payload && typeof payload === "object" && JSON.stringify(payload)) ||
      payload ||
      `요청 실패 (${res.status})`;
    throw new Error(msg);
  }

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
  if (price === undefined || price === null || Number(price) <= 0) throw new Error("price가 올바르지 않습니다.");

  return await request(`/orders/prepay`, {
    method: "POST",
    credentials: "include", // ✅ 세션 유지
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
  if (amount === undefined || amount === null || Number(amount) <= 0) throw new Error("amount가 올바르지 않습니다.");

  return await request(`/confirm`, {
    method: "POST",
    credentials: "include", // ✅ 세션 유지
    body: JSON.stringify({
      paymentKey,
      orderId,
      amount: String(amount),
    }),
  });
}
