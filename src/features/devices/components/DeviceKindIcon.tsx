import { Monitor, Smartphone, Tablet } from "lucide-react";

import type { DeviceSession } from "@/types/session.types";

export function DeviceKindIcon({ kind }: { kind: DeviceSession["kind"] }) {
  const Icon =
    kind === "mobile" ? Smartphone : kind === "tablet" ? Tablet : Monitor;

  return <Icon size={22} aria-hidden="true" />;
}
