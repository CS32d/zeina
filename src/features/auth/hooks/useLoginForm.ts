import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

import { useAuthStore } from "@/stores/auth.store";
import { useRef, useState } from "react";
import type { FormEvent, FocusEvent, MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router";

import { validatePassword } from "../utils/validation";

export function useLoginForm() {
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

  return { location, selectExisting, email, setEmail, password, setPassword, errors, loginMutation, handleSubmit };
}
