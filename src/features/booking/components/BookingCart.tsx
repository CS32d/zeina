import { BookingCartRow } from "./BookingCartRow";
import { BookingCartHeader } from "./BookingCartHeader";
import { BookingCartActions } from "./BookingCartActions";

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

      <BookingCartHeader />

      <div className="cart-items">
        {items.map(item => (
          <BookingCartRow key={item.key} item={item} onQuantity={onQuantity} onRemove={onRemove} onEdit={onEdit} />
        ))}

        {!items.length && (
          <p className="py-12 text-center text-ink-secondary">
            السلة فارغة
          </p>
        )}
      </div>

      <BookingCartActions items={items} onConfirm={onConfirm} onCancel={onCancel} />
    </section>
  );
}
