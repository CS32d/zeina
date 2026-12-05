import { useMemo, useState } from "react";

import { filterPackages } from "../utils/filterPackages";
import type { PackageFilters, CatalogPackage } from "../types";

const emptyFilters: PackageFilters = {
  sort: "mostBooked",
  eventTypeId: null,
  packageTypeId: null,
  packageId: null,
  decorItemId: null,
  colorId: null,
  priceFrom: "",
  priceTo: "",
};

/**
 * Keeps two copies of the filters: `draft` follows the sidebar controls,
 * `applied` is what the grid uses (updated by "تطبيق الفلتر").
 * The search text filters live.
 */
export function useCatalogFilters(
  packages: readonly CatalogPackage[],
  initialEventTypeId: number | null,
  initialSort: PackageFilters["sort"] = "mostBooked",
) {
  const initial: PackageFilters = { ...emptyFilters, sort: initialSort, eventTypeId: initialEventTypeId };

  const [draft, setDraft] = useState<PackageFilters>(initial);
  const [applied, setApplied] = useState<PackageFilters>(initial);
  const [search, setSearch] = useState("");

  const results = useMemo(
    () => filterPackages(packages, applied, search),
    [packages, applied, search],
  );

  const updateDraft = <K extends keyof PackageFilters>(key: K, value: PackageFilters[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  return {
    draft,
    applied,
    search,
    results,
    setSearch,
    updateDraft,
    apply: () => setApplied(draft),
    clear: () => {
      setDraft({ ...emptyFilters, sort: initialSort });
      setApplied({ ...emptyFilters, sort: initialSort });
      setSearch("");
    },
  };
}
