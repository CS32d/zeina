import { Navigate } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { WalletContent } from "../components/WalletContent";
import "../styles/wallet.css";

export default function WalletPage() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const authenticated = useAuthStore((state) => state.isAuthenticated);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return (
    <WalletContent
      key={`${user.id}:${revision}`}
      userId={user.id}
      revision={revision}
    />
  );
}
