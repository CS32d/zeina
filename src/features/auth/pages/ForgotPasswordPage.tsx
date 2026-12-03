import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { PhoneCall } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { validatePhone } from "../utils/validation";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = validatePhone(phone);
    setError(message);
    if (message) return;

    // TODO: request a verification code from the API.
    navigate("/forgot-password/verify", {
      state: { phone: phone.replace(/[\s-]/g, "") },
    });
  };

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
