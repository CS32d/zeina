import { useMutation, useQuery } from "@tanstack/react-query";

import { bookingsService } from "@/services/bookings.service";
import type {
  CreateBookingPayload,
  QuotePayload,
} from "@/types/booking.types";

/** Read-only price + availability check. Refetches when the payload changes. */
export function useBookingQuote(payload: QuotePayload | null) {
  return useQuery({
    queryKey: ["bookings", "quote", payload],
    queryFn: ({ signal }) =>
      bookingsService.quote(payload as QuotePayload, signal),
    enabled: payload !== null,
    staleTime: 0,
    retry: false,
  });
}

/** Creates the booking (holds rental + service + insurance from the wallet). */
export function useCreateBooking() {
  return useMutation({
    mutationFn: (payload: CreateBookingPayload) =>
      bookingsService.create(payload),
  });
}
