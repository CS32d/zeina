import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type { DeviceSession } from "@/types/session.types";

type Raw = Record<string, unknown>;

const str = (...values: unknown[]) => {
  for (const v of values) {
    if (typeof v === "string" && v.trim()) return v.trim();
    if (typeof v === "number") return String(v);
  }
  return "";
};

function kindOf(ua: string): DeviceSession["kind"] {
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/iphone|android.*mobile|mobile/i.test(ua)) return "mobile";
  if (/android/i.test(ua)) return "tablet";
  return "desktop";
}

function browserOf(ua: string) {
  if (/Edg(e|A|iOS)?\//.test(ua)) return "Edge";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/Firefox\/|FxiOS/.test(ua)) return "Firefox";
  if (/Chrome\/|CriOS/.test(ua)) return "Chrome";
  if (/Safari\/|Version\//.test(ua)) return "Safari";
  return "";
}

function osOf(ua: string) {
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  if (/Windows/.test(ua)) return "Windows";
  if (/Mac OS X|Macintosh/.test(ua)) return "macOS";
  if (/CrOS/.test(ua)) return "ChromeOS";
  if (/Linux/.test(ua)) return "Linux";
  return "";
}

/** "Mozilla/5.0 (Windows NT ...) ... Chrome/158" -> "Chrome على Windows". */
export function deviceNameFromUserAgent(ua: string) {
  const browser = browserOf(ua);
  const os = osOf(ua);

  if (browser && os) return `${browser} على ${os}`;

  return browser || os || "جهاز غير معروف";
}

/** Real sample: ipAddress comes as "::ffff:100.64.0.8". */
export function cleanIp(ip: string) {
  return ip.replace(/^::ffff:/i, "") || "—";
}

/** Mapper locked to a real GET /auth/sessions sample (deviceType holds a raw User-Agent). */
export function normalizeSession(raw: Raw): DeviceSession {
  const ua = str(raw.deviceType, raw.userAgent, raw.device, raw.deviceName);

  return {
    id: str(raw.id, raw.sessionId),
    device: deviceNameFromUserAgent(ua),
    kind: kindOf(ua),
    ip: cleanIp(str(raw.ipAddress, raw.ip)),
    loginAt: str(raw.loginTime, raw.loginAt, raw.createdAt) || null,
    isCurrent: raw.isCurrent === true,
  };
}

export const sessionsService = {
  async list(signal?: AbortSignal) {
    const { data } = await api.get<ApiResponse<unknown>>("/auth/sessions", {
      signal,
    });
    const body = data.data as unknown;
    const rows = Array.isArray(body)
      ? body
      : Array.isArray((body as { sessions?: unknown })?.sessions)
        ? (body as { sessions: unknown[] }).sessions
        : [];

    return rows
      .filter((r): r is Raw => typeof r === "object" && r !== null)
      .map(normalizeSession);
  },

  /** DELETE /auth/sessions/{id} (wired, never called against the live API in testing). */
  async revoke(id: string) {
    await api.delete(`/auth/sessions/${encodeURIComponent(id)}`);
  },

  /** POST /auth/logout-others (wired, never called against the live API in testing). */
  async revokeOthers() {
    await api.post("/auth/logout-others");
  },
};
