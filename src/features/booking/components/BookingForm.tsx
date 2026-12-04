import { Alert, Button, Input, Radio } from "@/components/ui";

import { FilterAccordion } from
  "@/features/package-catalog/components/FilterAccordion";
import type { CatalogEventType, CatalogPackage } from "@/features/package-catalog/types";

import type { BookingDraft } from "../types";

interface BookingFormProps {
  draft: BookingDraft;
  eventTypes: readonly CatalogEventType[];
  packages: readonly CatalogPackage[];
  products: readonly CatalogPackage[];
  onChange: (draft: BookingDraft) => void;
  onReview: () => void;
  feedback: string;
}

const setupMethods = [
  {
    id: "team",
    title: "التركيب بواسطة فريق المنصة",
    description: "توصيل وتركيب وفك الديكور في مكان المناسبة",
  },
  {
    id: "self",
    title: "أقوم بالاستلام والتركيب بنفسي",
    description: "تستلم القطع وتعيدها بنفسك",
  },
] as const;

export function BookingForm({
  draft,
  eventTypes,
  packages,
  products,
  onChange,
  onReview,
  feedback,
}: BookingFormProps) {
  const packageOptions = packages.map(item => ({
    id: item.id,
    name: item.name,
  }));

  const selectedProduct = products.find(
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
        options={eventTypes}
        value={draft.eventTypeId}
        onChange={value => update("eventTypeId", value)}
      />

      <FilterAccordion
        title="الباقة"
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
        label="عنوان المناسبة *"
        placeholder="ادخل العنوان"
        value={draft.address}
        onChange={event =>
          update("address", event.target.value)
        }
      />

      <Button fullWidth onClick={onReview}>
        مراجعة الحجز
      </Button>

      {feedback && <Alert variant="info">{feedback}</Alert>}
    </section>
  );
}
