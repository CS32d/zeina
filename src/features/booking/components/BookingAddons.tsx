import type { CatalogPackage } from "@/features/package-catalog/types";

interface Props {
  products: readonly CatalogPackage[];
  /** The main product, already in the cart. */
  excludeId: number | null;
  selected: number[];
  onChange: (ids: number[]) => void;
}

const MAX_SHOWN = 6;

/** Figma "إضافات اختيارية". WIRED: each checked add-on is booked as a real item (GET /items). */
export function BookingAddons({ products, excludeId, selected, onChange }: Props) {
  const options = products.filter((p) => p.id !== excludeId).slice(0, MAX_SHOWN);

  if (options.length === 0) return null;

  return (
    <fieldset className="booking-fieldset booking-addons">
      <legend>إضافات اختيارية</legend>

      {options.map((p) => {
        const checked = selected.includes(p.id);

        return (
          <label key={p.id} className="booking-addon">
            <input
              type="checkbox"
              checked={checked}
              onChange={() =>
                onChange(
                  checked
                    ? selected.filter((id) => id !== p.id)
                    : [...selected, p.id],
                )
              }
            />
            <span>{p.name}</span>
            <small dir="ltr">${p.dailyPrice.toFixed(2)}</small>
          </label>
        );
      })}
    </fieldset>
  );
}
