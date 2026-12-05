import { Link } from "react-router";
import { Mail, PhoneCall } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { getApiErrorMessage } from "@/services/api-error";

import { PasswordFieldIcon } from "../components/PasswordFieldIcon";

import type { useRegisterForm } from "../hooks/useRegisterForm";

export function RegisterForm({ fullName, setFullName, email, setEmail, phone, setPhone, password, setPassword, confirmation, setConfirmation, errors, register, handleSubmit }: ReturnType<typeof useRegisterForm>) {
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
