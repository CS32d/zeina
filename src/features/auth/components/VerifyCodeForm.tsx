import { Button } from "@/components/ui";
import { OtpInput } from "@/components/ui/OtpInput";

import { AuthLayout } from "../components/AuthLayout";

import type { useVerifyCodeForm } from "../hooks/useVerifyCodeForm";

export function VerifyCodeForm({ code, setCode, error, setError, resent, handleSubmit, handleResend, CODE_LENGTH }: ReturnType<typeof useVerifyCodeForm>) {
  return (
    <AuthLayout
      title="التحقق من حسابك"
      subtitle="تفقد هاتفك وأدخل الرمز المرسل"
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4 pt-8"
      >
        <div className="mx-auto flex w-full max-w-[20.625rem] flex-col gap-6 rounded-panel bg-surface px-8 pb-6 pt-0 shadow-card">
          <OtpInput
            value={code}
            onChange={(next) => {
              setCode(next);
              setError("");
            }}
            length={CODE_LENGTH}
            error={error}
            className="-mt-7"
          />

          <Button type="submit" fullWidth>
            إرسال
          </Button>
        </div>

        <p
          className="flex items-center gap-2 text-xs text-ink"
          aria-live="polite"
        >
          {resent ? "تم إرسال الرمز من جديد" : "لم تستلم الرمز ؟"}
          <button
            type="button"
            onClick={handleResend}
            className="font-display text-caption font-bold text-primary hover:underline"
          >
            إعادة الارسال
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}
