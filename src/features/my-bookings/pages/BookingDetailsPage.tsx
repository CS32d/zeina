import { Navigate, useParams } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { BookingDetailsContent } from "../components/BookingDetailsContent";
import "@/features/booking/styles/booking-dialogs.css";
import "../styles/my-bookings.css";

export default function BookingDetailsPage() {
  const params = useParams();
  const user = useAuthStore((state) => state.user);
  const authenticated = useAuthStore((state) => state.isAuthenticated);
  const id = Number(params.id);

  if (!authenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  if (!Number.isInteger(id) || id <= 0) {
    return <Navigate to="/my-bookings" replace />;
  }

  return <BookingDetailsContent key={`${user.id}:${id}`} id={id} />;
}
