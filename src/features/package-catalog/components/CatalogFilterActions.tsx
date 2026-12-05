import { Button } from "@/components/ui";

import type { CatalogFiltersProps } from "./CatalogFilters";

export function CatalogFilterActions({ onApply, onClear }: Pick<CatalogFiltersProps, "onApply" | "onClear">) {
  return (
    <div className="relative z-10 flex flex-col gap-4">
      <Button fullWidth onClick={onApply}>
        تطبيق الفلتر
      </Button>
      <Button fullWidth variant="secondary" onClick={onClear}>
        مسح الكل
      </Button>
    </div>
  );
}
