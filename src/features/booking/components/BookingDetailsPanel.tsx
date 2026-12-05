import { BookingDateFields } from "./BookingDateFields";
import { BookingEventTypeField } from "./BookingEventTypeField";
import { BookingSetupMethodField } from "./BookingSetupMethodField";
import type { ReactNode } from "react";
import { Alert, Button, Input } from "@/components/ui";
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

      <BookingDateFields draft={draft} onChange={onChange} update={update} />

      <BookingEventTypeField draft={draft} eventTypes={eventTypes} update={update} />

      <BookingSetupMethodField draft={draft} update={update} />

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
