import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { PhoneCall } from "lucide-react";

import { Button, Input } from "@/components/ui";

import { AuthLayout } from "../components/AuthLayout";
import { PasswordFieldIcon } from "../components/PasswordFieldIcon";
import { RegisterStepper } from "../components/RegisterStepper";
import { useRegistrationStore } from "../store/registrationStore";
import {
  validateFullName,
  validatePassword,
  validatePasswordConfirmation,
  validatePhone,
} from "../utils/validation";

export default function RegisterPage() {
  const navigate = useNavigate();
  const saved = useRegistrationStore();

  const [fullName, setFullName] = useState(saved.fullName);
  const [phone, setPhone] = useState(saved.phone);
  const [password, setPassword] = useState(saved.password);
  const [confirmation, setConfirmation] = useState(saved.password);
  const [errors, setErrors] = useState({
    fullName: "",
    phone: "",
    password: "",
    confirmation: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = {
      fullName: validateFullName(fullName),
      phone: validatePhone(phone),
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    };
    setErrors(next);

    if (Object.values(next).some(Boolean)) return;

    saved.setAccount({
      fullName: fullName.trim(),
      phone: phone.replace(/[\s-]/g, ""),
      password,
    });
    navigate("/register/identity");
  };

  return (
    <AuthLayout
      title="إنشاء الحساب"
      header={<RegisterStepper current="account" />}
    >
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
        />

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

        <Input
          label="كلمة السر"
          type="password"
          autoComplete="new-password"
          placeholder="ادخل كلمة السر"
          startIcon={<PasswordFieldIcon />}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />

        <Input
          label="تأكيد كلمة السر"
          type="password"
          autoComplete="new-password"
          placeholder="ادخل كلمة السر"
          startIcon={<PasswordFieldIcon />}
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={errors.confirmation}
        />

        <Button type="submit" fullWidth>
          متابعة
        </Button>

        <p className="text-center text-caption text-body">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="text-primary hover:underline">
            سجّل الدخول.
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
