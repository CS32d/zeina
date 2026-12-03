import { Alert, Button, Checkbox, Input, Radio, Textarea } from "@/components/ui";

import { FilterAccordion } from
  "@/features/themes/components/FilterAccordion";

import {
  themeEventTypes,
  themePackages,
  packageTypes,
} from "@/mocks/themes";

import { decorProducts } from "@/mocks/products";
import { bookingExtras } from "@/mocks/booking";

import type { BookingDraft } from "../types";

interface BookingFormProps {
  draft: BookingDraft;
  onChange: (draft: BookingDraft) => void;
  onReview: () => void;
  feedback: string;
}

const setupMethods = [
  {
    id: "team",
    title: "التركيب بواسطة فريق المنصة",
    description: "يتم تركيب وفك الديكور في مكان المناسبة",
  },
  {
    id: "self",
    title: "أقوم بالتركيب بنفسي",
    description: "حيث يتم التركيب والفك من قبلك",
  },
] as const;

export function BookingForm({
  draft,
  onChange,
  onReview,
  feedback,
}: BookingFormProps) {
  const availablePackages = themePackages.filter(
    item =>
      draft.eventTypeId === null ||
      item.eventTypeId === draft.eventTypeId
  );

  const packageOptions = availablePackages.map(item => ({
    id: item.id,
    name: [
      packageTypes.find(
        type => type.id === item.packageTypeId
      )?.name ?? item.name,
      `(${item.id})`,
    ].join(" "),
  }));

  const selectedProduct = decorProducts.find(
    item => item.id === draft.itemId
  );

  function update<K extends keyof BookingDraft>(
    key: K,
    value: BookingDraft[K]
  ) {
    onChange({ ...draft, [key]: value });
  }

  return (
    <section className="booking-form">
      <h2>تفاصيل الحجز</h2>

      {selectedProduct && (
        <div className="booking-selected-product">
          المنتج المختار: {selectedProduct.name}
        </div>
      )}

      <FilterAccordion
        title="نوع المناسبة"
        options={themeEventTypes}
        value={draft.eventTypeId}
        onChange={value => onChange({
          ...draft,
          eventTypeId: value,
          packageId: null,
        })}
      />

      <FilterAccordion
        title="نوع الباقة"
        options={packageOptions}
        value={draft.packageId}
        onChange={value => update("packageId", value)}
      />

      <fieldset className="booking-fieldset">
        <legend>طريقة التجهيز *</legend>

        {setupMethods.map(method => (
          <Radio
            key={method.id}
            name="setup-method"
            checked={draft.setupMethod === method.id}
            onChange={() =>
              update("setupMethod", method.id)
            }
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
        onChange={event =>
          update("address", event.target.value)
        }
      />

      <fieldset className="booking-fieldset">
        <legend>إضافات اختيارية</legend>

        {bookingExtras.map(extra => (
          <Checkbox
            key={extra.id}
            label={extra.label}
            checked={draft.extras.includes(extra.id)}
            onChange={event =>
              update(
                "extras",
                event.target.checked
                  ? [...draft.extras, extra.id]
                  : draft.extras.filter(id => id !== extra.id)
              )
            }
          />
        ))}
      </fieldset>

      <Textarea
        label="ملاحظات"
        rows={4}
        placeholder="اكتب ملاحظاتك"
        value={draft.notes}
        onChange={event =>
          update("notes", event.target.value)
        }
      />

      <Button fullWidth onClick={onReview}>
        مراجعة الحجز
      </Button>

      {feedback && <Alert variant="info">{feedback}</Alert>}
    </section>
  );
}
