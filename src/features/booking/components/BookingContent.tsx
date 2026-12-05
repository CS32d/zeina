import type { CatalogEventType, CatalogPackage } from "@/features/package-catalog/types";

import { BookingSuggestions } from "../components/BookingSuggestions";
import { BookingCart } from "../components/BookingCart";
import { BookingDetailsPanel } from "../components/BookingDetailsPanel";
import { BookingAddons } from "../components/BookingAddons";
import { BookingNotes } from "../unwired/BookingNotes";
import { DeliveryTimeChips } from "../unwired/DeliveryTimeChips";

import BookingReviewPage from "../pages/BookingReviewPage";

import { useBookingPage } from "../hooks/useBookingPage";
import { BookingFlorals } from "./BookingFlorals";
import { BookingAddSelection } from "./BookingAddSelection";

export function BookingContent({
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
  const { navigate, draft, setReviewing, feedback, reviewing, setQuantities, cartItems, changeDraft, reviewBooking, eventTypeName } = useBookingPage({ params, eventTypes, packages, products });
  return (
    <div className="booking-page" dir="rtl">
      <BookingFlorals />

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

              <BookingAddSelection draft={draft} changeDraft={changeDraft} packages={packages} products={products} />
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
