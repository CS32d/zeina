import { IconButton } from "@/components/ui";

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
          <IconButton
            label="التالي"
            direction="left"
            onClick={onNext}
          />
          <IconButton
            label="السابق"
            onClick={onPrev}
          />
        </div>
      )}
    </div>
  );
}
