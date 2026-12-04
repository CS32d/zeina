import { useState } from "react";

import { Button } from "@/components/ui";

/**
 * NOT WIRED: Figma "تعديل موعد الحجز". There is no endpoint to change a
 * booking's dates, so no request is sent. To wire later: replace `onRequest`
 * with a mutation (one hook in hooks/useBookings.ts) and open a date form.
 */
export function EditBookingDateButton({
  onRequest,
}: {
  onRequest?: () => void;
}) {
  const [notice, setNotice] = useState(false);

  return (
    <>
      <Button
        onClick={() => {
          if (onRequest) onRequest();
          else setNotice(true);
        }}
      >
        تعديل موعد الحجز
      </Button>
      {notice && (
        <p role="status" className="booking-details-reason">
          تعديل الموعد غير متاح حالياً.
        </p>
      )}
    </>
  );
}
