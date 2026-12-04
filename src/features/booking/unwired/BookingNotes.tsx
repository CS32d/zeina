interface Props {
  value: string;
  onChange: (value: string) => void;
}

/**
 * NOT WIRED: Figma "ملاحظات". The API has no notes field on bookings, so the
 * text stays in the draft and is never sent. To wire later: add `notes` to
 * CreateBookingPayload in BookingReviewPage.confirm().
 */
export function BookingNotes({ value, onChange }: Props) {
  return (
    <div className="booking-notes">
      <label htmlFor="booking-notes">ملاحظات</label>
      <textarea
        id="booking-notes"
        rows={4}
        placeholder="اكتب ملاحظاتك"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
