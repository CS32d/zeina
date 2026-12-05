import { IdentityVerificationForm } from "../components/IdentityVerificationForm";
import { useIdentityVerificationForm } from "../hooks/useIdentityVerificationForm";

export default function IdentityVerificationPage() {
  const model = useIdentityVerificationForm();
  return <IdentityVerificationForm {...model} />;
}
