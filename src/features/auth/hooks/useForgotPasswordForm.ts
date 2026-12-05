import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";

import { validatePhone } from "../utils/validation";

export function useForgotPasswordForm() {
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

  return { phone, setPhone, error, handleSubmit };
}
