import { ProductFilterGroups } from "./ProductFilterGroups";
import { CatalogFilterActions } from "./CatalogFilterActions";
import { SlidersHorizontal } from "lucide-react";

import flowerArrangement from "@/assets/themes/decor-flower-arrangement.webp";
import { sortOptions } from "@/mocks/catalog";
import type { CatalogEventType, PackageFilters, ProductFilterOptions } from "../types";
import { FilterAccordion } from "./FilterAccordion";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { SortChips } from "./SortChips";

export interface CatalogFiltersProps {
  filters: PackageFilters;
  eventTypes: readonly CatalogEventType[];
  productOptions?: ProductFilterOptions;
  onChange: <K extends keyof PackageFilters>(key: K, value: PackageFilters[K]) => void;
  onApply: () => void;
  onClear: () => void;
}

export function CatalogFilters({
  filters,
  eventTypes,
  productOptions,
  onChange,
  onApply,
  onClear,
}: CatalogFiltersProps) {
  return (
    <aside
      aria-label="الفلاتر"
      className="relative flex w-full flex-col gap-8 overflow-hidden rounded-panel bg-primary-soft px-3 pb-40 pt-5 shadow-md lg:w-75.5 lg:shrink-0"
    >
      <h2 className="flex items-center gap-2 text-lg font-bold text-charcoal">
        <SlidersHorizontal size={20} aria-hidden="true" />
        الفلاتر
      </h2>

      <SortChips
        options={sortOptions}
        disabledKeys={productOptions
          ? [
              "topRated", "discounts", "mostBooked",
              ...(!productOptions.hasDates ? ["newest" as const] : []),
            ]
          : []}
        value={filters.sort}
        onChange={(value) => onChange("sort", value)}
      />

      {/* Package family, decor items and colors have no backend data yet. */}
      {eventTypes.length > 0 && (
        <FilterAccordion
          title="نوع المناسبة"
          options={eventTypes}
          value={filters.eventTypeId}
          onChange={(value) => onChange("eventTypeId", value)}
        />
      )}

      {productOptions && (
        <ProductFilterGroups productOptions={productOptions} filters={filters} onChange={onChange} />
      )}

      <PriceRangeFilter
        from={filters.priceFrom}
        to={filters.priceTo}
        onFromChange={(value) => onChange("priceFrom", value)}
        onToChange={(value) => onChange("priceTo", value)}
      />

      <CatalogFilterActions onApply={onApply} onClear={onClear} />

      <img
        src={flowerArrangement}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -inset-s-6 w-52 select-none"
      />
    </aside>
  );
}
