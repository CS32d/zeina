const slots = ["9 صباحاً", "12 ظهراً", "3 عصراً", "6 مساءً"];

interface Props {
  delivery: string;
  dismantle: string;
  onChange: (delivery: string, dismantle: string) => void;
}

function Row({
  label,
  value,
  onPick,
}: {
  label: string;
  value: string;
  onPick: (v: string) => void;
}) {
  return (
    <div className="time-chips-row">
      <span>{label}</span>
      <div>
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={value === s}
            onClick={() => onPick(value === s ? "" : s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * NOT WIRED: Figma delivery / dismantle time. The API has no time fields, so
 * the choice stays in the draft and is never sent. To wire later: add the
 * fields to CreateBookingPayload in BookingReviewPage.confirm().
 */
export function DeliveryTimeChips({ delivery, dismantle, onChange }: Props) {
  return (
    <fieldset className="booking-fieldset time-chips">
      <legend>موعد التوصيل والفك</legend>
      <Row label="موعد التوصيل" value={delivery} onPick={(v) => onChange(v, dismantle)} />
      <Row label="موعد الفك والترجيع" value={dismantle} onPick={(v) => onChange(delivery, v)} />
    </fieldset>
  );
}
