import { useOutletContext } from "react-router";
import type { VerificationContext } from "../components/VerificationGate";
import { IdentityReviewContent } from "../components/IdentityReviewContent";

export default function IdentityReviewPage() {
  const context = useOutletContext<VerificationContext>();
  return <IdentityReviewContent {...context} />;
}
