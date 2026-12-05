import { Link, useOutletContext } from "react-router";
import { ShieldCheck, CircleX, ScanLine } from "lucide-react";

import hourglass from "@/assets/auth/hourglass.webp";
import { Button } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import type { VerificationContext } from "../components/VerificationGate";

export default function IdentityReviewPage() {
  const { verification, refreshing, refresh } =
    useOutletContext<VerificationContext>();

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
        {status === "PENDING" && (
          <img
            src={hourglass}
            alt=""
            width={76}
            height={165}
            className="h-[10.3125rem] w-auto"
          />
        )}

        {status === "APPROVED" && (
          <ShieldCheck size={90} className="text-success" />
        )}

        {status === "REJECTED" && (
          <CircleX size={90} className="text-error" />
        )}

        {status === "NONE" && (
          <ScanLine size={90} className="text-primary" />
        )}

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
      </div>
    </AuthLayout>
  );
}
