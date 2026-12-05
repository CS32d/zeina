import { Link } from "react-router";

import { Button } from "@/components/ui";

import type { VerificationContext } from "./VerificationGate";

export function IdentityReviewActions({ status, refreshing, refresh }: Pick<VerificationContext, "refreshing" | "refresh"> & { status: VerificationContext["verification"]["status"] }) {
  return (
    <>
      {(status === "NONE" || status === "REJECTED") && (
        <Link
          to="/register/identity"
          className="rounded-pill bg-primary px-6 py-3 font-bold text-on-primary hover:bg-primary-hover"
        >
          {status === "NONE" ? "توثيق الهوية" : "إعادة رفع الهوية"}
        </Link>
      )}

      <Button
        fullWidth
        variant="secondary"
        loading={refreshing}
        disabled={refreshing}
        onClick={refresh}
      >
        تحديث حالة التوثيق
      </Button>

      <Link to="/" className="text-caption text-primary hover:underline">
        العودة إلى الرئيسية
      </Link>
    </>
  );
}
