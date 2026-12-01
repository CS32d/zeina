import { useMemo, useState } from "react";

import { filterPackages } from "../utils/filterPackages";
import type { ThemeFilters, ThemePackage } from "../types";

const emptyFilters: ThemeFilters = {
  sort: "mostBooked",
  eventTypeId: null,
  packageTypeId: null,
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
export function useThemeFilters(
  packages: readonly ThemePackage[],
  initialEventTypeId: number | null,
) {
  const initial: ThemeFilters = { ...emptyFilters, eventTypeId: initialEventTypeId };

  const [draft, setDraft] = useState<ThemeFilters>(initial);
  const [applied, setApplied] = useState<ThemeFilters>(initial);
  const [search, setSearch] = useState("");

  const results = useMemo(
    () => filterPackages(packages, applied, search),
    [packages, applied, search],
  );

  const updateDraft = <K extends keyof ThemeFilters>(key: K, value: ThemeFilters[K]) =>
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
      setDraft(emptyFilters);
      setApplied(emptyFilters);
      setSearch("");
    },
  };
}
