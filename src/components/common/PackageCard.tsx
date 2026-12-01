import { Link } from "react-router";

export interface PackageCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  priceLabel: string;
  badge?: string;
  rating?: number;
  reviewCount?: number;
  to: string;
}

export function PackageCard({
  title,
  description,
  image,
  imageAlt = "",
  priceLabel,
  badge,
  rating,
  reviewCount,
  to,
}: PackageCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-panel border border-border bg-surface shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
        />

        {badge && (
          <span className="absolute inset-s-3 top-3 rounded-pill bg-primary-soft px-3 py-1 text-caption font-semibold text-primary">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-display text-heading-4 text-heading">
          {title}
        </h3>

        <p className="text-caption text-ink-secondary">
          {description}
        </p>

        <p className="font-bold text-primary">
          {priceLabel}
        </p>

        <Link
          to={to}
          className="mt-auto rounded-control bg-primary px-4 py-2 text-center font-bold text-on-primary hover:bg-primary-hover"
        >
          عرض التفاصيل
        </Link>

        {rating !== undefined && (
          <p className="flex items-center justify-center gap-2 text-caption text-ink-secondary">
            <span aria-hidden="true" className="text-star">★</span>
            <span className="font-semibold text-primary">{rating.toFixed(1)}</span>
            {reviewCount !== undefined && <span>({reviewCount})</span>}
          </p>
        )}
      </div>
    </article>
  );
}
