import type {
  SortKey,
  PackageFilters,
  CatalogPackage,
} from "../types";

const sorters: Record<SortKey, (a: CatalogPackage, b: CatalogPackage) => number> = {
  topRated: (a, b) => b.rating - a.rating,
  discounts: (a, b) => b.discountPercent - a.discountPercent,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  mostBooked: (a, b) => b.bookingsCount - a.bookingsCount,
};

function parsePrice(value: string): number | null {
  const parsed = Number(value);
  return value.trim() === "" || Number.isNaN(parsed) ? null : parsed;
}

/** Client-side search + filter + sort. Replace with query params later. */
export function filterPackages(
  packages: readonly CatalogPackage[],
  filters: PackageFilters,
  search: string,
): CatalogPackage[] {
  const query = search.trim().toLowerCase();
  const from = parsePrice(filters.priceFrom);
  const to = parsePrice(filters.priceTo);

  return packages
    .filter((item) => {
      if (query && !`${item.name} ${item.description ?? ""}`.toLowerCase().includes(query)) {
        return false;
      }
      if (
        filters.eventTypeId !== null &&
        item.eventTypeId !== null &&
        item.eventTypeId !== filters.eventTypeId
      ) return false;
      if (filters.packageId != null &&
          !item.packageIds?.includes(filters.packageId)) return false;
      if (filters.packageTypeId !== null && item.packageTypeId !== filters.packageTypeId) return false;
      if (filters.decorItemId !== null && !item.decorItemIds.includes(filters.decorItemId)) return false;
      if (filters.colorId !== null && !item.colorIds.includes(filters.colorId)) return false;
      if (from !== null && item.dailyPrice < from) return false;
      if (to !== null && item.dailyPrice > to) return false;
      return true;
    })
    .sort(sorters[filters.sort]);
}
