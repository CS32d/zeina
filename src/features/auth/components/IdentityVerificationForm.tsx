import { Link } from "react-router";

import { Button } from "@/components/ui";
import { FileDropzone } from "@/components/ui/FileDropzone";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";

import type { useIdentityVerificationForm } from "../hooks/useIdentityVerificationForm";

export function IdentityVerificationForm({ verification, front, back, setFront, setBack, frontError, backError, error, setFrontError, setBackError, handle, handleContinue, accepted }: ReturnType<typeof useIdentityVerificationForm>) {
  return (
    <AuthLayout
      title="وثق هويتك"
      subtitle="خطوة بسيطة نحو تجربة تأجير آمنة وموثوقة."
      header={<RegisterStepper current="identity" />}
    >
      <div className="flex flex-col gap-3">
        {verification.status === "REJECTED" && (
          <p role="alert" className="rounded-card border border-error p-3 text-sm text-error">
            سبب الرفض: {verification.rejectReason || "لم يحدد سبب الرفض."}
          </p>
        )}

        <FileDropzone
          title="اضغط لرفع الوجه الأمامي للهوية"
          hint="يدعم (PNG, JPG, WebP) حتى 5 ميغابايت"
          accept={accepted}
          file={front}
          onChange={(file) => handle(file, setFront, setFrontError)}
          error={frontError}
        />

        <FileDropzone
          title="اضغط لرفع الوجه الخلفي للهوية"
          hint="يدعم (PNG, JPG, WebP) حتى 5 ميغابايت"
          accept={accepted}
          file={back}
          onChange={(file) => handle(file, setBack, setBackError)}
          error={backError}
        />

        {error && (
          <p role="alert" className="text-center text-caption text-error">
            {error}
          </p>
        )}

        <p className="text-center text-caption text-ink-muted">
          تستخدم صورتا الهوية للتحقق من حسابك فقط.
        </p>

        <Button fullWidth onClick={handleContinue}>
          متابعة
        </Button>

        <Link
          to="/"
          className="text-center text-caption text-ink hover:text-primary hover:underline"
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </AuthLayout>
  );
}
