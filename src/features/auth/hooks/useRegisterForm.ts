import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";

import { useMutation } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";

import { useAuthStore } from "@/stores/auth.store";

import { validateFullName, validatePassword, validatePasswordConfirmation, validatePhone } from "../utils/validation";

export function useRegisterForm() {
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

  return { user, fullName, setFullName, email, setEmail, phone, setPhone, password, setPassword, confirmation, setConfirmation, errors, register, handleSubmit };
}
