import { useRef, useState } from "react";
import { useNavigate } from "react-router";

import type { CatalogPackage } from "@/features/package-catalog/types";
import { useBookingQuote, useCreateBooking } from "@/hooks/useBookings";
import { useWalletBalance } from "@/hooks/useWallet";
import {
  bookingIdOf,
  getBookingErrorMessage,
} from "@/services/bookings.service";
import type {
  CreateBookingPayload,
  QuotePayload,
} from "@/types/booking.types";

import type { CartItem } from "../components/BookingCart";

import { BookingSummary } from "../components/BookingSummary";
import { BookingConfirmation } from "../components/BookingConfirmation";
import {
  InsufficientBalanceDialog,
  UnavailableSelectionsDialog,
} from "../components/BookingDialogs";

import type { BookingDraft } from "../types";

import "../styles/booking-review.css";

interface BookingReviewProps {
  draft: BookingDraft;
  items: CartItem[];
  products: readonly CatalogPackage[];
  eventTypeName: string;
  onBack: () => void;
}

export default function BookingReviewPage({
  draft,
  items,
  products,
  eventTypeName,
  onBack,
}: BookingReviewProps) {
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

  return (
    <>
      <BookingSummary
        draft={draft}
        items={items}
        eventTypeName={eventTypeName}
        quote={quote.data}
        quoteLoading={quote.isFetching}
        quoteError={
          quote.isError ? getBookingErrorMessage(quote.error) : ""
        }
        walletAvailable={wallet.data?.available ?? null}
        submitting={createBooking.isPending}
        submitError={submitError}
        onConfirm={tryConfirm}
        onBack={onBack}
      />

      <UnavailableSelectionsDialog
        open={dialog === "unavailable"}
        shortages={quote.data?.shortageDetails ?? []}
        imageFor={imageFor}
        onChangeDate={() => {
          setDialog(null);
          onBack();
        }}
        onEditContent={() => setDialog(null)}
      />

      <InsufficientBalanceDialog
        open={dialog === "balance"}
        required={quote.data?.total ?? null}
        current={wallet.data?.available ?? null}
        onTopup={() => navigate("/wallet")}
        onClose={() => setDialog(null)}
      />

      <BookingConfirmation
        dialogRef={dialogRef}
        date={draft.date}
        detailsTo={
          createdId !== null ? `/my-bookings/${createdId}` : "/my-bookings"
        }
      />
    </>
  );
}
