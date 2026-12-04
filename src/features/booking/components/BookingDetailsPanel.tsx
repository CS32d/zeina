import type { ReactNode } from "react";
import { Alert, Button, Input, Radio } from "@/components/ui";
import type { CatalogEventType } from "@/features/package-catalog/types";

import type { BookingDraft } from "../types";

interface BookingDetailsPanelProps {
  draft: BookingDraft;
  eventTypes: readonly CatalogEventType[];
  disabled: boolean;
  onChange: (draft: BookingDraft) => void;
  onSubmit: () => void;
  feedback: string;
  /** Slot under the address: add-ons, time chips, notes. */
  extras?: ReactNode;
}

const setupMethods = [
  {
    id: "team",
    title: "التركيب بواسطة فريق المنصة",
    description: "يتم تركيب في مكان المناسبة والفك بعد الانتهاء",
  },
  {
    id: "self",
    title: "أقوم بالتركيب بنفسي",
    description: "حيث يتم تركيب والفك من قبلك",
  },
] as const;

function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${now.getFullYear()}-${month}-${day}`;
}

/** Figma "حدد تفاصيل الحجز": dates, event type, setup method, address. */
export function BookingDetailsPanel({
  draft,
  eventTypes,
  disabled,
  onChange,
  onSubmit,
  feedback,
  extras,
}: BookingDetailsPanelProps) {
  function update<K extends keyof BookingDraft>(
    key: K,
    value: BookingDraft[K],
  ) {
    onChange({ ...draft, [key]: value });
  }

  return (
    <section className="booking-details-panel">
      <h2>حدد تفاصيل الحجز</h2>

      <Input
        label="تاريخ الاستلام"
        type="date"
        min={today()}
        value={draft.date}
        onChange={(event) => {
          const date = event.target.value;

          onChange({
            ...draft,
            date,
            endDate:
              draft.endDate && draft.endDate < date ? date : draft.endDate,
          });
        }}
      />

      <Input
        label="تاريخ الارجاع"
        type="date"
        min={draft.date || today()}
        value={draft.endDate}
        onChange={(event) => update("endDate", event.target.value)}
      />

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

      <fieldset className="booking-fieldset">
        <legend>طريقة التجهيز *</legend>

        {setupMethods.map((method) => (
          <Radio
            key={method.id}
            name="setup-method"
            checked={draft.setupMethod === method.id}
            onChange={() => update("setupMethod", method.id)}
            label={
              <span className="flex flex-col">
                <strong className="font-semibold text-primary">
                  {method.title}
                </strong>
                <small className="text-caption text-ink-secondary">
                  {method.description}
                </small>
              </span>
            }
          />
        ))}
      </fieldset>

      <Input
        label="العنوان"
        placeholder="ادخل العنوان"
        value={draft.address}
        onChange={(event) => update("address", event.target.value)}
      />

      {extras}

      <Button fullWidth disabled={disabled} onClick={onSubmit}>
        إتمام الحجز
      </Button>

      {feedback && <Alert variant="info">{feedback}</Alert>}
    </section>
  );
}
