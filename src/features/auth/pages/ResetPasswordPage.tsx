import { Navigate } from "react-router";
import { ResetPasswordForm } from "../components/ResetPasswordForm";
import { useResetPasswordForm } from "../hooks/useResetPasswordForm";

export default function ResetPasswordPage() {
  const model = useResetPasswordForm();
  if (!model.verified) return <Navigate to="/forgot-password" replace />;
  return <ResetPasswordForm {...model} />;
}
