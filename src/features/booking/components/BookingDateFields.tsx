import { Input } from "@/components/ui";

import type { BookingDraft } from "../types";
function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${now.getFullYear()}-${month}-${day}`;
}

export function BookingDateFields({ draft, onChange, update }: { draft: BookingDraft; onChange: (draft: BookingDraft) => void; update: <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => void }) {
  return (
    <>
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
    </>
  );
}
