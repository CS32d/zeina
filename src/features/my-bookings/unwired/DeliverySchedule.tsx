/**
 * NOT WIRED: Figma "موعد التوصيل" / "موعد الفك والترجيع". The booking API has
 * no time fields, so the rows show "غير محدد". To wire later: pass the values
 * from MyBooking once the backend returns them.
 */
export function DeliverySchedule({
  delivery,
  dismantle,
}: {
  delivery?: string;
  dismantle?: string;
}) {
  return (
    <>
      <div>
        <dt>موعد التوصيل</dt>
        <dd>{delivery || "غير محدد"}</dd>
      </div>
      <div>
        <dt>موعد الفك والترجيع</dt>
        <dd>{dismantle || "غير محدد"}</dd>
      </div>
    </>
  );
}
