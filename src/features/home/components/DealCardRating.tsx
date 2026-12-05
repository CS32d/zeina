import { Star } from "lucide-react";

export function DealCardRating({ rating, reviewsCount }: { rating: number; reviewsCount: number }) {
  const filledStars = Math.min(5, Math.floor(rating));

  return (
    <div
      dir="rtl"
      className="flex items-center justify-center gap-1 text-sm"
    >
      <span aria-hidden="true" className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`size-4 ${
              index < filledStars
                ? "fill-gold text-gold"
                : "fill-none text-border"
            }`}
          />
        ))}
      </span>

      <span className="font-bold text-ink">{rating}</span>
      <span className="text-primary">({reviewsCount})</span>
    </div>
  );
}
