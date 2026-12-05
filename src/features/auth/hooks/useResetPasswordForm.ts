import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";

import { validatePassword, validatePasswordConfirmation } from "../utils/validation";

export function useResetPasswordForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const verified = (location.state as { verified?: boolean } | null)?.verified;

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [errors, setErrors] = useState({ password: "", confirmation: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = {
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    };
    setErrors(next);

    if (next.password || next.confirmation) return;

    // TODO: send the new password to the API.
    navigate("/login", { replace: true });
  };

  return { verified, password, setPassword, confirmation, setConfirmation, errors, handleSubmit };
}
