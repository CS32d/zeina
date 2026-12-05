import { Navigate } from "react-router";
import { AccountInfoForm } from "../components/AccountInfoForm";
import { useAccountInfoForm } from "../hooks/useAccountInfoForm";

export default function AccountInfoPage() {
  const model = useAccountInfoForm();
  if (!model.user) return <Navigate to="/login" replace />;
  return <AccountInfoForm {...model} user={model.user} />;
}
