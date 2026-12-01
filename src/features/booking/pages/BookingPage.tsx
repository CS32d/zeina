import { useState } from "react";
import { useSearchParams } from "react-router";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import { themeEventTypes, themePackages } from "@/mocks/themes";
import { decorProducts } from "@/mocks/products";

import { BookingCalendar } from "../components/BookingCalendar";
import { BookingForm } from "../components/BookingForm";
import type { BookingDraft } from "../types";

import BookingReviewPage from "./BookingReviewPage";
import "../styles/booking.css";

export default function BookingPage() {
  const [params] = useSearchParams();

  return (
    <BookingContent
      key={params.toString()}
      params={params}
    />
  );
}

function BookingContent({
  params,
}: {
  params: URLSearchParams;
}) {
  const [draft, setDraft] = useState<BookingDraft>(() => {
    const selectedPackage = themePackages.find(
      item => item.id === Number(params.get("packageId"))
    );

    const selectedProduct = decorProducts.find(
      item => item.id === Number(params.get("itemId"))
    );

    const eventType = themeEventTypes.find(
      item => item.id === Number(params.get("occasionId"))
    );

    return {
      date: "",
      eventTypeId:
        selectedPackage?.eventTypeId ??
        eventType?.id ??
        null,
      packageId: selectedPackage?.id ?? null,
      itemId: selectedProduct?.id ?? null,
      setupMethod: null,
      address: "",
      extras: [],
      notes: "",
    };
  });

  const [feedback, setFeedback] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [quantities, setQuantities] =
    useState<Record<string, number>>({});

  function changeDraft(next: BookingDraft) {
    setDraft(next);
    setFeedback("");
  }

  function reviewBooking() {
    if (!draft.date) {
      setFeedback("يرجى اختيار تاريخ الحجز");
      return;
    }

    if (draft.eventTypeId === null) {
      setFeedback("يرجى اختيار نوع المناسبة");
      return;
    }

    if (draft.packageId === null && draft.itemId === null) {
      setFeedback("يرجى اختيار الباقة أو المنتج");
      return;
    }

    if (!draft.setupMethod) {
      setFeedback("يرجى اختيار طريقة التجهيز");
      return;
    }

    if (draft.setupMethod === "team" && !draft.address.trim()) {
      setFeedback("يرجى إدخال عنوان المناسبة");
      return;
    }

    setReviewing(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div className="booking-page" dir="rtl">
      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="booking-flower booking-flower-left"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="booking-flower booking-flower-right"
      />

      <div className="booking-layout">
        {reviewing ? (
          <BookingReviewPage
            draft={draft}
            quantities={quantities}
            onQuantity={(key, quantity) =>
              setQuantities(current => ({
                ...current,
                [key]: Math.max(1, quantity),
              }))
            }
            onRemove={item => {
              changeDraft({
                ...draft,
                ...(item.kind === "package"
                  ? { packageId: null }
                  : { itemId: null }),
              });

              setQuantities(current => ({
                ...current,
                [item.key]: 1,
              }));
            }}
            onBack={() => {
              setReviewing(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        ) : (
          <>
        <BookingCalendar
          value={draft.date}
          onChange={date =>
            changeDraft({ ...draft, date })
          }
        />

        <BookingForm
          draft={draft}
          onChange={changeDraft}
          onReview={reviewBooking}
          feedback={feedback}
        />
          </>
        )}
      </div>
    </div>
  );
}
