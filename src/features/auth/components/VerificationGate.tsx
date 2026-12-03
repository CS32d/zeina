import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet, useMatch } from "react-router";

import { Button } from "@/components/ui";
import { useAuthStore } from "@/stores/auth.store";
import {
  verificationService,
} from "@/services/verification.service";
import type {
  VerificationState,
} from "@/services/verification.service";
import { getApiErrorMessage } from "@/services/api-error";

import { AuthLayout } from "./AuthLayout";

export interface VerificationContext {
  verification: VerificationState;
  refreshing: boolean;
  refresh: () => void;
}

export default function VerificationGate() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const isStatusPage = useMatch("/register/pending");

  const query = useQuery({
    queryKey: ["verification", user?.id, revision],
    queryFn: verificationService.getStatus,
    enabled: !!user,
    retry: false,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
  });

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (query.isPending) {
    return (
      <AuthLayout title="توثيق الهوية">
        <p role="status" className="py-6 text-center text-ink">
          جارٍ التحقق من حالة الهوية...
        </p>
      </AuthLayout>
    );
  }

  if (query.isError || !query.data) {
    return (
      <AuthLayout title="توثيق الهوية">
        <div className="flex flex-col gap-4">
          <p role="alert" className="text-center text-error">
            {getApiErrorMessage(query.error)}
          </p>
          <Button fullWidth onClick={() => void query.refetch()}>
            إعادة المحاولة
          </Button>
        </div>
      </AuthLayout>
    );
  }

  if (
    !isStatusPage &&
    ["PENDING", "APPROVED"].includes(query.data.status)
  ) {
    return <Navigate to="/register/pending" replace />;
  }

  const context: VerificationContext = {
    verification: query.data,
    refreshing: query.isFetching,
    refresh: () => void query.refetch(),
  };

  return <Outlet context={context} />;
}
