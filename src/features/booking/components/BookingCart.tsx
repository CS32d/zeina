import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui";

export interface CartItem {
  key: string;
  id: number;
  kind: "package" | "item";
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface BookingCartProps {
  items: CartItem[];
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (item: CartItem) => void;
  onEdit: () => void;
  onConfirm: () => void;
}

export function BookingCart({
  items,
  onQuantity,
  onRemove,
  onEdit,
  onConfirm,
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
              <strong>{item.name}</strong>
            </div>

            <strong className="cart-price" dir="ltr">
              ${(item.price * item.quantity).toFixed(2)}
            </strong>

            <div className="cart-quantity">
              <button
                type="button"
                aria-label={`تقليل كمية ${item.name}`}
                disabled={item.quantity <= 1}
                onClick={() =>
                  onQuantity(item.key, item.quantity - 1)
                }
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                type="button"
                aria-label={`زيادة كمية ${item.name}`}
                onClick={() =>
                  onQuantity(item.key, item.quantity + 1)
                }
              >
                +
              </button>
            </div>

            <div className="cart-actions">
              <button
                type="button"
                aria-label={`حذف ${item.name}`}
                onClick={() => onRemove(item)}
              >
                <Trash2 size={20} />
              </button>

              <button
                type="button"
                aria-label={`تعديل ${item.name}`}
                onClick={onEdit}
              >
                <Pencil size={20} />
              </button>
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

        <Button variant="secondary" onClick={onEdit}>
          إلغاء
        </Button>
      </div>
    </section>
  );
}
