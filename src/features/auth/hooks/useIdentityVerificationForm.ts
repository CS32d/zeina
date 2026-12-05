import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";

import type { VerificationContext } from "../components/VerificationGate";
import { useRegistrationStore } from "../store/registrationStore";

const accepted = ["image/jpeg", "image/png", "image/webp"] as const;

function validate(file: File): string {
  if (!(accepted as readonly string[]).includes(file.type)) {
    return "يرجى اختيار صورة بصيغة JPG أو PNG أو WebP.";
  }

  if (file.size > 5 * 1024 * 1024 || file.size === 0) {
    return "يجب أن يكون حجم الصورة صالحاً ولا يتجاوز 5 ميغابايت.";
  }

  return "";
}

export function useIdentityVerificationForm() {
  const navigate = useNavigate();
  const { verification } = useOutletContext<VerificationContext>();
  const { front, back, setFront, setBack } = useRegistrationStore();
  const [frontError, setFrontError] = useState("");
  const [backError, setBackError] = useState("");
  const [error, setError] = useState("");

  const handle = (
    file: File | null,
    set: (file: File | null) => void,
    setFieldError: (message: string) => void,
  ) => {
    setError("");
    setFieldError("");

    if (!file) {
      set(null);
      return;
    }

    const problem = validate(file);

    if (problem) {
      set(null);
      setFieldError(problem);
      return;
    }

    set(file);
  };

  const handleContinue = () => {
    if (!front || !back) {
      setError("يرجى رفع الوجه الأمامي والخلفي للهوية.");
      return;
    }

    navigate("/register/account-info");
  };

  return { verification, front, back, setFront, setBack, frontError, backError, error, setFrontError, setBackError, handle, handleContinue, accepted };
}
