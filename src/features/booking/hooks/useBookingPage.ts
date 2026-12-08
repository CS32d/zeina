import { useState } from "react";
import { useNavigate } from "react-router";

import type { CatalogEventType, CatalogPackage } from "@/features/package-catalog/types";

import { buildCartItems } from "../cartItems";
import type { BookingDraft } from "../types";

export function useBookingPage({
  params,
  eventTypes,
  packages,
  products,
}: {
  params: URLSearchParams;
  eventTypes: readonly CatalogEventType[];
  packages: readonly CatalogPackage[];
  products: readonly CatalogPackage[];
}) {
  const navigate = useNavigate();

  const [draft, setDraft] = useState<BookingDraft>(() => {
    const selectedPackage = packages.find(
      item => item.id === Number(params.get("packageId"))
    );

    const selectedProduct = products.find(
      item => item.id === Number(params.get("itemId"))
    );

    const eventType = eventTypes.find(
      item => item.id === Number(params.get("eventTypeId"))
    );

    return {
      date: "",
      endDate: "",
      eventTypeId: eventType?.id ?? null,
      packageId: selectedPackage?.id ?? null,
      itemId: selectedProduct?.id ?? null,
      extraItemIds: [],
      notes: "",
      deliveryTime: "",
      dismantleTime: "",
      setupMethod: null,
      address: "",
    };
  });

  const [feedback, setFeedback] = useState("");
  const [reviewing, setReviewing] = useState(false);
  /* The package details stepper passes ?quantity= for the selected package. */
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const packageId = Number(params.get("packageId"));
    const quantity = Math.max(
      1,
      Math.floor(Number(params.get("quantity"))) || 1,
    );

    return packageId ? { [`package-${packageId}`]: quantity } : {};
  });

  const cartItems = buildCartItems(draft, packages, products, quantities);

  function changeDraft(next: BookingDraft) {
    setDraft(next);
    setFeedback("");
  }

  function reviewBooking() {
    if (cartItems.length === 0) {
      setFeedback("السلة فارغة، أضف باقة أو منتجا أولا");
      return;
    }

    if (!draft.date) {
      setFeedback("يرجى اختيار تاريخ الاستلام");
      return;
    }

    if (draft.endDate && draft.endDate < draft.date) {
      setFeedback("تاريخ الارجاع قبل تاريخ الاستلام");
      return;
    }

    if (draft.eventTypeId === null) {
      setFeedback("يرجى اختيار نوع المناسبة");
      return;
    }

    if (!draft.setupMethod) {
      setFeedback("يرجى اختيار طريقة التجهيز");
      return;
    }

    if (!draft.address.trim()) {
      setFeedback("يرجى إدخال عنوان المناسبة");
      return;
    }

    setReviewing(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const eventTypeName =
    eventTypes.find(type => type.id === draft.eventTypeId)?.name ?? "";

  return { navigate, draft, setReviewing, feedback, reviewing, setQuantities, cartItems, changeDraft, reviewBooking, eventTypeName };
}
