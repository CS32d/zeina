import { getApiErrorMessage } from "@/services/api-error";

import { Link } from "react-router";
import { Mail } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { PasswordFieldIcon } from "../components/PasswordFieldIcon";

import type { useLoginForm } from "../hooks/useLoginForm";

export function LoginForm({ location, selectExisting, email, setEmail, password, setPassword, errors, loginMutation, handleSubmit }: ReturnType<typeof useLoginForm>) {
  return (
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 [&_label]:font-display"
      >
        <Input
          label="البريد الإلكتروني"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="ادخل البريد الإلكتروني"
          startIcon={<Mail size={20} className="text-primary" />}
          {...selectExisting}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />

        <div className="flex flex-col gap-1">
          <Input
            label="كلمة السر"
            type="password"
            autoComplete="current-password"
            placeholder="ادخل كلمة السر"
            startIcon={<PasswordFieldIcon />}
            {...selectExisting}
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

        {location.state?.registered && (
          <p
            role="status"
            className="rounded-card border border-success bg-success-soft p-3 text-center text-sm text-success"
          >
            تم إنشاء حسابك بنجاح، يمكنك تسجيل الدخول الآن.
          </p>
        )}

        {loginMutation.isError && (
          <p
            role="alert"
            className="text-center text-sm text-error"
          >
            {getApiErrorMessage(loginMutation.error)}
          </p>
        )}

        <Button
          type="submit"
          fullWidth
          loading={loginMutation.isPending}
          disabled={loginMutation.isPending}
        >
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
  );
}
