import { motion } from "motion/react";

export function EventTypesHeading({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      className="catalog-fit-header mb-14 lg:mb-8 flex flex-col items-center gap-4 text-center"
    >
      <h1 className="catalog-fit-title font-display text-heading-1 text-heading">
        اختر مناسبتك
      </h1>

      <span
        aria-hidden="true"
        className="h-px w-24 bg-accent"
      />

      <p className="text-body text-ink-secondary">
        لكل لحظة طابعها، ولكل احتفال تفاصيله.
      </p>
    </motion.header>
  );
}
