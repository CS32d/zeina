import { Link } from "react-router";

import type { CatalogPackage } from "@/features/package-catalog/types";

import type { useBookingPage } from "../hooks/useBookingPage";

export function BookingAddSelection({ draft, changeDraft, packages, products }: Pick<ReturnType<typeof useBookingPage>, "draft" | "changeDraft"> & { packages: readonly CatalogPackage[]; products: readonly CatalogPackage[] }) {
  return (
    <>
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
    </>
  );
}
