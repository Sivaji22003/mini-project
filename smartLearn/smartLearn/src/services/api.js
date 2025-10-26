// src/services/api.js

// 1) Use env if present, else fall back to Vite dev proxy (/api)
const RAW = import.meta.env.VITE_API_BASE_URL || "";     // e.g. http://localhost:8080
const API_BASE = RAW.replace(/\/$/, "");                 // trim trailing slash

function buildUrl(path) {
  if (!path.startsWith("/")) path = `/${path}`;
  if (API_BASE) return `${API_BASE}${path}`;             // direct backend (env)
  return path.startsWith("/api") ? path : `/api${path}`; // dev proxy
}

// 2) Generic fetch with JSON handling, credentials, and timeout
async function api(path, { method = "GET", body, headers, timeout = 15000, ...rest } = {}) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  const opts = {
    method,
    credentials: "include",                 // cookies/sessions if you use them
    headers: { "Content-Type": "application/json", ...(headers || {}) },
    signal: controller.signal,
    ...rest,
  };
  if (body !== undefined) opts.body = typeof body === "string" ? body : JSON.stringify(body);

  const res = await fetch(buildUrl(path), opts).catch((e) => {
    clearTimeout(id);
    throw new Error(`Network error: ${e.message || e}`);
  });
  clearTimeout(id);

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
}

// 3) Convenience methods
export const get  = (p, o) => api(p, { ...o, method: "GET" });
export const post = (p, b, o) => api(p, { ...o, method: "POST", body: b });
export const put  = (p, b, o) => api(p, { ...o, method: "PUT", body: b });
export const del  = (p, o) => api(p, { ...o, method: "DELETE" });

// 4) Specific helpers if you like (wrap your endpoints)
export const fetchCourses = () => get("/api/courses"); // works with proxy OR env base
// export const enroll = (courseId, userId) => post(`/api/enrollments/${courseId}`, { userId });

// 5) Optional health check
export async function health() {
  for (const p of ["/health", "/actuator/health", "/api/health"]) {
    try { await get(p); return { ok: true, path: p }; } catch {}
  }
  return { ok: false };
}
