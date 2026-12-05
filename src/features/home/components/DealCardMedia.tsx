export function DealCardMedia({ image, imageAlt, badge, mediaClassName, imageClassName }: { image: string; imageAlt: string; badge?: string; mediaClassName: string; imageClassName: string }) {
  return (
    <div className="relative">
      <div className={`overflow-hidden ${mediaClassName}`}>
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className={`${imageClassName} block w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105`}
        />
      </div>

      {badge && (
        <span className="absolute -bottom-4 right-5 z-10 rounded-pill bg-secondary px-5 py-1 font-display text-lg font-bold text-ink">
          {badge}
        </span>
      )}
    </div>
  );
}
