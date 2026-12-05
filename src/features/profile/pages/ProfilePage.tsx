import { Navigate } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { ProfileContent } from "../components/ProfileContent";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProfileContent
      key={`${user.id}:${revision}`}
      userId={user.id}
      revision={revision}
    />
  );
}
