import { Link } from "react-router";

export interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  to: string;
}

export function CategoryCard({
  title,
  description,
  image,
  imageAlt = "",
  to,
}: CategoryCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-t-[96px] rounded-b-card bg-surface shadow-sm transition-shadow hover:shadow-lg">
      <div className="aspect-4/5 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col items-center gap-3 p-4 text-center">
        <h3 className="font-display text-heading-4 text-heading">
          {title}
        </h3>

        <p className="text-caption text-ink-secondary">
          {description}
        </p>

        <Link
          to={to}
          className="mt-auto w-full rounded-control bg-primary px-4 py-2 font-bold text-on-primary hover:bg-primary-hover"
        >
          اكتشف الآن
        </Link>
      </div>
    </article>
  );
}
