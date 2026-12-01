import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui";
import flowerArrangement from "@/assets/themes/decor-flower-arrangement.webp";
import {
  colorOptions,
  decorItems,
  packageTypes,
  sortOptions,
  themeEventTypes,
} from "@/mocks/themes";
import type { ThemeFilters } from "../types";
import { ColorFilter } from "./ColorFilter";
import { FilterAccordion } from "./FilterAccordion";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { SortChips } from "./SortChips";

export interface ThemesFiltersProps {
  filters: ThemeFilters;
  onChange: <K extends keyof ThemeFilters>(key: K, value: ThemeFilters[K]) => void;
  onApply: () => void;
  onClear: () => void;
}

export function ThemesFilters({
  filters,
  onChange,
  onApply,
  onClear,
}: ThemesFiltersProps) {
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
        value={filters.sort}
        onChange={(value) => onChange("sort", value)}
      />

      <FilterAccordion
        title="نوع المناسبة"
        options={themeEventTypes}
        value={filters.eventTypeId}
        onChange={(value) => onChange("eventTypeId", value)}
      />
      <FilterAccordion
        title="نوع الباقة"
        options={packageTypes}
        value={filters.packageTypeId}
        onChange={(value) => onChange("packageTypeId", value)}
      />
      <FilterAccordion
        title="عناصر الديكور"
        options={decorItems}
        value={filters.decorItemId}
        onChange={(value) => onChange("decorItemId", value)}
      />

      <ColorFilter
        options={colorOptions}
        value={filters.colorId}
        onChange={(value) => onChange("colorId", value)}
      />

      <PriceRangeFilter
        from={filters.priceFrom}
        to={filters.priceTo}
        onFromChange={(value) => onChange("priceFrom", value)}
        onToChange={(value) => onChange("priceTo", value)}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <Button fullWidth onClick={onApply}>
          تطبيق الفلتر
        </Button>
        <Button fullWidth variant="secondary" onClick={onClear}>
          مسح الكل
        </Button>
      </div>

      <img
        src={flowerArrangement}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -inset-s-6 w-52 select-none"
      />
    </aside>
  );
}
