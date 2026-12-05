import { Link } from "react-router";

export function DealCardActions({ price, to }: { price: number; to: string }) {
  return (
    <div
      dir="ltr"
      className="mt-auto grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 pt-3"
    >
      <p className="whitespace-nowrap text-left text-2xl font-bold text-primary">
        {price} $
      </p>

      <Link
        dir="rtl"
        to={to}
        className="flex min-h-[3.25rem] items-center justify-center rounded-control bg-primary px-3 py-2 text-center text-base font-medium text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-active"
      >
        عرض التفاصيل
      </Link>
    </div>
  );
}
