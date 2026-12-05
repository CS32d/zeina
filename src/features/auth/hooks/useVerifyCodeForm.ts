import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";

const CODE_LENGTH = 4;

export function useVerifyCodeForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = (location.state as { phone?: string } | null)?.phone;

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (code.length < CODE_LENGTH) {
      setError("أدخل الرمز المكون من 4 أرقام");
      return;
    }

    // TODO: verify the code with the API.
    navigate("/forgot-password/reset", {
      state: { phone, verified: true },
    });
  };

  const handleResend = () => {
    // TODO: request a new code from the API.
    setCode("");
    setError("");
    setResent(true);
  };

  return { phone, code, setCode, error, setError, resent, handleSubmit, handleResend, CODE_LENGTH };
}
