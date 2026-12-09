import { Link } from "react-router";

export function DealCardActions({ price, to, compactBelowLg = false }: { price: number; to: string; compactBelowLg?: boolean }) {
  return (
    <div
      dir="ltr"
      className={`mt-auto grid items-center pt-3 ${compactBelowLg ? "grid-cols-1 gap-2 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-3" : "grid-cols-[auto_minmax(0,1fr)] gap-3"}`}
    >
      <p className={`whitespace-nowrap text-left font-bold text-primary ${compactBelowLg ? "text-base lg:text-2xl" : "text-2xl"}`}>
        {price} $
      </p>

      <Link
        dir="rtl"
        to={to}
        className={`flex items-center justify-center rounded-control bg-primary px-3 py-2 text-center font-medium text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-active ${compactBelowLg ? "min-h-10 whitespace-nowrap px-2 text-sm lg:min-h-[3.25rem] lg:whitespace-normal lg:px-3 lg:text-base" : "min-h-[3.25rem] text-base"}`}
      >
        عرض التفاصيل
      </Link>
    </div>
  );
}
