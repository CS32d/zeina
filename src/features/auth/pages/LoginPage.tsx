import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { getApiErrorMessage } from "@/services/api-error";
import { useAuthStore } from "@/stores/auth.store";
import { useRef, useState } from "react";
import type { FormEvent, FocusEvent, MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Mail } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { PasswordFieldIcon } from "../components/PasswordFieldIcon";
import { validatePassword } from "../utils/validation";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const firstClick = useRef<HTMLInputElement | null>(null);

  const selectExisting = {
    onMouseDown: (event: MouseEvent<HTMLInputElement>) => {
      if (document.activeElement !== event.currentTarget) {
        firstClick.current = event.currentTarget;
      }
    },
    onFocus: (event: FocusEvent<HTMLInputElement>) => {
      event.currentTarget.select();
    },
    onMouseUp: (event: MouseEvent<HTMLInputElement>) => {
      if (firstClick.current === event.currentTarget) {
        event.preventDefault();
        event.currentTarget.select();
        firstClick.current = null;
      }
    },
    onBlur: () => {
      firstClick.current = null;
    },
  };


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    retry: false,
    onSuccess: (data) => {
      useAuthStore.getState().setSession(data);
      navigate(
        location.state?.registered ? "/register/identity" : "/",
        { replace: true }
      );
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = {
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? ""
        : "يرجى إدخال بريد إلكتروني صحيح",
      password: password ? "" : validatePassword(password),
    };
    setErrors(next);

    if (next.email || next.password) return;

    if (loginMutation.isPending) return;

    loginMutation.mutate({
      email: email.trim(),
      password,
    });
  };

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
