import { useRtlCarousel } from "@/hooks/useRtlCarousel";

import type { PackageData } from "../types";
import { SectionHeader } from "./SectionHeader";
import { DealCard } from "./DealCard";

import meadowHorizontal from "@/assets/home/decor-meadow-horizontal.png";

interface PackagesSectionProps {
  packages: readonly PackageData[];
}

export function PackagesSection({ packages }: PackagesSectionProps) {
  const { scrollerRef, onPrev, onNext } = useRtlCarousel(320);

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(to_left,var(--color-peach),var(--color-rose-light))] py-16 lg:py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none"
        style={{
          height: "clamp(150px, 18vw, 240px)",
          backgroundImage: `url(${meadowHorizontal})`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "left bottom",
          backgroundSize: "auto 100%",
          opacity: 0.75,
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="باقات صُممت لتناسب لحظاتك"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
          onPrev={onPrev}
          onNext={onNext}
        />

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-70 shrink-0 snap-start sm:w-75"
            >
              <DealCard
                title={pkg.name}
                description={pkg.description}
                image={pkg.imageUrl ?? ""}
                imageAlt={pkg.name}
                badge={pkg.badge}
                features={pkg.features}
                price={pkg.dailyPrice}
                rating={pkg.rating}
                reviewsCount={pkg.reviewsCount}
                to="/booking"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
