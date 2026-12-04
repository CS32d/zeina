import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import type { CatalogEventType, CatalogPackage } from "@/features/package-catalog/types";
import { CatalogState } from "@/features/catalog/components/CatalogState";
import { useEventTypes, useItems, usePackages } from "@/hooks/useCatalog";

import { BookingSuggestions } from "../components/BookingSuggestions";
import { BookingCart } from "../components/BookingCart";
import { BookingDetailsPanel } from "../components/BookingDetailsPanel";
import { BookingAddons } from "../components/BookingAddons";
import { BookingNotes } from "../unwired/BookingNotes";
import { DeliveryTimeChips } from "../unwired/DeliveryTimeChips";
import { buildCartItems } from "../cartItems";
import type { BookingDraft } from "../types";

import BookingReviewPage from "./BookingReviewPage";
import "../styles/booking.css";

export default function BookingPage() {
  const [params] = useSearchParams();
  const eventTypes = useEventTypes();
  const packages = usePackages();
  const items = useItems();

  if (!eventTypes.data || !packages.data || !items.data) {
    return (
      <CatalogState
        loading={
          eventTypes.isLoading || packages.isLoading || items.isLoading
        }
        error={eventTypes.isError || packages.isError || items.isError}
        onRetry={() => {
          void eventTypes.refetch();
          void packages.refetch();
          void items.refetch();
        }}
      />
    );
  }

  return (
    <BookingContent
      key={params.toString()}
      params={params}
      eventTypes={eventTypes.data}
      packages={packages.data.entries}
      products={items.data.entries}
    />
  );
}

function BookingContent({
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
  const [quantities, setQuantities] =
    useState<Record<string, number>>({});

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
            items={cartItems}
            products={products}
            eventTypeName={eventTypeName}
            onBack={() => {
              setReviewing(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        ) : (
          <>
            <div className="booking-cart-column">
              <BookingCart
                items={cartItems}
                onQuantity={(key, quantity) =>
                  setQuantities(current => ({
                    ...current,
                    [key]: Math.max(1, quantity),
                  }))
                }
                onRemove={item => {
                  if (item.extra) {
                    changeDraft({
                      ...draft,
                      extraItemIds: draft.extraItemIds.filter(
                        id => id !== item.id,
                      ),
                    });
                    return;
                  }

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
                onEdit={item =>
                  navigate(
                    item.kind === "package"
                      ? `/packages/${item.id}`
                      : `/products/${item.id}`
                  )
                }
                onConfirm={reviewBooking}
                onCancel={() => navigate(-1)}
              />

              {(draft.packageId === null || draft.itemId === null) && (
                <div className="booking-add">
                  {draft.packageId === null && (
                    <label>
                      <span>إضافة باقة</span>
                      <select
                        value=""
                        onChange={event =>
                          changeDraft({
                            ...draft,
                            packageId: Number(event.target.value),
                          })
                        }
                      >
                        <option value="">اختر باقة</option>
                        {packages.map(item => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  {draft.itemId === null && (
                    <label>
                      <span>إضافة منتج</span>
                      <select
                        value=""
                        onChange={event =>
                          changeDraft({
                            ...draft,
                            itemId: Number(event.target.value),
                          })
                        }
                      >
                        <option value="">اختر منتجا</option>
                        {products.map(item => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <p>
                    أو تصفح <Link to="/packages">الباقات</Link> و
                    <Link to="/products">المنتجات</Link>
                  </p>
                </div>
              )}
            </div>

            <BookingDetailsPanel
              draft={draft}
              eventTypes={eventTypes}
              disabled={false}
              onChange={changeDraft}
              onSubmit={reviewBooking}
              feedback={feedback}
              extras={
                <>
                  <BookingAddons
                    products={products}
                    excludeId={draft.itemId}
                    selected={draft.extraItemIds}
                    onChange={extraItemIds =>
                      changeDraft({ ...draft, extraItemIds })
                    }
                  />
                  {draft.setupMethod === "team" && (
                    <DeliveryTimeChips
                      delivery={draft.deliveryTime}
                      dismantle={draft.dismantleTime}
                      onChange={(deliveryTime, dismantleTime) =>
                        changeDraft({ ...draft, deliveryTime, dismantleTime })
                      }
                    />
                  )}
                  <BookingNotes
                    value={draft.notes}
                    onChange={notes => changeDraft({ ...draft, notes })}
                  />
                </>
              }
            />
          </>
        )}
      </div>

      {!reviewing && <BookingSuggestions />}
    </div>
  );
}
