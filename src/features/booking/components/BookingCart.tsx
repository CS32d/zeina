import { Pencil, Trash2 } from "lucide-react";
import { Button, IconButton, NumberStepper } from "@/components/ui";
import { ProductColorDot } from "../unwired/ProductColorDot";

export interface CartItem {
  key: string;
  id: number;
  kind: "package" | "item";
  name: string;
  image: string;
  price: number;
  quantity: number;
  /** True for add-ons chosen in the details panel. */
  extra?: boolean;
}

interface BookingCartProps {
  items: CartItem[];
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (item: CartItem) => void;
  onEdit: (item: CartItem) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function BookingCart({
  items,
  onQuantity,
  onRemove,
  onEdit,
  onConfirm,
  onCancel,
}: BookingCartProps) {
  return (
    <section className="booking-cart">
      <h2>السلة</h2>

      <div className="cart-table-header">
        <span>المنتج</span>
        <span>السعر</span>
        <span>الكمية</span>
        <span />
      </div>

      <div className="cart-items">
        {items.map(item => (
          <article key={item.key} className="cart-item">
            <div className="cart-product">
              {item.image && (
                <img src={item.image} alt={item.name} />
              )}
              <span className="flex flex-col gap-1">
                <strong>{item.name}</strong>
                <ProductColorDot />
              </span>
            </div>

            <strong className="cart-price" dir="ltr">
              ${(item.price * item.quantity).toFixed(2)}
            </strong>

            <div className="flex items-center justify-center">
              <NumberStepper
                value={item.quantity}
                min={1}
                max={item.kind === "package" ? 1 : undefined}
                onChange={(quantity) =>
                  onQuantity(item.key, quantity)
                }
                decreaseLabel={`تقليل كمية ${item.name}`}
                increaseLabel={`زيادة كمية ${item.name}`}
              />
            </div>

            <div className="flex items-center justify-center gap-2">
              <IconButton
                label={`حذف ${item.name}`}
                icon={<Trash2 size={20} aria-hidden="true" />}
                onClick={() => onRemove(item)}
              />

              <IconButton
                label={`تعديل ${item.name}`}
                icon={<Pencil size={20} aria-hidden="true" />}
                onClick={() => onEdit(item)}
              />
            </div>
          </article>
        ))}

        {!items.length && (
          <p className="py-12 text-center text-ink-secondary">
            السلة فارغة
          </p>
        )}
      </div>

      <div className="cart-buttons">
        <Button
          disabled={!items.length}
          onClick={onConfirm}
        >
          إتمام الحجز
        </Button>

        <Button variant="secondary" onClick={onCancel}>
          إلغاء
        </Button>
      </div>
    </section>
  );
}
