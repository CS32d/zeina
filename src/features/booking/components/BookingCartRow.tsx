import { Pencil, Trash2 } from "lucide-react";
import { IconButton, NumberStepper } from "@/components/ui";
import { ProductColorDot } from "../unwired/ProductColorDot";
import type { CartItem } from "./BookingCart";

export function BookingCartRow({ item, onQuantity, onRemove, onEdit }: { item: CartItem; onQuantity: (key: string, quantity: number) => void; onRemove: (item: CartItem) => void; onEdit: (item: CartItem) => void }) {
  return (
    <article className="cart-item">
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
  );
}
