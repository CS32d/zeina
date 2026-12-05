import { ForgotPasswordForm } from "../components/ForgotPasswordForm";
import { useForgotPasswordForm } from "../hooks/useForgotPasswordForm";

export default function ForgotPasswordPage() {
  const model = useForgotPasswordForm();
  return <ForgotPasswordForm {...model} />;
}
