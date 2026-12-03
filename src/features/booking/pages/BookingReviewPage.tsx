import { useRef, useState } from "react";

import { Alert } from "@/components/ui";
import type { ThemePackage } from "@/features/themes/types";
import { useBookingQuote, useCreateBooking } from "@/hooks/useBookings";
import { getBookingErrorMessage } from "@/services/bookings.service";
import type {
  CreateBookingPayload,
  QuotePayload,
} from "@/types/booking.types";

import {
  BookingCart,
  type CartItem,
} from "../components/BookingCart";

import { BookingSummary } from "../components/BookingSummary";
import { BookingConfirmation } from "../components/BookingConfirmation";

import type { BookingDraft } from "../types";

import "../styles/booking-review.css";

interface BookingReviewProps {
  draft: BookingDraft;
  packages: readonly ThemePackage[];
  products: readonly ThemePackage[];
  quantities: Record<string, number>;
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (item: CartItem) => void;
  onBack: () => void;
}

export default function BookingReviewPage({
  draft,
  packages,
  products,
  quantities,
  onQuantity,
  onRemove,
  onBack,
}: BookingReviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitError, setSubmitError] = useState("");
  const createBooking = useCreateBooking();

  const items: CartItem[] = [];

  const selectedPackage = packages.find(
    item => item.id === draft.packageId
  );

  const selectedProduct = products.find(
    item => item.id === draft.itemId
  );

  if (selectedPackage) {
    const key = `package-${selectedPackage.id}`;

    items.push({
      key,
      id: selectedPackage.id,
      kind: "package",
      name: selectedPackage.name,
      image: selectedPackage.imageUrl ?? "",
      price: selectedPackage.dailyPrice,
      // The API books packages one of each.
      quantity: 1,
    });
  }

  if (selectedProduct) {
    const key = `item-${selectedProduct.id}`;

    items.push({
      key,
      id: selectedProduct.id,
      kind: "item",
      name: selectedProduct.name,
      image: selectedProduct.imageUrl ?? "",
      price: selectedProduct.dailyPrice,
      quantity: quantities[key] ?? 1,
    });
  }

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
    quote.data?.available === true &&
    !createBooking.isPending;

  function confirm() {
    if (!quotePayload || draft.eventTypeId === null) return;

    const payload: CreateBookingPayload = {
      ...quotePayload,
      eventTypeId: draft.eventTypeId,
      address: draft.address.trim(),
    };

    setSubmitError("");

    createBooking.mutate(payload, {
      onSuccess: () => dialogRef.current?.showModal(),
      onError: error => setSubmitError(getBookingErrorMessage(error)),
    });
  }

  return (
    <>
      <BookingCart
        items={items}
        onQuantity={onQuantity}
        onRemove={onRemove}
        onEdit={onBack}
        onConfirm={() => {
          if (canConfirm) confirm();
        }}
      />

      <BookingSummary
        draft={draft}
        items={items}
        quote={quote.data}
        quoteLoading={quote.isFetching}
        quoteError={
          quote.isError ? getBookingErrorMessage(quote.error) : ""
        }
      />

      {quote.data && !quote.data.available && (
        <Alert variant="info">
          الكمية غير متوفرة في الفترة المختارة
          {quote.data.shortages.length > 0
            ? `: ${quote.data.shortages.join("، ")}`
            : ""}
        </Alert>
      )}

      {quote.data?.walletCovers === false && (
        <Alert variant="info">
          رصيد المحفظة لا يغطي المبلغ المطلوب، اشحن المحفظة قبل التأكيد.
        </Alert>
      )}

      {submitError && <Alert variant="info">{submitError}</Alert>}

      <BookingConfirmation
        dialogRef={dialogRef}
        date={draft.date}
      />
    </>
  );
}
