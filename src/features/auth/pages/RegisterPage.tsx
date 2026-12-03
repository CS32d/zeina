import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Mail, PhoneCall } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { Button, Input } from "@/components/ui";
import { authService } from "@/services/auth.service";
import { getApiErrorMessage } from "@/services/api-error";
import { useAuthStore } from "@/stores/auth.store";

import { PasswordFieldIcon } from "../components/PasswordFieldIcon";
import {
  validateFullName,
  validatePassword,
  validatePasswordConfirmation,
  validatePhone,
} from "../utils/validation";

export default function RegisterPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmation: "",
  });

  const register = useMutation({
    mutationFn: authService.register,
    retry: false,
    gcTime: 0,
    onSuccess: () => {
      setPassword("");
      setConfirmation("");

      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (register.isPending) return;

    const next = {
      fullName: validateFullName(fullName),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? ""
        : "يرجى إدخال بريد إلكتروني صحيح",
      phone: phone.trim() ? validatePhone(phone) : "",
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(
        password,
        confirmation
      ),
    };

    setErrors(next);

    if (Object.values(next).some(Boolean)) return;

    register.mutate({
      name: fullName.trim(),
      email: email.trim(),
      password,
      ...(phone.trim()
        ? { phone: phone.replace(/[\s-]/g, "") }
        : {}),
    });
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 [&_label]:font-display"
    >
      <Input
        label="الاسم الكامل"
        autoComplete="name"
        placeholder="ادخل الاسم الكامل"
        value={fullName}
        onChange={(event) => setFullName(event.target.value)}
        error={errors.fullName}
        disabled={register.isPending}
      />

      <Input
        label="البريد الإلكتروني"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="ادخل البريد الإلكتروني"
        startIcon={<Mail size={20} className="text-primary" />}
        value={email}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
        disabled={register.isPending}
      />

      <Input
        label="رقم الهاتف (اختياري)"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="ادخل رقم الهاتف"
        startIcon={<PhoneCall size={20} className="text-primary" />}
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        error={errors.phone}
        disabled={register.isPending}
      />

      <Input
        label="كلمة السر"
        type="password"
        autoComplete="new-password"
        placeholder="ادخل كلمة السر"
        startIcon={<PasswordFieldIcon />}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={errors.password}
        disabled={register.isPending}
      />

      <Input
        label="تأكيد كلمة السر"
        type="password"
        autoComplete="new-password"
        placeholder="أعد إدخال كلمة السر"
        startIcon={<PasswordFieldIcon />}
        value={confirmation}
        onChange={(event) => setConfirmation(event.target.value)}
        error={errors.confirmation}
        disabled={register.isPending}
      />

      {register.isError && (
        <p role="alert" className="text-center text-sm text-error">
          {getApiErrorMessage(register.error)}
        </p>
      )}

      <Button
        type="submit"
        fullWidth
        loading={register.isPending}
        disabled={register.isPending}
      >
        إنشاء الحساب
      </Button>

      <p className="text-center text-caption text-body">
        لديك حساب بالفعل؟{" "}
        <Link to="/login" className="text-primary hover:underline">
          سجّل الدخول.
        </Link>
      </p>
    </form>
  );
}
