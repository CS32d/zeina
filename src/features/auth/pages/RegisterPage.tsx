import { Navigate } from "react-router";
import { RegisterForm } from "../components/RegisterForm";
import { useRegisterForm } from "../hooks/useRegisterForm";

export default function RegisterPage() {
  const model = useRegisterForm();
  if (model.user) return <Navigate to="/" replace />;
  return <RegisterForm {...model} />;
}
