import { DeviceRow } from "./DeviceRow";
import type { DeviceSession } from "@/types/session.types";

interface Props {
  sessions: DeviceSession[];
  busyId: string | null;
  onRevoke: (session: DeviceSession) => void;
}

export function DevicesTable({ sessions, busyId, onRevoke }: Props) {
  return (
    <table className="devices-table">
      <thead>
        <tr>
          <th>الجهاز</th>
          <th>IP</th>
          <th>تاريخ تسجيل الدخول</th>
          <th>الحالة</th>
          <th>الإجراءات</th>
        </tr>
      </thead>
      <tbody>
        {sessions.map((s) => (
          <DeviceRow
            key={s.id}
            session={s}
            busy={busyId === s.id}
            onRevoke={onRevoke}
          />
        ))}
      </tbody>
    </table>
  );
}
