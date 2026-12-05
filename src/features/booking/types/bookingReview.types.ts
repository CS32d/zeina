import type { CatalogPackage } from "@/features/package-catalog/types";
import type { CartItem } from "../components/BookingCart";
import type { BookingDraft } from "../types";
export interface BookingReviewProps {
  draft: BookingDraft;
  items: CartItem[];
  products: readonly CatalogPackage[];
  eventTypeName: string;
  onBack: () => void;
}
