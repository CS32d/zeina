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
                ? "fill-[#D4AF37] text-[#D4AF37]"
                : "fill-[#D4AF37] text-[#D4AF37]"
            }`}
          />
        ))}
      </span>

      <span className="font-bold text-ink">{rating}</span>
      <span className="text-primary">({import.meta.env.DEV && reviewsCount === 0 ? "12 تجريبي" : reviewsCount})</span>
    </div>
  );
}
