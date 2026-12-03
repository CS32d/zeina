import { Link } from "react-router";

interface CardActionsProps {
  priceLabel: string;
  to: string;
  className?: string;
}

export function CardActions({
  priceLabel,
  to,
  className = "",
}: CardActionsProps) {
  return (
    <div dir="rtl" className={`flex items-center gap-3 ${className}`}>
      <p dir="ltr" className="shrink-0 whitespace-nowrap text-xl font-bold text-primary">
        {priceLabel}
      </p>
      <Link
        to={to}
        className="flex-1 rounded-control bg-primary px-4 py-2.5 text-center text-caption font-bold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-active"
      >
        عرض التفاصيل
      </Link>
    </div>
  );
}
