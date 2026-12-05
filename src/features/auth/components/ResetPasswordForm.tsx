import { Link } from "react-router";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { PasswordFieldIcon } from "../components/PasswordFieldIcon";

import type { useResetPasswordForm } from "../hooks/useResetPasswordForm";

export function ResetPasswordForm({ password, setPassword, confirmation, setConfirmation, errors, handleSubmit }: ReturnType<typeof useResetPasswordForm>) {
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
