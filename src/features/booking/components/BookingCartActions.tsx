import { Button } from "@/components/ui";

import type { CartItem } from "./BookingCart";

export function BookingCartActions({ items, onConfirm, onCancel }: { items: CartItem[]; onConfirm: () => void; onCancel: () => void }) {
  return (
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
  );
}
