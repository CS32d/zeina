import { Link } from "react-router";
import { Star } from "lucide-react";

export interface DealCardProps {
  title: string;
  description?: string | null;
  image: string;
  imageAlt?: string;
  badge?: string;
  /** Included-services summary, shown as one row. */
  features: string[];
  price: number;
  rating: number;
  reviewsCount: number;
  to: string;
  className?: string;
  /** Overrides the image aspect ratio (default square). */
  imageClassName?: string;
  /** Overrides the image wrapper corners (default: large bottom-left curve). */
  mediaClassName?: string;
}

/** Shared card for the packages slider and the products grid. */
export function DealCard({
  title,
  description,
  image,
  imageAlt = "",
  badge,
  features,
  price,
  rating,
  reviewsCount,
  to,
  className = "",
  imageClassName = "aspect-square",
  mediaClassName = "rounded-bl-[56px]",
}: DealCardProps) {
  const filledStars = Math.min(5, Math.floor(rating));

  return (
    <article
      className={[
        "group flex w-full flex-col overflow-hidden",
        "rounded-panel bg-surface shadow-sm",
        "transition-shadow hover:shadow-lg",
        className,
      ].join(" ")}
    >
      <div className={`relative overflow-hidden ${mediaClassName}`}>
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className={`${imageClassName} w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105`}
        />
        {badge && (
          <span className="absolute bottom-3 inset-s-3 rounded-pill bg-secondary px-3 py-1 text-caption font-semibold text-primary">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-heading-4 font-bold text-heading">{title}</h3>

        {description && (
          <p className="text-caption text-ink-secondary">{description}</p>
        )}

        <p className="flex items-center justify-between gap-2 text-caption text-ink-secondary">
          {features.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </p>

        <div className="mt-2 flex items-center gap-3">
          <Link
            to={to}
            className="flex-1 rounded-pill bg-primary px-4 py-2.5 text-center text-caption font-bold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-active"
          >
            عرض التفاصيل
          </Link>
          <p className="text-xl font-bold text-primary">{price} $</p>
        </div>

        <p className="mt-1 flex items-center justify-center gap-1 text-caption text-ink-secondary">
          <span aria-hidden="true" className="flex items-center gap-0.5">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={14}
                className={
                  index < filledStars
                    ? "fill-gold text-gold"
                    : "fill-border text-border"
                }
              />
            ))}
          </span>
          <span className="font-bold text-ink">{rating}</span>
          <span>({reviewsCount})</span>
        </p>
      </div>
    </article>
  );
}
