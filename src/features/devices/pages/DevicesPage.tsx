import { useState } from "react";
import { Navigate } from "react-router";

import {
  useRevokeOtherSessions,
  useRevokeSession,
  useSessions,
} from "@/hooks/useSessions";
import { getApiErrorMessage } from "@/services/api-error";
import { useAuthStore } from "@/stores/auth.store";
import type { DeviceSession } from "@/types/session.types";

import { DevicesTable } from "../components/DevicesTable";
import "../styles/devices.css";

function DevicesContent() {
  const sessions = useSessions();
  const revoke = useRevokeSession();
  const revokeOthers = useRevokeOtherSessions();
  const [busyId, setBusyId] = useState<string | null>(null);

  function onRevoke(session: DeviceSession) {
    setBusyId(session.id);
    revoke.mutate(session.id, { onSettled: () => setBusyId(null) });
  }

  return (
    <section dir="rtl" className="devices-page">
      <div className="devices-container">
        <h1>الأجهزة المتصلة</h1>

        {sessions.isPending && <p role="status">جاري التحميل...</p>}

        {sessions.isError && (
          <div role="alert">
            <p>{getApiErrorMessage(sessions.error)}</p>
            <button type="button" onClick={() => void sessions.refetch()}>
              إعادة المحاولة
            </button>
          </div>
        )}

        {sessions.data && sessions.data.length === 0 && (
          <p>لا توجد أجهزة متصلة.</p>
        )}

        {sessions.data && sessions.data.length > 0 && (
          <DevicesTable
            sessions={sessions.data}
            busyId={busyId}
            onRevoke={onRevoke}
          />
        )}

        {sessions.data && sessions.data.some((s) => !s.isCurrent) && (
          <button
            type="button"
            className="device-logout"
            disabled={revokeOthers.isPending}
            onClick={() => revokeOthers.mutate()}
          >
            تسجيل الخروج من باقي الأجهزة
          </button>
        )}

        {revoke.isError && (
          <p role="alert" className="devices-error">
            {getApiErrorMessage(revoke.error)}
          </p>
        )}
      </div>
    </section>
  );
}

export default function DevicesPage() {
  const user = useAuthStore((s) => s.user);
  const ok = useAuthStore((s) => s.isAuthenticated);

  if (!ok || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return <DevicesContent key={user.id} />;
}
