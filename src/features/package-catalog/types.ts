import type { EventTypeData, PackageData } from "@/features/home/types";

/**
 * View models for the package catalog (search + filters) page.
 *
 * API-shaped fields mirror GET /api/event-types and GET /api/packages
 * (https://event-decoration-rental-production.up.railway.app/docs-json).
 * Fields marked "presentation" are not exposed by the backend yet, so the
 * client filters on them using the mock data.
 */

/** Event type as listed in the filter accordion. */
export type CatalogEventType = Pick<EventTypeData, "id" | "name">;

/** Option of a simple filter list (package type, decor item). */
export interface FilterOption {
  id: number;
  name: string;
}

export interface ProductFilterOptions {
  packages: readonly FilterOption[];
  items: readonly FilterOption[];
  hasDates: boolean;
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface CatalogPackage extends PackageData {
  /** null while the backend does not link packages to event types. */
  eventTypeId: number | null;
  /** Presentation: package family ("الباقة الكلاسيكية", ...). */
  packageTypeId: number;
  /** Presentation: decor items included in the package. */
  decorItemIds: number[];
  /** Total decor pieces (sum of item quantities); used by the catalog tags row. */
  piecesCount?: number;
  packageIds?: number[];
  /** Presentation: dominant colors of the package. */
  colorIds: string[];
  /** ISO date, used by the "الأحدث" sort. */
  createdAt: string;
  /** Used by the "الأكثر حجزا" sort. */
  bookingsCount: number;
  /** Percentage, used by the "الحسومات" sort. */
  discountPercent: number;
}

export type SortKey = "topRated" | "discounts" | "newest" | "mostBooked";

export interface PackageFilters {
  sort: SortKey;
  eventTypeId: number | null;
  packageTypeId: number | null;
  packageId?: number | null;
  decorItemId: number | null;
  colorId: string | null;
  /** Text inputs keep strings so the field can be empty. */
  priceFrom: string;
  priceTo: string;
}
