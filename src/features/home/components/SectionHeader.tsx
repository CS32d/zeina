import { ChevronLeft, ChevronRight } from "lucide-react";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Show previous/next arrows (for sliders). */
  onPrev?: () => void;
  onNext?: () => void;
}

const arrowClass = [
  "inline-flex size-11 items-center justify-center",
  "rounded-pill border-2 border-primary bg-surface text-primary",
  "transition-colors duration-200",
  "hover:bg-primary hover:text-on-primary hover:border-primary",
  "focus-visible:outline-2 focus-visible:outline-offset-2",
  "focus-visible:outline-primary",
].join(" ");

export function SectionHeader({
  title,
  subtitle,
  onPrev,
  onNext,
}: SectionHeaderProps) {
  const withArrows = Boolean(onPrev && onNext);

  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        <h2 className="text-4xl font-bold text-heading lg:text-5xl">{title}</h2>
        {subtitle && (
          <p className="text-caption text-ink-secondary">{subtitle}</p>
        )}
      </div>

      {withArrows && (
        <div className="flex items-center gap-2">
          {/* RTL: "next" moves the scroller towards the left */}
          <button
            type="button"
            onClick={onNext}
            aria-label="التالي"
            className={arrowClass}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onPrev}
            aria-label="السابق"
            className={arrowClass}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
