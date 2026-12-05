import type { useMyBookingsPage } from "../hooks/useMyBookingsPage";

export function MyBookingsPager({ meta, setPage }: Pick<ReturnType<typeof useMyBookingsPage>, "meta" | "setPage">) {
  return (
    <>
        {meta && meta.totalPages > 1 && (
          <div className="my-bookings-pager">
            <button
              type="button"
              disabled={!meta.hasPreviousPage}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              السابق
            </button>

            <span>
              الصفحة {meta.page} من {meta.totalPages}
            </span>

            <button
              type="button"
              disabled={!meta.hasNextPage}
              onClick={() => setPage((current) => current + 1)}
            >
              التالي
            </button>
          </div>
        )}
    </>
  );
}
