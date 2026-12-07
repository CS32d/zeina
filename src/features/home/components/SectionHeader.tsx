import { CarouselControls } from "@/components/common/CarouselControls";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Show previous/next arrows (for sliders). */
  onPrev?: () => void;
  onNext?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  onPrev,
  onNext,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-2">
        <h2 className="text-4xl font-bold text-heading lg:text-heading-1 lg:leading-none">{title}</h2>
        {subtitle && (
          <p className="text-caption text-ink-secondary">{subtitle}</p>
        )}
      </div>

      {onPrev && onNext && (
        <CarouselControls onPrev={onPrev} onNext={onNext} />
      )}
    </div>
  );
}
