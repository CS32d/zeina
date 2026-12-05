import { AuthLayout } from "./AuthLayout";
import type { VerificationContext } from "./VerificationGate";
import { IdentityStatusIcon } from "./IdentityStatusIcon";
import { IdentityReviewActions } from "./IdentityReviewActions";
export function IdentityReviewContent({ verification, refreshing, refresh }: VerificationContext) {

  const status = verification.status;

  const titles = {
    NONE: "وثق حسابك",
    PENDING: "هويتك قيد المراجعة",
    APPROVED: "تم توثيق حسابك بنجاح",
    REJECTED: "لم يتم قبول طلب التوثيق",
  };

  return (
    <AuthLayout wide>
      <div className="flex flex-col items-center gap-4 text-center">
        <IdentityStatusIcon status={status} />

        <h1 className="font-display text-heading-1 text-[#E39598]">
          أهلاً بك في Event Box!
        </h1>

        <p role="status" className="font-display text-heading-3 text-ink">
          {titles[status]}
        </p>

        {status === "PENDING" && (
          <p className="text-caption text-ink">
            تم إرسال طلب التوثيق، وهو الآن بانتظار مراجعة فريقنا.
            يمكنك متابعة حالته من حسابك.
          </p>
        )}

        {status === "APPROVED" && (
          <p className="text-caption text-ink">
            تم اعتماد هويتك بنجاح.
          </p>
        )}

        {status === "REJECTED" && (
          <p className="rounded-card border border-error p-3 text-sm text-error">
            سبب الرفض: {verification.rejectReason || "لم يحدد سبب الرفض."}
          </p>
        )}

        <IdentityReviewActions status={status} refreshing={refreshing} refresh={refresh} />
      </div>
    </AuthLayout>
  );
}
