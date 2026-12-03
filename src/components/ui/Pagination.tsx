export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  className?: string;
}

function getPages(page: number, pageCount: number) {
  const pages = new Set<number>([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= pageCount)
    .sort((a, b) => a - b);

  const result: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("gap");
    result.push(p);
  });
  return result;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  className = "",
}: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label="التنقل بين الصفحات"
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      {getPages(page, pageCount).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-ink-muted">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === page ? "page" : undefined}
            aria-label={`صفحة ${item}`}
            className={[
              "grid size-10 place-items-center rounded-pill text-body font-semibold",
              "transition-colors duration-200 motion-reduce:transition-none",
              item === page
                ? "bg-primary text-on-primary"
                : "text-ink hover:bg-primary-soft",
            ].join(" ")}
          >
            {item}
          </button>
        ),
      )}
    </nav>
  );
}
