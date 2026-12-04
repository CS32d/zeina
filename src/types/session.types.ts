/** One row of GET /auth/sessions, normalised leniently (swagger has no schema). */
export interface DeviceSession {
  id: string;
  device: string;
  kind: "desktop" | "mobile" | "tablet";
  ip: string;
  loginAt: string | null;
  isCurrent: boolean;
}
