import { useRef } from "react";

import { themePackages } from "@/mocks/themes";
import { decorProducts } from "@/mocks/products";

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
  quantities: Record<string, number>;
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (item: CartItem) => void;
  onBack: () => void;
}

export default function BookingReviewPage({
  draft,
  quantities,
  onQuantity,
  onRemove,
  onBack,
}: BookingReviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items: CartItem[] = [];

  const selectedPackage = themePackages.find(
    item => item.id === draft.packageId
  );

  const selectedProduct = decorProducts.find(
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
      quantity: quantities[key] ?? 1,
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

  return (
    <>
      <BookingCart
        items={items}
        onQuantity={onQuantity}
        onRemove={onRemove}
        onEdit={onBack}
        onConfirm={() => dialogRef.current?.showModal()}
      />

      <BookingSummary draft={draft} items={items} />

      <BookingConfirmation
        dialogRef={dialogRef}
        date={draft.date}
      />
    </>
  );
}
