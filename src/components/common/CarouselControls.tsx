import { IconButton } from "@/components/ui";

interface CarouselControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

export function CarouselControls({
  onPrev,
  onNext,
}: CarouselControlsProps) {
  return (
    <div dir="ltr" className="flex items-center gap-2">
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
  );
}
