import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { PhoneCall } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { PasswordFieldIcon } from "../components/PasswordFieldIcon";
import { validatePhone, validatePassword } from "../utils/validation";

export default function LoginPage() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ phone: "", password: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = {
      phone: validatePhone(phone),
      password: password ? "" : validatePassword(password),
    };
    setErrors(next);

    if (next.phone || next.password) return;

    // TODO: connect to the login endpoint when the API is ready.
    navigate("/");
  };

  return (
    <AuthLayout title="تسجيل دخول">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 [&_label]:font-display"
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
          error={errors.phone}
        />

        <div className="flex flex-col gap-1">
          <Input
            label="كلمة السر"
            type="password"
            autoComplete="current-password"
            placeholder="ادخل كلمة السر"
            startIcon={<PasswordFieldIcon />}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
          />

          <Link
            to="/forgot-password"
            className="w-fit text-xs text-ink hover:text-primary hover:underline"
          >
            هل نسيت كلمة المرور؟
          </Link>
        </div>

        <Button type="submit" fullWidth>
          تسجيل دخول
        </Button>

        <p className="text-center text-caption font-semibold text-body">
          ليس لديك حساب؟{" "}
          <Link
            to="/register"
            className="text-primary hover:underline"
          >
            أنشئ حساباً
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
