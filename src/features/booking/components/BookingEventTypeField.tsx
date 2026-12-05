import type { CatalogEventType } from "@/features/package-catalog/types";
import type { BookingDraft } from "../types";

export function BookingEventTypeField({ draft, eventTypes, update }: { draft: BookingDraft; eventTypes: readonly CatalogEventType[]; update: <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => void }) {
  return (
    <div className="booking-select">
      <label htmlFor="booking-event-type">نوع المناسبة *</label>
      <select
        id="booking-event-type"
        value={draft.eventTypeId ?? ""}
        onChange={(event) =>
          update(
            "eventTypeId",
            event.target.value ? Number(event.target.value) : null,
          )
        }
      >
        <option value="">اختر نوع المناسبة</option>
        {eventTypes.map((type) => (
          <option key={type.id} value={type.id}>
            {type.name}
          </option>
        ))}
      </select>
    </div>
  );
}
