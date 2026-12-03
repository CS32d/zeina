import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";

import { Button } from "@/components/ui";
import { FileDropzone } from "@/components/ui/FileDropzone";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import type { VerificationContext } from "../components/VerificationGate";
import { useRegistrationStore } from "../store/registrationStore";

const accepted = ["image/jpeg", "image/png", "image/webp"] as const;

function validate(file: File): string {
  if (!(accepted as readonly string[]).includes(file.type)) {
    return "يرجى اختيار صورة بصيغة JPG أو PNG أو WebP.";
  }

  if (file.size > 5 * 1024 * 1024 || file.size === 0) {
    return "يجب أن يكون حجم الصورة صالحاً ولا يتجاوز 5 ميغابايت.";
  }

  return "";
}

export default function IdentityVerificationPage() {
  const navigate = useNavigate();
  const { verification } = useOutletContext<VerificationContext>();
  const { front, back, setFront, setBack } = useRegistrationStore();
  const [frontError, setFrontError] = useState("");
  const [backError, setBackError] = useState("");
  const [error, setError] = useState("");

  const handle = (
    file: File | null,
    set: (file: File | null) => void,
    setFieldError: (message: string) => void,
  ) => {
    setError("");
    setFieldError("");

    if (!file) {
      set(null);
      return;
    }

    const problem = validate(file);

    if (problem) {
      set(null);
      setFieldError(problem);
      return;
    }

    set(file);
  };

  const handleContinue = () => {
    if (!front || !back) {
      setError("يرجى رفع الوجه الأمامي والخلفي للهوية.");
      return;
    }

    navigate("/register/account-info");
  };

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
