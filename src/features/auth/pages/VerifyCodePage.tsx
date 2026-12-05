import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";

import { Button } from "@/components/ui";
import { OtpInput } from "@/components/ui/OtpInput";

import { AuthLayout } from "../components/AuthLayout";

const CODE_LENGTH = 4;

export default function VerifyCodePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = (location.state as { phone?: string } | null)?.phone;

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  // The code step only makes sense after a phone number was entered.
  if (!phone) {
    return <Navigate to="/forgot-password" replace />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (code.length < CODE_LENGTH) {
      setError("أدخل الرمز المكون من 4 أرقام");
      return;
    }

    // TODO: verify the code with the API.
    navigate("/forgot-password/reset", {
      state: { phone, verified: true },
    });
  };

  const handleResend = () => {
    // TODO: request a new code from the API.
    setCode("");
    setError("");
    setResent(true);
  };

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
