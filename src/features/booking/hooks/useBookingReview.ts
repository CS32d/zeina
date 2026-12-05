import { useRef, useState } from "react";
import { useNavigate } from "react-router";

import { useBookingQuote, useCreateBooking } from "@/hooks/useBookings";
import { useWalletBalance } from "@/hooks/useWallet";
import { bookingIdOf, getBookingErrorMessage } from "@/services/bookings.service";
import type { CreateBookingPayload, QuotePayload } from "@/types/booking.types";

import type { BookingReviewProps } from "../types/bookingReview.types";

export function useBookingReview({ draft, items, products }: Pick<BookingReviewProps, "draft" | "items" | "products">) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitError, setSubmitError] = useState("");
  const createBooking = useCreateBooking();
  const navigate = useNavigate();
  const [createdId, setCreatedId] = useState<number | null>(null);
  const wallet = useWalletBalance();
  const [dialog, setDialog] = useState<"balance" | "unavailable" | null>(
    null,
  );

  const quotePayload: QuotePayload | null =
    items.length > 0 && draft.setupMethod
      ? {
          startDate: draft.date,
          endDate: draft.endDate || draft.date,
          fulfillment:
            draft.setupMethod === "team" ? "DELIVERY" : "SELF_PICKUP",
          items: items
            .filter(item => item.kind === "item")
            .map(item => ({
              itemId: item.id,
              quantity: item.quantity,
            })),
          packageIds: items
            .filter(item => item.kind === "package")
            .map(item => item.id),
        }
      : null;

  const quote = useBookingQuote(quotePayload);

  const canConfirm =
    quotePayload !== null &&
    draft.eventTypeId !== null &&
    quote.data !== undefined &&
    !quote.isFetching &&
    !createBooking.isPending;

  function imageFor(itemId: number | null) {
    const product = products.find((entry) => entry.id === itemId);

    return product?.imageUrl ?? "";
  }

  function tryConfirm() {
    if (!canConfirm || !quote.data) return;

    if (!quote.data.available) {
      setDialog("unavailable");
      return;
    }

    if (quote.data.walletCovers === false) {
      setDialog("balance");
      return;
    }

    confirm();
  }

  function confirm() {
    if (!quotePayload || draft.eventTypeId === null) return;

    const payload: CreateBookingPayload = {
      ...quotePayload,
      eventTypeId: draft.eventTypeId,
      address: draft.address.trim(),
    };

    setSubmitError("");

    createBooking.mutate(payload, {
      onSuccess: created => {
        setCreatedId(bookingIdOf(created));
        dialogRef.current?.showModal();
      },
      onError: error => setSubmitError(getBookingErrorMessage(error)),
    });
  }

  return { dialogRef, submitError, createBooking, navigate, createdId, wallet, dialog, setDialog, quote, imageFor, tryConfirm };
}
