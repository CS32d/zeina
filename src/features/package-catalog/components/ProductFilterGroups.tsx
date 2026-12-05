import type { PackageFilters, ProductFilterOptions } from "../types";
import { FilterAccordion } from "./FilterAccordion";

import { ColorFilter } from "./ColorFilter";
const palette = [
  { id: "pink", label: "وردي", hex: "#EFB9AD" },
  { id: "peach", label: "خوخي", hex: "#E6A99B" },
  { id: "orange", label: "برتقالي", hex: "#F5704A" },
  { id: "blue", label: "أزرق", hex: "#030BA6" },
  { id: "red", label: "أحمر", hex: "#BC0000" },
  { id: "olive", label: "زيتي", hex: "#828D00" },
];

import type { CatalogFiltersProps } from "./CatalogFilters";

export function ProductFilterGroups({ productOptions, filters, onChange }: { productOptions: ProductFilterOptions; filters: PackageFilters; onChange: CatalogFiltersProps["onChange"] }) {
  return (
    <>
      <div className="rounded-card border-2 border-secondary bg-surface p-3">
        <p className="font-display font-bold">نوع المناسبة</p>
        <p className="text-xs text-ink-secondary">
          الربط مع المنتجات غير متاح حالياً
        </p>
      </div>

      <FilterAccordion
        title="الباقة التي تحتوي المنتج"
        options={productOptions.packages}
        value={filters.packageId ?? null}
        onChange={(value) => onChange("packageId", value)}
      />

      <FilterAccordion
        title="عناصر الديكور"
        options={productOptions.items}
        value={filters.decorItemId}
        onChange={(value) => onChange("decorItemId", value)}
      />

      <fieldset disabled className="min-w-0 opacity-60">
        <ColorFilter
          options={palette}
          value={null}
          onChange={() => undefined}
        />
        <p className="mt-2 text-xs text-ink-secondary">
          بيانات الألوان غير متاحة من الخادم
        </p>
      </fieldset>
    </>
  );
}
