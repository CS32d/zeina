import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CatalogPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

/** Page slots with an ellipsis when the range is long: 1 … c-1 c c+1 … last. */
function pageSlots(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const window = new Set<number>([
    1,
    totalPages,
    page - 1,
    page,
    page + 1,
  ]);

  const sorted = [...window]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  const slots: (number | "ellipsis")[] = [];
  let previous = 0;

  for (const n of sorted) {
    if (previous && n - previous > 1) slots.push("ellipsis");
    slots.push(n);
    previous = n;
  }

  return slots;
}

export function CatalogPagination({
  page,
  totalPages,
  onChange,
}: CatalogPaginationProps) {
  if (totalPages <= 1) return null;

  const buttonBase =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm transition-colors";
  const idle = "border-border bg-surface text-ink hover:border-primary";
  const active = "border-primary bg-primary text-on-primary";

  return (
    <nav
      aria-label="التنقل بين الصفحات"
      className="mt-10 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={`${buttonBase} ${idle} gap-1 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        السابق
        <ChevronRight size={16} aria-hidden="true" />
      </button>

      {pageSlots(page, totalPages).map((slot, index) =>
        slot === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="px-1 text-ink"
          >
            …
          </span>
        ) : (
          <button
            key={slot}
            type="button"
            aria-current={slot === page ? "page" : undefined}
            onClick={() => onChange(slot)}
            className={`${buttonBase} ${slot === page ? active : idle}`}
          >
            {slot}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className={`${buttonBase} ${idle} gap-1 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronLeft size={16} aria-hidden="true" />
        التالي
      </button>
    </nav>
  );
}
