import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuthStore } from "@/stores/auth.store";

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
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateBookingPayload) =>
      bookingsService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["bookings"] });
      void queryClient.invalidateQueries({ queryKey: ["wallet"] });
    },
  });
}

export function useMyBookings(page: number, status: string) {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: ["bookings", "mine", userId, page, status],
    queryFn: ({ signal }) =>
      bookingsService.listMine(
        { page, limit: 10, status: status || undefined },
        signal,
      ),
    enabled: userId !== undefined,
    staleTime: 0,
    retry: false,
  });
}

export function useBooking(id: number) {
  const userId = useAuthStore((state) => state.user?.id);

  return useQuery({
    queryKey: ["bookings", "detail", userId, id],
    queryFn: ({ signal }) => bookingsService.get(id, signal),
    enabled: userId !== undefined && Number.isFinite(id),
    staleTime: 0,
    retry: false,
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    retry: false,
    mutationFn: (id: number) => bookingsService.cancel(id),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["bookings"] });
      await queryClient.invalidateQueries({ queryKey: ["wallet"] });
    },
  });
}
