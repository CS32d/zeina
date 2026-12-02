import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { PasswordFieldIcon } from "../components/PasswordFieldIcon";
import {
  validatePassword,
  validatePasswordConfirmation,
} from "../utils/validation";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const verified = (location.state as { verified?: boolean } | null)?.verified;

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState({ password: "", confirmation: "" });

  // Only reachable after the verification code step.
  if (!verified) {
    return <Navigate to="/forgot-password" replace />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = {
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    };
    setErrors(next);

    if (next.password || next.confirmation) return;

    // TODO: send the new password to the API.
    navigate("/login", { replace: true });
  };

  return (
    <AuthLayout title="تغيير كلمة السر" subtitle="أنشئ كلمة مرور جديدة.">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 [&_label]:font-display"
      >
        <Input
          label="كلمة السر الجديدة"
          type="password"
          autoComplete="new-password"
          placeholder="ادخل كلمة السر"
          startIcon={<PasswordFieldIcon />}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />

        <Input
          label="تأكيد كلمة السر الجديدة"
          type="password"
          autoComplete="new-password"
          placeholder="ادخل كلمة السر"
          startIcon={<PasswordFieldIcon />}
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={errors.confirmation}
        />

        <Button type="submit" fullWidth>
          إرسال
        </Button>

        <Link
          to="/login"
          className="text-center text-caption text-ink hover:text-primary hover:underline"
        >
          العودة إلى تسجيل الدخول
        </Link>
      </form>
    </AuthLayout>
  );
}
