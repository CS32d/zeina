import { Navigate } from "react-router";
import { VerifyCodeForm } from "../components/VerifyCodeForm";
import { useVerifyCodeForm } from "../hooks/useVerifyCodeForm";

export default function VerifyCodePage() {
  const model = useVerifyCodeForm();
  if (!model.phone) return <Navigate to="/forgot-password" replace />;
  return <VerifyCodeForm {...model} />;
}
