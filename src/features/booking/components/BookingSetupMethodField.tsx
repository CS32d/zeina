import { Radio } from "@/components/ui";

import type { BookingDraft } from "../types";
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

export function BookingSetupMethodField({ draft, update }: { draft: BookingDraft; update: <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => void }) {
  return (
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
  );
}
