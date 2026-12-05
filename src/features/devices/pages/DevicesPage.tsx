import { Navigate } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { DevicesContent } from "../components/DevicesContent";
import "../styles/devices.css";

export default function DevicesPage() {
  const user = useAuthStore((s) => s.user);
  const ok = useAuthStore((s) => s.isAuthenticated);

  if (!ok || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return <DevicesContent key={user.id} />;
}
