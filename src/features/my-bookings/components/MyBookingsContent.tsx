import { getCancelErrorMessage } from "@/services/bookings.service";

import { CancelBookingDialog } from "../components/CancelBookingDialog";

import { useMyBookingsPage } from "../hooks/useMyBookingsPage";
import { MyBookingsTabs } from "./MyBookingsTabs";
import { MyBookingsList } from "./MyBookingsList";
import { MyBookingsPager } from "./MyBookingsPager";

export function MyBookingsContent() {
  const { status, setStatus, setPage, target, setTarget, cancelError, setCancelError, bookings, cancel, list, meta } = useMyBookingsPage();
  return (
    <section dir="rtl" className="my-bookings">
      <div className="my-bookings-container">
        <h1>حجوزاتي</h1>

        <MyBookingsTabs status={status} setStatus={setStatus} setPage={setPage} />

        <MyBookingsList bookings={bookings} list={list} cancel={cancel} setCancelError={setCancelError} setTarget={setTarget} />

        <MyBookingsPager meta={meta} setPage={setPage} />
      </div>

      <CancelBookingDialog
        open={target !== null}
        status={target?.status ?? ""}
        pending={cancel.isPending}
        error={cancelError}
        onClose={() => setTarget(null)}
        onConfirm={() => {
          if (!target) return;

          setCancelError("");
          cancel.mutate(target.id, {
            onSuccess: () => setTarget(null),
            onError: (error) => setCancelError(getCancelErrorMessage(error)),
          });
        }}
      />
    </section>
  );
}
