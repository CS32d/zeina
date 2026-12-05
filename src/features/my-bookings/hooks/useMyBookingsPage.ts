import { useState } from "react";

import { useCancelBooking, useMyBookings } from "@/hooks/useBookings";

import type { MyBooking } from "@/types/booking.types";

export function useMyBookingsPage() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState<MyBooking | null>(null);
  const [cancelError, setCancelError] = useState("");

  const bookings = useMyBookings(page, status);
  const cancel = useCancelBooking();

  const list = bookings.data?.bookings ?? [];
  const meta = bookings.data?.meta;

  return { status, setStatus, setPage, target, setTarget, cancelError, setCancelError, bookings, cancel, list, meta };
}
