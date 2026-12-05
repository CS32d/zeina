import { getApiErrorMessage } from "@/services/api-error";

import { DevicesTable } from "../components/DevicesTable";

import { useDevicesPage } from "../hooks/useDevicesPage";

export function DevicesContent() {
  const { sessions, revoke, revokeOthers, busyId, onRevoke } = useDevicesPage();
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
