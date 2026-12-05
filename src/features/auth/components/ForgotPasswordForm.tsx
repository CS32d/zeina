import { Link } from "react-router";
import { PhoneCall } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";

import type { useForgotPasswordForm } from "../hooks/useForgotPasswordForm";

export function ForgotPasswordForm({ phone, setPhone, error, handleSubmit }: ReturnType<typeof useForgotPasswordForm>) {
  return (
    <AuthLayout
      title="هل نسيت كلمة السر ؟"
      subtitle="أدخل الرقم المرتبط بحسابك لاستعادة إمكانية الوصول إليه."
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 [&_label]:font-display"
      >
        <Input
          label="رقم الهاتف"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="ادخل رقم الهاتف"
          startIcon={<PhoneCall size={20} className="text-primary" />}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          error={error}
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
