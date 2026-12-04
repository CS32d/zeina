import { useEffect } from "react";
import type { ReactNode } from "react";

import { useAuthStore } from "@/stores/auth.store";
import { restoreSession } from "../restoreSession";

/**
 * Holds the app back while the session is restored after a refresh, so
 * protected pages never redirect to /login before the restore settles.
 */
export default function AuthBootstrap({ children }: { children: ReactNode }) {
  const status = useAuthStore((state) => state.status);

  useEffect(() => {
    if (useAuthStore.getState().status === "restoring") {
      void restoreSession();
    }
  }, []);

  if (status === "restoring") {
    return (
      <div
        role="status"
        dir="rtl"
        className="flex min-h-dvh items-center justify-center bg-page text-primary"
      >
        <span className="size-8 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
        <span className="sr-only">جارٍ استعادة الجلسة...</span>
      </div>
    );
  }

  return <>{children}</>;
}
