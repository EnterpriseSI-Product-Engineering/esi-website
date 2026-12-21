// Client for the EnterpriseSI backend. The access token lives in memory only; the httpOnly
// refresh cookie (set by the backend) restores it after a page reload.
const BASE = process.env.NEXT_PUBLIC_API_URL;

let token = null;
let refreshing = null;

export const setToken = (t) => {
  token = t;
};

export function refresh() {
  refreshing ??= fetch(`${BASE}/auth/refresh`, { method: "POST", credentials: "include" })
    .then(async (r) => (token = r.ok ? (await r.json()).data.accessToken : null))
    .catch(() => (token = null))
    .finally(() => (refreshing = null));
  return refreshing;
}

export async function api(path, { method = "GET", body, auth = true } = {}) {
  const call = () =>
    fetch(BASE + path, {
      method,
      credentials: "include",
      headers: { ...(body && { "Content-Type": "application/json" }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });
  let res = await call().catch(() => null);
  if (res?.status === 401 && auth && (await refresh())) res = await call().catch(() => null);
  const json = (await res?.json().catch(() => null)) ?? {};
  return { ok: !!res?.ok, status: res?.status, data: json.data, error: json.message, json };
}

// Restores the session (via the refresh cookie) and returns the signed-in user, or null.
export async function getSession() {
  const r = await api("/auth/profile");
  return r.ok ? r.data : null;
}

export async function logout() {
  await api("/auth/logout", { method: "POST" });
  token = null;
}
