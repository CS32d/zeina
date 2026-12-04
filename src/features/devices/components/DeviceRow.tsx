import { DeviceKindIcon } from "./DeviceKindIcon";
import type { DeviceSession } from "@/types/session.types";

function formatDate(value: string | null) {
  const d = value ? new Date(value) : null;

  if (!d || Number.isNaN(d.getTime())) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

interface Props {
  session: DeviceSession;
  busy: boolean;
  onRevoke: (session: DeviceSession) => void;
}

export function DeviceRow({ session, busy, onRevoke }: Props) {
  return (
    <tr>
      <td data-label="الجهاز">
        <span className="device-name">
          <DeviceKindIcon kind={session.kind} />
          {session.device}
        </span>
      </td>
      <td data-label="IP" dir="ltr" className="device-ip">
        {session.ip}
      </td>
      <td data-label="تاريخ تسجيل الدخول">{formatDate(session.loginAt)}</td>
      <td data-label="الحالة">
        {session.isCurrent ? (
          <span className="device-badge">الجهاز الحالي</span>
        ) : (
          "جلسة نشطة"
        )}
      </td>
      <td data-label="الإجراءات">
        {session.isCurrent ? (
          "—"
        ) : (
          <button
            type="button"
            className="device-logout"
            disabled={busy}
            onClick={() => onRevoke(session)}
          >
            تسجيل خروج
          </button>
        )}
      </td>
    </tr>
  );
}
