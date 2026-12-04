import type { CatalogPackage } from "@/features/package-catalog/types";

import type { CartItem } from "./components/BookingCart";
import type { BookingDraft } from "./types";

/** Cart rows for the selected package and product (the API books both). */
export function buildCartItems(
  draft: BookingDraft,
  packages: readonly CatalogPackage[],
  products: readonly CatalogPackage[],
  quantities: Record<string, number>,
): CartItem[] {
  const items: CartItem[] = [];

  const selectedPackage = packages.find(
    (item) => item.id === draft.packageId,
  );
  const selectedProduct = products.find(
    (item) => item.id === draft.itemId,
  );

  if (selectedPackage) {
    items.push({
      key: `package-${selectedPackage.id}`,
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

  for (const id of draft.extraItemIds) {
    const extra = products.find((item) => item.id === id);

    if (!extra || extra.id === draft.itemId) continue;

    const key = `item-${extra.id}`;

    items.push({
      key,
      id: extra.id,
      kind: "item",
      name: extra.name,
      image: extra.imageUrl ?? "",
      price: extra.dailyPrice,
      quantity: quantities[key] ?? 1,
      extra: true,
    });
  }

  return items;
}
