import { LoginForm } from "../components/LoginForm";
import { useLoginForm } from "../hooks/useLoginForm";

export default function LoginPage() {
  const model = useLoginForm();
  return <LoginForm {...model} />;
}
