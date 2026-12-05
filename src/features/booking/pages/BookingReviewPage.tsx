import { getBookingErrorMessage } from "@/services/bookings.service";

import { BookingSummary } from "../components/BookingSummary";
import { BookingConfirmation } from "../components/BookingConfirmation";
import { InsufficientBalanceDialog, UnavailableSelectionsDialog } from "../components/BookingDialogs";

import "../styles/booking-review.css";

import type { BookingReviewProps } from "../types/bookingReview.types";
import { useBookingReview } from "../hooks/useBookingReview";

export default function BookingReviewPage({
  draft,
  items,
  products,
  eventTypeName,
  onBack,
}: BookingReviewProps) {
  const { dialogRef, submitError, createBooking, navigate, createdId, wallet, dialog, setDialog, quote, imageFor, tryConfirm } = useBookingReview({ draft, items, products });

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
