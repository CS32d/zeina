import { useState } from "react";
import { useNavigate } from "react-router";

import { useBooking, useCancelBooking } from "@/hooks/useBookings";

export function useBookingDetailsPage(id: number) {
  const navigate = useNavigate();
  const booking = useBooking(id);
  const cancel = useCancelBooking();
  const [open, setOpen] = useState(false);
  const [cancelError, setCancelError] = useState("");

  return { navigate, booking, cancel, open, setOpen, cancelError, setCancelError };
}
