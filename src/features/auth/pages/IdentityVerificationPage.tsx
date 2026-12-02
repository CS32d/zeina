import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";

import { Button } from "@/components/ui";
import { FileDropzone } from "@/components/ui/FileDropzone";

import { AuthLayout } from "../components/AuthLayout";
import { RegisterStepper } from "../components/RegisterStepper";
import type { VerificationContext } from "../components/VerificationGate";
import { useRegistrationStore } from "../store/registrationStore";

export default function IdentityVerificationPage() {
  const navigate = useNavigate();
  const { verification } = useOutletContext<VerificationContext>();
  const { image, setImage } = useRegistrationStore();
  const [error, setError] = useState("");

  const handleImage = (file: File | null) => {
    setError("");

    if (!file) {
      setImage(null);
      return;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setImage(null);
      setError("يرجى اختيار صورة بصيغة JPG أو PNG.");
      return;
    }

    if (file.size > 5 * 1024 * 1024 || file.size === 0) {
      setImage(null);
      setError("يجب أن يكون حجم الصورة صالحاً ولا يتجاوز 5 ميغابايت.");
      return;
    }

    setImage(file);
  };

  const handleContinue = () => {
    if (!image) {
      setError("يرجى رفع صورة الهوية أولاً.");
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
          title="اضغط لرفع صورة الهوية"
          hint="يدعم (PNG, JPG) حتى 5 ميغابايت"
          file={image}
          onChange={handleImage}
          error={error}
        />

        <p className="text-center text-caption text-ink-muted">
          تستخدم صورة الهوية للتحقق من حسابك فقط.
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
