import { Navigate } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { MyBookingsContent } from "../components/MyBookingsContent";
import "@/features/booking/styles/booking-dialogs.css";
import "../styles/my-bookings.css";

export default function MyBookingsPage() {
  const user = useAuthStore((state) => state.user);
  const authenticated = useAuthStore((state) => state.isAuthenticated);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return <MyBookingsContent key={user.id} />;
}
