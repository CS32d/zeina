import { useState } from "react";

import { useRevokeOtherSessions, useRevokeSession, useSessions } from "@/hooks/useSessions";

import type { DeviceSession } from "@/types/session.types";

export function useDevicesPage() {
  const sessions = useSessions();
  const revoke = useRevokeSession();
  const revokeOthers = useRevokeOtherSessions();
  const [busyId, setBusyId] = useState<string | null>(null);

  function onRevoke(session: DeviceSession) {
    setBusyId(session.id);
    revoke.mutate(session.id, { onSettled: () => setBusyId(null) });
  }

  return { sessions, revoke, revokeOthers, busyId, onRevoke };
}
